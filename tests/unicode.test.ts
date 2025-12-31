import {
  normalize,
  removeDiacritics,
  toCodePoints,
  fromCodePoints,
  graphemeLength,
  toGraphemes,
  toWords,
  isLetter,
  isDigit,
  isSpace,
  isPunctuation,
  isRTL,
  isLTR,
  getDirection,
  formatNumber,
  formatDate,
  formatCurrency,
  formatRelativeTime,
  pluralize,
  collate,
  getLocaleDisplayName,
  getRegionDisplayName
} from '../src/unicode';

describe('unicode utilities', () => {
  describe('normalize', () => {
    it('normalizes to NFC by default', () => {
      const composed = '\u00E9'; // é
      const decomposed = 'e\u0301'; // e + combining acute
      expect(normalize(decomposed)).toBe(composed);
    });

    it('normalizes to NFD', () => {
      const composed = '\u00E9';
      const result = normalize(composed, 'NFD');
      expect(result.length).toBe(2);
    });
  });

  describe('removeDiacritics', () => {
    it('removes diacritics', () => {
      expect(removeDiacritics('héllo wörld')).toBe('hello world');
    });

    it('handles complex accents', () => {
      expect(removeDiacritics('résumé')).toBe('resume');
    });

    it('preserves non-accented characters', () => {
      expect(removeDiacritics('hello')).toBe('hello');
    });
  });

  describe('toCodePoints', () => {
    it('returns code points', () => {
      expect(toCodePoints('ab')).toEqual([97, 98]);
    });

    it('handles emoji', () => {
      expect(toCodePoints('👋')).toEqual([128075]);
    });

    it('handles empty string', () => {
      expect(toCodePoints('')).toEqual([]);
    });
  });

  describe('fromCodePoints', () => {
    it('creates string from code points', () => {
      expect(fromCodePoints([97, 98])).toBe('ab');
    });

    it('handles emoji', () => {
      expect(fromCodePoints([128075])).toBe('👋');
    });
  });

  describe('graphemeLength', () => {
    it('returns grapheme count', () => {
      expect(graphemeLength('hello')).toBe(5);
    });

    it('counts emoji correctly', () => {
      expect(graphemeLength('👨‍👩‍👧')).toBe(1);
    });
  });

  describe('toGraphemes', () => {
    it('splits into graphemes', () => {
      expect(toGraphemes('ab')).toEqual(['a', 'b']);
    });

    it('keeps emoji together', () => {
      const graphemes = toGraphemes('a👋b');
      expect(graphemes.length).toBe(3);
    });
  });

  describe('toWords', () => {
    it('splits into words', () => {
      expect(toWords('hello world')).toEqual(['hello', 'world']);
    });

    it('handles multiple spaces', () => {
      expect(toWords('hello   world').length).toBe(2);
    });
  });

  describe('isLetter', () => {
    it('returns true for letters', () => {
      expect(isLetter('a')).toBe(true);
      expect(isLetter('A')).toBe(true);
    });

    it('returns true for unicode letters', () => {
      expect(isLetter('é')).toBe(true);
      expect(isLetter('中')).toBe(true);
    });

    it('returns false for digits', () => {
      expect(isLetter('1')).toBe(false);
    });

    it('returns false for empty string', () => {
      expect(isLetter('')).toBe(false);
    });
  });

  describe('isDigit', () => {
    it('returns true for digits', () => {
      expect(isDigit('5')).toBe(true);
    });

    it('returns false for letters', () => {
      expect(isDigit('a')).toBe(false);
    });

    it('returns false for empty string', () => {
      expect(isDigit('')).toBe(false);
    });
  });

  describe('isSpace', () => {
    it('returns true for space', () => {
      expect(isSpace(' ')).toBe(true);
    });

    it('returns true for nbsp', () => {
      expect(isSpace('\u00A0')).toBe(true);
    });

    it('returns false for letters', () => {
      expect(isSpace('a')).toBe(false);
    });

    it('returns false for empty string', () => {
      expect(isSpace('')).toBe(false);
    });
  });

  describe('isPunctuation', () => {
    it('returns true for punctuation', () => {
      expect(isPunctuation('.')).toBe(true);
      expect(isPunctuation(',')).toBe(true);
      expect(isPunctuation('!')).toBe(true);
    });

    it('returns false for letters', () => {
      expect(isPunctuation('a')).toBe(false);
    });

    it('returns false for empty string', () => {
      expect(isPunctuation('')).toBe(false);
    });
  });

  describe('isRTL', () => {
    it('returns true for RTL text', () => {
      expect(isRTL('مرحبا')).toBe(true);
      expect(isRTL('שלום')).toBe(true);
    });

    it('returns false for LTR text', () => {
      expect(isRTL('hello')).toBe(false);
    });
  });

  describe('isLTR', () => {
    it('returns true for LTR text', () => {
      expect(isLTR('hello')).toBe(true);
    });

    it('returns false for RTL text', () => {
      expect(isLTR('مرحبا')).toBe(false);
    });

    it('returns false for empty string', () => {
      expect(isLTR('')).toBe(false);
    });
  });

  describe('getDirection', () => {
    it('returns ltr for LTR text', () => {
      expect(getDirection('hello')).toBe('ltr');
    });

    it('returns rtl for RTL text', () => {
      expect(getDirection('مرحبا')).toBe('rtl');
    });

    it('returns neutral for empty string', () => {
      expect(getDirection('')).toBe('neutral');
    });
  });

  describe('formatNumber', () => {
    it('formats number', () => {
      expect(formatNumber(1234.56)).toBe('1,234.56');
    });

    it('uses locale', () => {
      expect(formatNumber(1234.56, 'de-DE')).toBe('1.234,56');
    });
  });

  describe('formatDate', () => {
    it('formats date', () => {
      const date = new Date('2024-01-15');
      const result = formatDate(date, 'en-US');
      expect(result).toContain('2024');
    });
  });

  describe('formatCurrency', () => {
    it('formats currency', () => {
      const result = formatCurrency(99.99, 'USD', 'en-US');
      expect(result).toContain('99.99');
      expect(result).toContain('$');
    });
  });

  describe('formatRelativeTime', () => {
    it('formats relative time', () => {
      const result = formatRelativeTime(-1, 'day', 'en-US');
      expect(result.toLowerCase()).toContain('day');
    });
  });

  describe('pluralize', () => {
    it('returns singular for 1', () => {
      expect(pluralize(1, { one: 'item', other: 'items' })).toBe('item');
    });

    it('returns plural for other', () => {
      expect(pluralize(5, { one: 'item', other: 'items' })).toBe('items');
    });

    it('returns other for zero in English', () => {
      // In English, 0 uses 'other' plural form (Intl.PluralRules behavior)
      expect(pluralize(0, { one: 'item', other: 'items', zero: 'no items' })).toBe('items');
    });
  });

  describe('collate', () => {
    it('sorts strings', () => {
      expect(collate(['c', 'a', 'b'])).toEqual(['a', 'b', 'c']);
    });

    it('does not modify original array', () => {
      const original = ['c', 'a', 'b'];
      collate(original);
      expect(original).toEqual(['c', 'a', 'b']);
    });
  });

  describe('getLocaleDisplayName', () => {
    it('returns display name for locale', () => {
      const result = getLocaleDisplayName('en', 'en');
      expect(result.toLowerCase()).toContain('english');
    });

    it('returns code for invalid locale', () => {
      expect(getLocaleDisplayName('invalid-xxx')).toBe('invalid-xxx');
    });
  });

  describe('getRegionDisplayName', () => {
    it('returns display name for region', () => {
      const result = getRegionDisplayName('US', 'en');
      expect(result).toBe('United States');
    });

    it('returns code for invalid region', () => {
      expect(getRegionDisplayName('XX')).toBe('XX');
    });
  });
});
