import {
  ensureString,
  isNonNegativeInteger,
  isPositiveInteger,
  clamp,
  safeCharAt,
  isValidLocale,
  normalizeLocale
} from '../src/internal/validation';

describe('internal validation utilities', () => {
  describe('ensureString', () => {
    it('returns empty string for null', () => {
      expect(ensureString(null)).toBe('');
    });

    it('returns empty string for undefined', () => {
      expect(ensureString(undefined)).toBe('');
    });

    it('returns same string for string input', () => {
      expect(ensureString('hello')).toBe('hello');
    });

    it('converts number to string', () => {
      expect(ensureString(42)).toBe('42');
    });

    it('converts boolean to string', () => {
      expect(ensureString(true)).toBe('true');
    });

    it('converts object to string', () => {
      expect(ensureString({ toString: () => 'object' })).toBe('object');
    });
  });

  describe('isNonNegativeInteger', () => {
    it('returns true for 0', () => {
      expect(isNonNegativeInteger(0)).toBe(true);
    });

    it('returns true for positive integers', () => {
      expect(isNonNegativeInteger(5)).toBe(true);
    });

    it('returns false for negative integers', () => {
      expect(isNonNegativeInteger(-1)).toBe(false);
    });

    it('returns false for decimals', () => {
      expect(isNonNegativeInteger(1.5)).toBe(false);
    });

    it('returns false for NaN', () => {
      expect(isNonNegativeInteger(NaN)).toBe(false);
    });
  });

  describe('isPositiveInteger', () => {
    it('returns false for 0', () => {
      expect(isPositiveInteger(0)).toBe(false);
    });

    it('returns true for positive integers', () => {
      expect(isPositiveInteger(5)).toBe(true);
    });

    it('returns false for negative integers', () => {
      expect(isPositiveInteger(-1)).toBe(false);
    });
  });

  describe('clamp', () => {
    it('returns value when within range', () => {
      expect(clamp(5, 0, 10)).toBe(5);
    });

    it('returns min when value is below', () => {
      expect(clamp(-5, 0, 10)).toBe(0);
    });

    it('returns max when value is above', () => {
      expect(clamp(15, 0, 10)).toBe(10);
    });
  });

  describe('safeCharAt', () => {
    it('returns character at valid index', () => {
      expect(safeCharAt('hello', 1)).toBe('e');
    });

    it('returns empty string for negative index', () => {
      expect(safeCharAt('hello', -1)).toBe('');
    });

    it('returns empty string for index beyond length', () => {
      expect(safeCharAt('hello', 10)).toBe('');
    });
  });

  describe('isValidLocale', () => {
    it('returns true for valid locale', () => {
      expect(isValidLocale('en-US')).toBe(true);
    });

    it('returns true for simple locale', () => {
      expect(isValidLocale('en')).toBe(true);
    });

    it('returns false for invalid locale', () => {
      expect(isValidLocale('invalid-locale-xxx')).toBe(false);
    });
  });

  describe('normalizeLocale', () => {
    it('returns undefined for undefined input', () => {
      expect(normalizeLocale(undefined)).toBeUndefined();
    });

    it('returns array for valid string locale', () => {
      expect(normalizeLocale('en-US')).toEqual(['en-US']);
    });

    it('filters invalid locales from array', () => {
      expect(normalizeLocale(['en-US', 'invalid-xxx'])).toEqual(['en-US']);
    });

    it('returns undefined for invalid string locale', () => {
      expect(normalizeLocale('invalid-xxx')).toBeUndefined();
    });
  });
});
