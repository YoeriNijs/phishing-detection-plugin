import { createPossibleMisspellings } from '../rule-helpers';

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
});
