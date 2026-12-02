import {
  createPossibleMisspellings,
  mapWordToRegexRule
} from '../rule-helpers';

describe('Rule helpers', () => {
  it('should return all possible misspellings', () => {
    const word = 'a';
    const possibleMisspellings = createPossibleMisspellings(word);
    expect(possibleMisspellings).toEqual([
      '-',
      '.',
      '-a',
      '.a',
      'aa',
      'a-',
      'a.'
    ]);
  });

  it('should create a valid regex rule for a word', () => {
    const word = 'aap';
    const rule = mapWordToRegexRule(word, 0.5);
    console.log(rule);
    expect(rule).toEqual({
      name: 'phishing_rule_include_variations_aap',
      description: 'Regex for detecting variations on word aap',
      phishingRuleType: 'regex',
      value:
        '/\\b(?:-aap|\\.aap|aaap|paap|a-ap|a\\.ap|apap|aa-p|aa\\.p|aapp|aap-|aap\\.|aapa|-ap|\\.ap|pap|a-p|a\\.p|app|apa|aa-|aa\\.|aaa|ap|aa)\\b/gi',
      weight: 0.5
    });
  });
});
