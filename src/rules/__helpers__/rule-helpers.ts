import { PhishingRule } from '../../model/phishing-rule';

export const createPossibleMisspellings = (word: string): string[] => {
  const generalChars = ['-', '.'];
  const charsForWord = [...new Set(word)];
  const chars = generalChars.concat(charsForWord);
  const candidates = new Set<string>();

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
    for (const c of chars) {
      candidates.add(word.slice(0, i) + c + word.slice(i));
    }
  }

  candidates.delete(word);
  return [...candidates].filter(v => v.length > 0);
};

const toPhishingRule = (word: string, weight: number): PhishingRule => {
  return {
    name: `phishing_rule_include_${word}`,
    description: `Contains word ${word}`,
    phishingRuleType: 'contains',
    value: word,
    weight: weight
  };
};

export const mapToRules = (word: string, weight: number) => {
  const possibleVariations = createPossibleMisspellings(word);
  return possibleVariations.map(v => toPhishingRule(v, weight));
};
