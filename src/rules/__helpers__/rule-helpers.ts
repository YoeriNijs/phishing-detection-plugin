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

const toPhishingRule = (
  word: string,
  regex: string,
  weight: number
): PhishingRule => {
  return {
    name: `phishing_rule_include_variations_${word}`,
    description: `Regex for detecting variations on word ${word}`,
    phishingRuleType: 'regex',
    value: regex,
    weight: weight
  };
};

const toRegexString = (
  strings: string[],
  { flags = 'gi', wholeWord = false } = {}
): string => {
  const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  // Drop empty strings (they would match everywhere) and sort longest first,
  // so "application" is tried before "app" when both are in the list.
  const sorted = strings
    .filter(s => s.length > 0)
    .sort((a, b) => b.length - a.length);

  if (sorted.length === 0) {
    throw new Error('The list must contain at least one non-empty string.');
  }

  const alternation = sorted.map(escape).join('|');
  const pattern = wholeWord ? `\\b(?:${alternation})\\b` : `(?:${alternation})`;

  return new RegExp(pattern, flags).toString();
};

export const mapWordToWordVariationsRegex = (word: string): string => {
  const possibleVariations = createPossibleMisspellings(word).concat([word]);
  return toRegexString(possibleVariations, {
    wholeWord: true
  });
};

export const mapWordToRegexRule = (word: string, weight: number) => {
  const regexForVariations = mapWordToWordVariationsRegex(word);
  return toPhishingRule(word, regexForVariations, weight);
};
