import { PhishingRule } from '../../model/phishing-rule';

export const createPossibleMisspellings = (word: string): string[] => {
  const chars = 'abcdefghijklmnopqrstuvwxyz-.';
  const candidates = new Set();

  for (let i = 0; i < word.length; i++) {
    // Delete one character
    candidates.add(word.slice(0, i) + word.slice(i + 1));

    // Substitute one character
    for (const c of chars) {
      if (c !== word[i]) {
        candidates.add(word.slice(0, i) + c + word.slice(i + 1));
      }
    }

    // Swap adjacent characters
    if (i < word.length - 1 && word[i] !== word[i + 1]) {
      candidates.add(
        word.slice(0, i) + word[i + 1] + word[i] + word.slice(i + 2)
      );
    }
  }

  // Insert one character at any position
  for (let i = 0; i <= word.length; i++) {
    for (const letter of chars) {
      candidates.add(word.slice(0, i) + letter + word.slice(i));
    }
  }

  candidates.delete(word);
  const values = [...candidates] as unknown as string[];
  return values.filter(v => v.length > 0);
};

const toPhishingRule = (word: string, weight: number): PhishingRule => {
  return {
    name: `english_phishing_rule_include_${word}`,
    description: `Contains English word ${word}`,
    phishingRuleType: 'contains',
    value: word,
    weight: weight
  };
};

export const mapToRules = (word: string, weight: number) => {
  const possibleVariations = createPossibleMisspellings(word);
  return possibleVariations.map(v => toPhishingRule(v, weight));
};
