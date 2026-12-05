import { AbstractPhishingRuleHostChecker } from '../abstract-phishing-rule-host-checker';
import { PhishingRule } from '../../../../model/phishing-rule';
import { PhishingRuleType } from '../../../../model/phishing-rule-type';
import { expect } from '@jest/globals';

class TestImplementation extends AbstractPhishingRuleHostChecker {
  isApplicable(_: PhishingRule, __: string): boolean {
    throw new Error('Test impl');
  }

  type(): PhishingRuleType {
    throw new Error('Test impl type');
  }

  public getHostName(url: string): string | null {
    return super.getHostName(url);
  }
}

describe('AbstractPhishingRuleHostChecker', () => {
  it('should get hostname', () => {
    const url = 'https://signup.aws.amazon.com/billing/signup?type=register';
    const test = new TestImplementation();
    expect(test.getHostName(url)).toEqual('signup.aws.amazon.com');
  });

  it('should get hostname without www', () => {
    const url = 'https://www.kpn.com';
    const test = new TestImplementation();
    expect(test.getHostName(url)).toEqual('kpn.com');
  });
});
