import {
  toUpperCase,
  toLowerCase,
  capitalize,
  uncapitalize,
  titleCase,
  camelCase,
  pascalCase,
  snakeCase,
  kebabCase,
  constantCase,
  dotCase,
  pathCase,
  sentenceCase,
  swapCase,
  isUpperCase,
  isLowerCase,
  isTitleCase
} from '../src/case';

describe('case utilities', () => {
  describe('toUpperCase', () => {
    it('converts to uppercase', () => {
      expect(toUpperCase('hello')).toBe('HELLO');
    });

    it('handles empty string', () => {
      expect(toUpperCase('')).toBe('');
    });

    it('uses locale when provided', () => {
      expect(toUpperCase('istanbul', { locale: 'tr-TR' })).toBe('İSTANBUL');
    });

    it('handles null/undefined', () => {
      expect(toUpperCase(null as unknown as string)).toBe('');
    });
  });

  describe('toLowerCase', () => {
    it('converts to lowercase', () => {
      expect(toLowerCase('HELLO')).toBe('hello');
    });

    it('handles empty string', () => {
      expect(toLowerCase('')).toBe('');
    });

    it('uses locale when provided', () => {
      expect(toLowerCase('İSTANBUL', { locale: 'tr-TR' })).toBe('istanbul');
    });
  });

  describe('capitalize', () => {
    it('capitalizes first character', () => {
      expect(capitalize('hello')).toBe('Hello');
    });

    it('handles empty string', () => {
      expect(capitalize('')).toBe('');
    });

    it('handles single character', () => {
      expect(capitalize('h')).toBe('H');
    });

    it('uses locale when provided', () => {
      expect(capitalize('istanbul', { locale: 'tr-TR' })).toBe('İstanbul');
    });
  });

  describe('uncapitalize', () => {
    it('uncapitalizes first character', () => {
      expect(uncapitalize('Hello')).toBe('hello');
    });

    it('handles empty string', () => {
      expect(uncapitalize('')).toBe('');
    });
  });

  describe('titleCase', () => {
    it('capitalizes first letter of each word', () => {
      expect(titleCase('hello world')).toBe('Hello World');
    });

    it('handles empty string', () => {
      expect(titleCase('')).toBe('');
    });
  });

  describe('camelCase', () => {
    it('converts hyphenated string', () => {
      expect(camelCase('hello-world')).toBe('helloWorld');
    });

    it('converts underscored string', () => {
      expect(camelCase('hello_world')).toBe('helloWorld');
    });

    it('converts space-separated string', () => {
      expect(camelCase('hello world')).toBe('helloWorld');
    });

    it('handles empty string', () => {
      expect(camelCase('')).toBe('');
    });

    it('handles already camelCase', () => {
      expect(camelCase('helloWorld')).toBe('helloWorld');
    });

    it('lowercases first character of PascalCase', () => {
      expect(camelCase('HelloWorld')).toBe('helloWorld');
    });
  });

  describe('pascalCase', () => {
    it('converts hyphenated string', () => {
      expect(pascalCase('hello-world')).toBe('HelloWorld');
    });

    it('converts underscored string', () => {
      expect(pascalCase('hello_world')).toBe('HelloWorld');
    });

    it('handles empty string', () => {
      expect(pascalCase('')).toBe('');
    });
  });

  describe('snakeCase', () => {
    it('converts camelCase', () => {
      expect(snakeCase('helloWorld')).toBe('hello_world');
    });

    it('converts hyphenated string', () => {
      expect(snakeCase('hello-world')).toBe('hello_world');
    });

    it('converts space-separated', () => {
      expect(snakeCase('hello world')).toBe('hello_world');
    });

    it('handles empty string', () => {
      expect(snakeCase('')).toBe('');
    });
  });

  describe('kebabCase', () => {
    it('converts camelCase', () => {
      expect(kebabCase('helloWorld')).toBe('hello-world');
    });

    it('converts underscored string', () => {
      expect(kebabCase('hello_world')).toBe('hello-world');
    });

    it('converts space-separated', () => {
      expect(kebabCase('hello world')).toBe('hello-world');
    });

    it('handles empty string', () => {
      expect(kebabCase('')).toBe('');
    });
  });

  describe('constantCase', () => {
    it('converts camelCase', () => {
      expect(constantCase('helloWorld')).toBe('HELLO_WORLD');
    });

    it('handles empty string', () => {
      expect(constantCase('')).toBe('');
    });
  });

  describe('dotCase', () => {
    it('converts camelCase', () => {
      expect(dotCase('helloWorld')).toBe('hello.world');
    });

    it('handles empty string', () => {
      expect(dotCase('')).toBe('');
    });
  });

  describe('pathCase', () => {
    it('converts camelCase', () => {
      expect(pathCase('helloWorld')).toBe('hello/world');
    });

    it('handles empty string', () => {
      expect(pathCase('')).toBe('');
    });
  });

  describe('sentenceCase', () => {
    it('converts camelCase to sentence', () => {
      expect(sentenceCase('helloWorld')).toBe('Hello world');
    });

    it('handles empty string', () => {
      expect(sentenceCase('')).toBe('');
    });
  });

  describe('swapCase', () => {
    it('swaps case of all characters', () => {
      expect(swapCase('HeLLo')).toBe('hEllO');
    });

    it('handles empty string', () => {
      expect(swapCase('')).toBe('');
    });
  });

  describe('isUpperCase', () => {
    it('returns true for uppercase string', () => {
      expect(isUpperCase('HELLO')).toBe(true);
    });

    it('returns false for lowercase string', () => {
      expect(isUpperCase('hello')).toBe(false);
    });

    it('returns false for mixed case', () => {
      expect(isUpperCase('HeLLo')).toBe(false);
    });

    it('returns false for non-alphabetic', () => {
      expect(isUpperCase('123')).toBe(false);
    });
  });

  describe('isLowerCase', () => {
    it('returns true for lowercase string', () => {
      expect(isLowerCase('hello')).toBe(true);
    });

    it('returns false for uppercase string', () => {
      expect(isLowerCase('HELLO')).toBe(false);
    });

    it('returns false for mixed case', () => {
      expect(isLowerCase('HeLLo')).toBe(false);
    });

    it('returns false for non-alphabetic', () => {
      expect(isLowerCase('123')).toBe(false);
    });
  });

  describe('isTitleCase', () => {
    it('returns true for title case', () => {
      expect(isTitleCase('Hello World')).toBe(true);
    });

    it('returns false for lowercase', () => {
      expect(isTitleCase('hello world')).toBe(false);
    });

    it('returns false for non-alphabetic', () => {
      expect(isTitleCase('123')).toBe(false);
    });
  });
});
