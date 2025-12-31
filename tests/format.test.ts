import {
  template,
  format,
  formatNamed,
  sprintf,
  zeroPad,
  formatThousands,
  formatBytes,
  formatDuration,
  ordinal,
  loremIpsum,
  randomString,
  uuid,
  hashCode
} from '../src/format';

describe('format utilities', () => {
  describe('template', () => {
    it('interpolates values', () => {
      expect(template('Hello {{name}}', { name: 'World' })).toBe('Hello World');
    });

    it('handles nested values', () => {
      expect(template('Hello {{user.name}}', { user: { name: 'John' } })).toBe('Hello John');
    });

    it('handles missing values', () => {
      expect(template('Hello {{name}}', {})).toBe('Hello ');
    });

    it('uses custom delimiters', () => {
      expect(template('Hello <% name %>', { name: 'World' }, { open: '<%', close: '%>' })).toBe('Hello World');
    });

    it('handles whitespace in placeholders', () => {
      expect(template('Hello {{ name }}', { name: 'World' })).toBe('Hello World');
    });
  });

  describe('format', () => {
    it('formats with positional arguments', () => {
      expect(format('Hello {0}!', 'World')).toBe('Hello World!');
    });

    it('handles multiple arguments', () => {
      expect(format('{0} + {1} = {2}', 1, 2, 3)).toBe('1 + 2 = 3');
    });

    it('handles missing arguments', () => {
      expect(format('Hello {0} {1}!', 'World')).toBe('Hello World !');
    });
  });

  describe('formatNamed', () => {
    it('formats with named arguments', () => {
      expect(formatNamed('Hello {name}!', { name: 'World' })).toBe('Hello World!');
    });

    it('handles missing values', () => {
      expect(formatNamed('Hello {name}!', {})).toBe('Hello !');
    });
  });

  describe('sprintf', () => {
    it('formats string (%s)', () => {
      expect(sprintf('Hello %s!', 'World')).toBe('Hello World!');
    });

    it('formats integer (%d)', () => {
      expect(sprintf('Count: %d', 42)).toBe('Count: 42');
    });

    it('formats float (%f)', () => {
      expect(sprintf('Value: %f', 3.14)).toBe('Value: 3.14');
    });

    it('formats octal (%o)', () => {
      expect(sprintf('Octal: %o', 8)).toBe('Octal: 10');
    });

    it('formats hex (%x)', () => {
      expect(sprintf('Hex: %x', 255)).toBe('Hex: ff');
    });

    it('formats uppercase hex (%X)', () => {
      expect(sprintf('Hex: %X', 255)).toBe('Hex: FF');
    });

    it('formats binary (%b)', () => {
      expect(sprintf('Binary: %b', 5)).toBe('Binary: 101');
    });

    it('formats character (%c)', () => {
      expect(sprintf('Char: %c', 65)).toBe('Char: A');
    });

    it('escapes percent (%%)', () => {
      expect(sprintf('100%%')).toBe('100%');
    });

    it('handles missing arguments', () => {
      expect(sprintf('Value: %d')).toBe('Value: %d');
    });
  });

  describe('zeroPad', () => {
    it('pads number with zeros', () => {
      expect(zeroPad(5, 3)).toBe('005');
    });

    it('handles negative numbers', () => {
      expect(zeroPad(-5, 3)).toBe('-005');
    });

    it('does not truncate longer numbers', () => {
      expect(zeroPad(1234, 2)).toBe('1234');
    });
  });

  describe('formatThousands', () => {
    it('adds thousand separators', () => {
      expect(formatThousands(1234567)).toBe('1,234,567');
    });

    it('handles decimals', () => {
      expect(formatThousands(1234.56)).toBe('1,234.56');
    });

    it('uses custom separator', () => {
      expect(formatThousands(1234567, '.')).toBe('1.234.567');
    });
  });

  describe('formatBytes', () => {
    it('formats bytes', () => {
      expect(formatBytes(0)).toBe('0 Bytes');
    });

    it('formats kilobytes', () => {
      expect(formatBytes(1024)).toBe('1 KB');
    });

    it('formats megabytes', () => {
      expect(formatBytes(1048576)).toBe('1 MB');
    });

    it('formats with decimals', () => {
      expect(formatBytes(1536, 1)).toBe('1.5 KB');
    });
  });

  describe('formatDuration', () => {
    it('formats seconds', () => {
      expect(formatDuration(5000)).toBe('5s');
    });

    it('formats minutes and seconds', () => {
      expect(formatDuration(125000)).toBe('2m 5s');
    });

    it('formats hours', () => {
      expect(formatDuration(3725000)).toBe('1h 2m 5s');
    });

    it('formats days', () => {
      expect(formatDuration(90061000)).toBe('1d 1h 1m 1s');
    });

    it('handles zero', () => {
      expect(formatDuration(0)).toBe('0s');
    });
  });

  describe('ordinal', () => {
    it('returns 1st', () => {
      expect(ordinal(1)).toBe('1st');
    });

    it('returns 2nd', () => {
      expect(ordinal(2)).toBe('2nd');
    });

    it('returns 3rd', () => {
      expect(ordinal(3)).toBe('3rd');
    });

    it('returns 4th', () => {
      expect(ordinal(4)).toBe('4th');
    });

    it('returns 11th', () => {
      expect(ordinal(11)).toBe('11th');
    });

    it('returns 12th', () => {
      expect(ordinal(12)).toBe('12th');
    });

    it('returns 13th', () => {
      expect(ordinal(13)).toBe('13th');
    });

    it('returns 21st', () => {
      expect(ordinal(21)).toBe('21st');
    });
  });

  describe('loremIpsum', () => {
    it('generates specified number of words', () => {
      const result = loremIpsum(10);
      expect(result.split(' ').length).toBe(10);
    });

    it('capitalizes first letter', () => {
      const result = loremIpsum(5);
      const firstChar = result.charAt(0);
      expect(firstChar).toBe(firstChar.toUpperCase());
    });
  });

  describe('randomString', () => {
    it('generates string of specified length', () => {
      expect(randomString(10).length).toBe(10);
    });

    it('generates alphanumeric by default', () => {
      const result = randomString(100);
      expect(/^[a-zA-Z0-9]+$/.test(result)).toBe(true);
    });

    it('generates alphabetic only', () => {
      const result = randomString(100, 'alphabetic');
      expect(/^[a-zA-Z]+$/.test(result)).toBe(true);
    });

    it('generates numeric only', () => {
      const result = randomString(100, 'numeric');
      expect(/^[0-9]+$/.test(result)).toBe(true);
    });

    it('generates hex', () => {
      const result = randomString(100, 'hex');
      expect(/^[0-9a-f]+$/.test(result)).toBe(true);
    });

    it('uses custom charset', () => {
      const result = randomString(10, 'abc');
      expect(/^[abc]+$/.test(result)).toBe(true);
    });
  });

  describe('uuid', () => {
    it('generates valid UUID v4', () => {
      const result = uuid();
      const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
      expect(uuidRegex.test(result)).toBe(true);
    });

    it('generates unique UUIDs', () => {
      const uuid1 = uuid();
      const uuid2 = uuid();
      expect(uuid1).not.toBe(uuid2);
    });
  });

  describe('hashCode', () => {
    it('generates consistent hash', () => {
      expect(hashCode('hello')).toBe(hashCode('hello'));
    });

    it('generates different hashes for different strings', () => {
      expect(hashCode('hello')).not.toBe(hashCode('world'));
    });

    it('returns 0 for empty string', () => {
      expect(hashCode('')).toBe(0);
    });
  });
});
