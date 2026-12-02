import { DEFAULT_RULES, INITIAL_RULES } from '../default';

describe('Rules', () => {
  it.each(INITIAL_RULES)('should be able to test regex for rule %s', rules => {
    (rules.include || [])
      .filter(r => r.phishingRuleType === 'regex')
      .forEach(r => {
        try {
          new RegExp(r.value).test('');
        } catch (e) {
          throw new Error(
            `Unable to parse include rule ${r.name}. Value: ${r.value}`
          );
        }
      });

    (rules.exclude || [])
      .filter(r => r.phishingRuleType === 'regex')
      .forEach(r => {
        try {
          new RegExp(r.value).test('');
        } catch (e) {
          throw new Error(
            `Unable to parse exclude rule ${r.name}. Value: ${r.value}`
          );
        }
      });
  });

  it.each(INITIAL_RULES)('rule %s should have weight above 0', rule => {
    if (rule.include) expect(rule.include.every(r => r.weight >= 0)).toBe(true);
    if (rule.exclude) expect(rule.exclude.every(r => r.weight >= 0)).toBe(true);
  });

  it('should be valid json', () => {
    const rules = DEFAULT_RULES;
    let canBeConvertedToString;
    try {
      const json = JSON.stringify(rules);
      canBeConvertedToString = json !== undefined;
    } catch {
      canBeConvertedToString = false;
    }
    expect(canBeConvertedToString).toBe(true);
  });
});
