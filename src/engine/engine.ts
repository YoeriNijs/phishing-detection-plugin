import { DetectionResult } from '../model/detection-result';
import { PhishingRules } from '../model/phishing-rules';
import { PhishingRuleType } from '../model/phishing-rule-type';
import { PhishingRuleFactory } from './rules/phishing-rule-factory';
import { PhishingRule } from '../model/phishing-rule';
import { getHostname } from '../browsers/_shared/util/url-util';

interface EngineResult {
  isPhishing: boolean;
  phishingProbability: number;
}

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

const PHISHING_RESULT_MIXED_SCRIPTS = (scripts: string[]): DetectionResult => {
  const toPhishingRule = (script: string, name: string): PhishingRule => {
    return {
      name: name,
      description: 'Contains mixed scripts include rule',
      phishingRuleType: 'contains',
      value: script,
      weight: 1
    };
  };
  const includeRules: PhishingRule[] = scripts.reduce((prev, script, index) => {
    const rule = toPhishingRule(script, `mixed-script-rule-${index}`);
    return prev.concat(rule);
  }, []);
  return {
    isPhishing: true,
    phishingProbability: 1,
    threshold: 0,
    matchingRules: { include: includeRules, exclude: [] }
  };
};

export class Engine {
  private _rules_sets: PhishingRules[] = [];

  constructor(
    private _community_urls: string[],
    ...rules: PhishingRules[]
  ) {
    this._rules_sets = rules;
  }

  detect(url: string): DetectionResult[] {
    // When we have no rules, then just mark the url as safe
    if (
      !Array.isArray(this._rules_sets) ||
      this._rules_sets.length < 1 ||
      typeof url !== 'string' ||
      !url
    ) {
      return [NO_PHISHING_RESULT()];
    }

    // If it is a community url, then mark it as unsafe
    const normalizedUrl = url.toLowerCase();
    const hostname = getHostname(normalizedUrl);
    const isCommunityUrl = (this._community_urls || [])
      .filter(url => url && url.length > 0)
      .map(communityUrl => communityUrl.toLowerCase())
      .map(communityUrl => getHostname(communityUrl))
      .some(communityUrl => communityUrl === hostname);
    if (isCommunityUrl) {
      return [PHISHING_RESULT()];
    }

    // If it contains mixed scripts (e.g. mix between latin and cyrillic chars), flag it as phishing
    const mixedScripts = this.detectMixedScripts(url);
    if (mixedScripts.suspicious) {
      return [PHISHING_RESULT_MIXED_SCRIPTS(mixedScripts.scripts)];
    }

    const phishingRuleFactory = new PhishingRuleFactory();
    return this._rules_sets.map(rules => {
      const containsProbability = this.runType(
        rules,
        'contains',
        url,
        phishingRuleFactory
      );
      const startsWithProbability = this.runType(
        rules,
        'startswith',
        url,
        phishingRuleFactory
      );
      const endsWithProbability = this.runType(
        rules,
        'endswith',
        url,
        phishingRuleFactory
      );
      const hostEndsWithProbability = this.runType(
        rules,
        'hostendswith',
        url,
        phishingRuleFactory
      );
      const regexProbability = this.runType(
        rules,
        'regex',
        url,
        phishingRuleFactory
      );
      const hostProbability = this.runType(
        rules,
        'host',
        url,
        phishingRuleFactory
      );
      const engineResult = this.calculateResult(rules.threshold, [
        containsProbability,
        startsWithProbability,
        endsWithProbability,
        hostEndsWithProbability,
        regexProbability,
        hostProbability
      ]);
      return {
        isPhishing: engineResult.isPhishing,
        phishingProbability: engineResult.phishingProbability,
        threshold: rules.threshold,
        matchingRules: {
          include: rules.include || [],
          exclude: rules.exclude || []
        }
      };
    });
  }

  private runType(
    rules: PhishingRules,
    type: PhishingRuleType,
    url: string,
    phishingRuleFactory: PhishingRuleFactory
  ): number {
    let totalWeight = 0;
    const phishingRuleImpl = phishingRuleFactory.getPhishingRuleImpl(type);
    if (rules.include) {
      // The weight is going up when the include rule exists
      rules.include
        .filter(r => r.phishingRuleType === type)
        .filter(r => phishingRuleImpl.isApplicable(r, url))
        .map(r => {
          console.debug(`Applicable rule for url ${url}`, r);
          return r.weight;
        })
        .forEach((weight: number) => (totalWeight += this.toWeight(weight)));
    }

    if (rules.exclude) {
      // The weight is going down when the exclude rule exists
      rules.exclude
        .filter((r: PhishingRule) => r.phishingRuleType === type)
        .filter(r => phishingRuleImpl.isApplicable(r, url))
        .map(r => r.weight)
        .forEach((weight: number) => (totalWeight -= this.toWeight(weight)));
    }

    return totalWeight;
  }

  private toWeight(weight: number): number {
    const value = Number(weight);
    return Number.isFinite(value) ? value : 0;
  }

  private calculateResult(threshold: number, numbers: number[]): EngineResult {
    const filteredNumbers = numbers.filter((n: number) => n !== 0);
    if (filteredNumbers.length === 0) {
      return NO_PHISHING_RESULT();
    }

    const probability = filteredNumbers.reduce(
      (acc, number) => acc + number,
      0
    );
    const normalizedThreshold = Number.isFinite(threshold) ? threshold : 0;
    return {
      isPhishing: probability >= normalizedThreshold,
      phishingProbability: probability
    };
  }

  /**
   * Method to detect mixed usages between different scripts, such as latin, cyrillic and greek. If there is a mix,
   * it probably is suspicious. Therefore, we mark it as suspicious.
   */
  private detectMixedScripts(url: string): {
    suspicious: boolean;
    scripts: string[];
  } {
    const nonAscii = [...url].some(char => char.codePointAt(0) > 0x7f);
    const scripts = new Set();

    for (const char of url) {
      if (/\p{Script=Latin}/u.test(char)) scripts.add('Latin');
      else if (/\p{Script=Cyrillic}/u.test(char)) scripts.add('Cyrillic');
      else if (/\p{Script=Greek}/u.test(char)) scripts.add('Greek');
    }

    return {
      suspicious: nonAscii || scripts.size > 1,
      scripts: Array.from(scripts) as unknown as string[]
    };
  }
}
