import { describe, expect } from '@jest/globals';
import { PhishingRuleRegex } from '../phishing-rule-regex';
import { createRegexRule } from '../../../../testing';
import { mapWordToWordVariationsRegex } from '../../../../rules/__helpers__/rule-helpers';

describe('Phishing rule regex tests', () => {
  it('should init', () => {
    const rule = new PhishingRuleRegex();
    expect(rule).toBeDefined();
  });

  it('should return true if regex test is true', () => {
    const rule = new PhishingRuleRegex();
    const regexRule = createRegexRule({ value: 'google(?!\\.com)' });
    expect(rule.isApplicable(regexRule, 'google.nl')).toBe(true);
  });

  it('should return false if regex test is false', () => {
    const rule = new PhishingRuleRegex();
    const regexRule = createRegexRule({ value: 'google(?!\\.com)' });
    expect(rule.isApplicable(regexRule, 'google.com')).toBe(false);
  });

  it('should return false if regex is invalid', () => {
    const rule = new PhishingRuleRegex();
    const regexRule = createRegexRule({ value: '[' });
    expect(rule.isApplicable(regexRule, 'google.com')).toBe(false);
  });

  it('should return false if value is undefined', () => {
    const rule = new PhishingRuleRegex();
    const regexRule = createRegexRule({ value: undefined });
    expect(rule.isApplicable(regexRule, 'google.com')).toBe(false);
  });

  it('should return false if rule is undefined', () => {
    const rule = new PhishingRuleRegex();
    expect(rule.isApplicable(undefined, 'google.com')).toBe(false);
  });

  describe('# regex', () => {
    it.each(['ziggo.nl', 'ziggo.be', 'zggo.nl', 'zi-go.nl', 'ziggo'])(
      'should match on %s',
      value => {
        const rule = new PhishingRuleRegex();
        const regexWithMultipleVariations =
          mapWordToWordVariationsRegex('ziggo');
        const regexRule = createRegexRule({
          value: regexWithMultipleVariations
        });
        expect(rule.isApplicable(regexRule, value)).toBe(true);
      }
    );
  });
});
