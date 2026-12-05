import { DetectionResult } from '../model/detection-result';
import { PhishingRules } from '../model/phishing-rules';
import { PhishingRuleType } from '../model/phishing-rule-type';
import { PhishingRuleFactory } from './rules/phishing-rule-factory';
import { PhishingRule } from '../model/phishing-rule';
import { getHostname } from '../browsers/_shared/util/url-util';

type RuleImpl = ReturnType<PhishingRuleFactory['getPhishingRuleImpl']>;

interface EngineResult {
  isPhishing: boolean;
  phishingProbability: number;
}

interface WeightedRule {
  rule: PhishingRule;
  weight: number;
}

interface TypedRules {
  include: WeightedRule[];
  exclude: WeightedRule[];
}

interface IndexedRules {
  threshold: number;
  include: PhishingRule[];
  exclude: PhishingRule[];
  byType: Map<PhishingRuleType, TypedRules>;
}

const RULE_TYPES: PhishingRuleType[] = [
  'contains',
  'startswith',
  'endswith',
  'hostendswith',
  'regex',
  'host'
];

const SCRIPT_PATTERNS: ReadonlyArray<readonly [string, RegExp]> = [
  ['Latin', /\p{Script=Latin}/u],
  ['Cyrillic', /\p{Script=Cyrillic}/u],
  ['Greek', /\p{Script=Greek}/u]
];

const NO_PHISHING_RESULT = (): DetectionResult => ({
  isPhishing: false,
  phishingProbability: 0,
  threshold: 0,
  matchingRules: { include: [], exclude: [] }
});

const PHISHING_RESULT = (): DetectionResult => ({
  isPhishing: true,
  phishingProbability: 1,
  threshold: 0,
  matchingRules: { include: [], exclude: [] }
});

const PHISHING_RESULT_MIXED_SCRIPTS = (scripts: string[]): DetectionResult => ({
  isPhishing: true,
  phishingProbability: 1,
  threshold: 0,
  matchingRules: {
    include: scripts.map((script, index) => ({
      name: `mixed-script-rule-${index}`,
      description: 'Contains mixed scripts include rule',
      phishingRuleType: 'contains',
      value: script,
      weight: 1
    })),
    exclude: []
  }
});

const toWeight = (weight: number): number => {
  const value = Number(weight);
  return Number.isFinite(value) ? value : 0;
};

const hasNonAscii = (text: string): boolean => {
  for (let i = 0; i < text.length; i++) {
    if (text.charCodeAt(i) > 0x7f) return true;
  }
  return false;
};

const detectMixedScripts = (
  url: string
): { isPhishing: boolean; scripts: string[] } => {
  if (!hasNonAscii(url)) {
    return { isPhishing: false, scripts: [] };
  }

  const scripts = new Set<string>();
  for (const char of url) {
    for (const [name, pattern] of SCRIPT_PATTERNS) {
      if (pattern.test(char)) {
        scripts.add(name);
        break;
      }
    }
  }

  // It is phishing when there is a mix of scripts
  return { isPhishing: scripts.size > 1, scripts: [...scripts] };
};

const calculateResult = (threshold: number, values: number[]): EngineResult => {
  let probability = 0;
  let hasValue = false;
  for (const value of values) {
    if (value !== 0) {
      probability += value;
      hasValue = true;
    }
  }

  if (!hasValue) {
    return { isPhishing: false, phishingProbability: 0 };
  }

  const normalizedThreshold = Number.isFinite(threshold) ? threshold : 0;
  return {
    isPhishing: probability >= normalizedThreshold,
    phishingProbability: probability
  };
};

const indexRules = (rules: PhishingRules): IndexedRules => {
  const byType = new Map<PhishingRuleType, TypedRules>();
  const entryFor = (type: PhishingRuleType): TypedRules => {
    let entry = byType.get(type);
    if (!entry) {
      entry = { include: [], exclude: [] };
      byType.set(type, entry);
    }
    return entry;
  };

  for (const rule of rules.include ?? []) {
    entryFor(rule.phishingRuleType).include.push({
      rule,
      weight: toWeight(rule.weight)
    });
  }

  for (const rule of rules.exclude ?? []) {
    entryFor(rule.phishingRuleType).exclude.push({
      rule,
      weight: toWeight(rule.weight)
    });
  }

  return {
    threshold: rules.threshold,
    include: rules.include ?? [],
    exclude: rules.exclude ?? [],
    byType
  };
};

export class Engine {
  private readonly _indexedRules: IndexedRules[];
  private readonly _communityHostnames: Set<string>;
  private readonly _ruleImpls: Map<PhishingRuleType, RuleImpl>;

  constructor(communityUrls: string[], ...rules: PhishingRules[]) {
    this._indexedRules = rules.map(indexRules);
    this._communityHostnames = new Set(
      (communityUrls || [])
        .filter(url => url && url.length > 0)
        .map(url => getHostname(url.toLowerCase()))
    );

    const factory = new PhishingRuleFactory();
    this._ruleImpls = new Map(
      RULE_TYPES.map(type => [type, factory.getPhishingRuleImpl(type)] as const)
    );
  }

  detect(url: string): DetectionResult[] {
    if (this._indexedRules.length < 1 || typeof url !== 'string' || !url) {
      return [NO_PHISHING_RESULT()];
    }

    if (this._communityHostnames.has(getHostname(url.toLowerCase()))) {
      return [PHISHING_RESULT()];
    }

    const mixedScripts = detectMixedScripts(url);
    if (mixedScripts.isPhishing) {
      return [PHISHING_RESULT_MIXED_SCRIPTS(mixedScripts.scripts)];
    }

    const results: DetectionResult[] = [];

    for (const indexed of this._indexedRules) {
      const probabilities = RULE_TYPES.map(type =>
        this.runType(indexed, type, url)
      );
      const engineResult = calculateResult(indexed.threshold, probabilities);

      results.push({
        isPhishing: engineResult.isPhishing,
        phishingProbability: engineResult.phishingProbability,
        threshold: indexed.threshold,
        matchingRules: {
          include: indexed.include,
          exclude: indexed.exclude
        }
      });

      if (engineResult.isPhishing) {
        break;
      }
    }

    return results;
  }

  private runType(
    indexed: IndexedRules,
    type: PhishingRuleType,
    url: string
  ): number {
    const typed = indexed.byType.get(type);
    const impl = this._ruleImpls.get(type);
    if (!typed || !impl) {
      return 0;
    }

    let total = 0;
    for (const { rule, weight } of typed.include) {
      if (impl.isApplicable(rule, url)) total += weight;
    }
    for (const { rule, weight } of typed.exclude) {
      if (impl.isApplicable(rule, url)) total -= weight;
    }
    return total;
  }
}
