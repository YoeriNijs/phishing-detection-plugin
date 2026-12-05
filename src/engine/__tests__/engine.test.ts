import { describe, expect, it } from '@jest/globals';
import { Engine } from '../engine';
import { createContainsRule } from '../../testing';
import { INITIAL_RULES } from '../../rules/default';

describe('Engine tests', () => {
  it('should init', () => {
    expect(new Engine([], { include: [], threshold: 0.9 })).toBeDefined();
  });

  it('should have no empty arrays since we have general rules', () => {
    const rules = INITIAL_RULES;
    expect(rules.every(r => r.include && r.include.length > 0)).toBe(true);
    expect(rules.every(r => r.exclude && r.exclude.length > 0)).toBe(true);
  });

  it('should run isPhishing false and isPhishingProbability 0 when no rules set', () => {
    const engine = new Engine([], { threshold: 0.9 });
    const [result] = engine.detect('https://some_evil_domain.com');
    expect(result).toEqual({
      isPhishing: false,
      phishingProbability: 0,
      threshold: 0.9,
      matchingRules: {
        exclude: [],
        include: []
      }
    });
  });

  it('should run isPhishing false and isPhishingProbability 0 when include is empty', () => {
    const engine = new Engine([], { include: [], threshold: 0.9 });
    const [result] = engine.detect('https://some_evil_domain.com');
    expect(result).toEqual({
      isPhishing: false,
      phishingProbability: 0,
      threshold: 0.9,
      matchingRules: {
        exclude: [],
        include: []
      }
    });
  });

  it.each([undefined, null, ''])(
    'should return no phishing result when url is %s',
    scenario => {
      const rule = createContainsRule({ value: 'google.com', weight: 1 });
      const engine = new Engine([], { include: [rule], threshold: 0.5 });
      const [result] = engine.detect(scenario);
      expect(result).toEqual({
        isPhishing: false,
        phishingProbability: 0,
        threshold: 0,
        matchingRules: {
          exclude: [],
          include: []
        }
      });
    }
  );

  it('should run isPhishing false and isPhishingProbability 0 when exclude is empty', () => {
    const engine = new Engine([], { exclude: [], threshold: 0.9 });
    const [result] = engine.detect('https://some_evil_domain.com');
    expect(result).toEqual({
      isPhishing: false,
      phishingProbability: 0,
      threshold: 0.9,
      matchingRules: { exclude: [], include: [] }
    });
  });

  describe('# Contains', () => {
    describe('# include', () => {
      it('Should return isPhishing true when includes', () => {
        const rule = createContainsRule({ value: 'google.com', weight: 1 });
        const engine = new Engine([], { include: [rule], threshold: 0.5 });
        const [result] = engine.detect('https://www.google.com');
        expect(result.isPhishing).toBe(true);
      });

      it('Should return isPhishing false when not includes', () => {
        const rule = createContainsRule({ value: 'google.nl' });
        const engine = new Engine([], { include: [rule], threshold: 0.9 });
        const [result] = engine.detect('https://www.google.com');
        expect(result.isPhishing).toBe(false);
      });

      it('Should return isPhishing false when is below threshold', () => {
        const rule = createContainsRule({ value: 'google.nl', weight: 0.4 });
        const engine = new Engine([], { include: [rule], threshold: 0.9 });
        const [result] = engine.detect('https://www.google.com');
        expect(result.isPhishing).toBe(false);
      });

      it('Should return valid probability when matching', () => {
        const rule = createContainsRule({ value: 'google.com', weight: 1 });
        const engine = new Engine([], { include: [rule], threshold: 0.9 });
        const [result] = engine.detect('https://www.google.com');
        expect(result.phishingProbability).toBe(1);
      });

      it('Should return valid probability when not matching', () => {
        const rule = createContainsRule({ value: 'google.nl', weight: 1 });
        const engine = new Engine([], { include: [rule], threshold: 0.9 });
        const [result] = engine.detect('https://www.google.com');
        expect(result.phishingProbability).toBe(0);
      });
    });

    describe('# exclude', () => {
      it('Should return isPhishing false when the domain is excluded', () => {
        const rule = createContainsRule({ value: 'google.com', weight: 1 });
        const engine = new Engine([], { exclude: [rule], threshold: 0.9 });
        const [result] = engine.detect('https://www.google.com');
        expect(result.isPhishing).toBe(false);
      });

      it('Should return valid probability when excluded', () => {
        const rule = createContainsRule({ value: 'google.com', weight: 1 });
        const engine = new Engine([], { exclude: [rule], threshold: 0 });
        const [result] = engine.detect('https://www.google.com');
        expect(result.phishingProbability).toBe(-1);
      });
    });

    describe('# include and exclude', () => {
      it('Should return valid probability when includes and excludes', () => {
        const engine = new Engine([], {
          include: [createContainsRule({ value: 'google.com', weight: 1 })],
          exclude: [createContainsRule({ value: 'google.com', weight: 1 })],
          threshold: 0.9
        });
        const [result] = engine.detect('https://www.google.com');
        expect(result.phishingProbability).toBe(0);
      });
    });
  });

  describe('# Community urls', () => {
    it('should take the community urls into account', async () => {
      const community_urls = ['https://www.google.com'];
      const engine = new Engine(community_urls, {
        include: [],
        threshold: 0
      });
      expect(engine.detect('https://www.anotherdomain.com')).toEqual([
        {
          isPhishing: false,
          phishingProbability: 0,
          threshold: 0,
          matchingRules: { exclude: [], include: [] }
        }
      ]);
      expect(engine.detect('https://www.google.com')).toEqual([
        {
          isPhishing: true,
          phishingProbability: 1,
          threshold: 0,
          matchingRules: { exclude: [], include: [] }
        }
      ]);
    });
  });

  describe('# Mixed scripts', () => {
    it.each(['aБcД', 'ЖxуZ', 'mЯnр', 'ТeКo', 'vФwщ', 'ИqСr', 'bЮdж', 'ЭkЛp'])(
      'should detect mixed script for %s',
      (value: string) => {
        const engine = new Engine([], {
          include: [],
          threshold: 1
        });
        const results = engine.detect(value);
        expect(results.every(res => res.isPhishing === true)).toBe(true);
        expect(
          results.every(res => res.matchingRules.exclude.length === 0)
        ).toBe(true);
        expect(
          results.every(res => res.matchingRules.include.length !== 0)
        ).toBe(true);
        expect(
          results.every(res =>
            res.matchingRules.include.every(res => res.weight === 1)
          )
        ).toBe(true);
        expect(
          results.every(res =>
            res.matchingRules.include.every(
              v => v.phishingRuleType === 'contains'
            )
          )
        ).toBe(true);
        expect(
          results.every(res =>
            res.matchingRules.include.every(v =>
              v.name.startsWith('mixed-script-rule')
            )
          )
        ).toBe(true);
        expect(
          results.every(res =>
            res.matchingRules.include.every(
              v => v.description === 'Contains mixed scripts include rule'
            )
          )
        ).toBe(true);
      }
    );

    it.each(['aBcD', 'JxYZ', 'mNnR', 'TeKo', 'vFwW', 'IqCr', 'bYdj', 'EkLp'])(
      'should not detect for latin chars %s',
      value => {
        const engine = new Engine([], {
          include: [],
          threshold: 1
        });
        const results = engine.detect(value);
        expect(results.every(res => res.isPhishing)).toBe(false);
        expect(
          results.every(res => res.matchingRules.include.length === 0)
        ).toBe(true);
        expect(
          results.every(res => res.matchingRules.exclude.length === 0)
        ).toBe(true);
      }
    );

    it.each(['γεια κόσμε', 'Привет, мир'])(
      'should not detect phishing is there is 1 script',
      value => {
        const engine = new Engine([], {
          include: [],
          threshold: 1
        });
        const results = engine.detect(value);
        expect(results.every(res => res.isPhishing)).toBe(false);
      }
    );
  });

  describe('Real world examples', () => {
    it('should detect vodafone simkaart verifieren', () => {
      const engine = new Engine([], ...INITIAL_RULES);
      const results = engine.detect('https://vodafone-simkaart-verifieren.com');
      expect(results.some(r => r.isPhishing)).toBe(true);
    });

    it.each([
      'https://www.google.com/search?q=ziggo',
      'https://www.qwant.com/?q=ziggo'
    ])(
      'should not be phishing when one searches for ziggo with %s',
      (url: string) => {
        const engine = new Engine([], ...INITIAL_RULES);
        const results = engine.detect(url);
        expect(results.every(r => r.isPhishing)).toBe(false);
      }
    );

    it('should mark kpn simkaart activeren as safe', () => {
      const url =
        'https://www.kpn.com/service/ugs/simkaart-e-sim-pukcode-simkaart-activeren-of-vervangen';
      const engine = new Engine([], ...INITIAL_RULES);
      const results = engine.detect(url);
      results
        .filter(r => r.isPhishing)
        .every(r => console.log(JSON.stringify(r.matchingRules)));
      expect(results.every(r => r.isPhishing)).toBe(false);
    });
  });
});
