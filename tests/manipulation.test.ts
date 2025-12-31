import {
  reverse,
  truncate,
  truncateMiddle,
  wordWrap,
  slugify,
  between,
  betweenAll,
  remove,
  replaceFirst,
  replaceLast,
  replaceAll,
  mask,
  shuffle,
  chunk,
  splitBy,
  join,
  stripTags,
  normalizeLineEndings,
  surround,
  ensurePrefix,
  ensureSuffix,
  removePrefix,
  removeSuffix,
  lines,
  first,
  last
} from '../src/manipulation';

describe('manipulation utilities', () => {
  describe('reverse', () => {
    it('reverses string', () => {
      expect(reverse('hello')).toBe('olleh');
    });

    it('handles unicode', () => {
      expect(reverse('👋🌍')).toBe('🌍👋');
    });

    it('handles empty string', () => {
      expect(reverse('')).toBe('');
    });
  });

  describe('truncate', () => {
    it('truncates long string', () => {
      expect(truncate('hello world', { length: 8 })).toBe('hello...');
    });

    it('does not truncate short string', () => {
      expect(truncate('hello', { length: 10 })).toBe('hello');
    });

    it('uses custom omission', () => {
      expect(truncate('hello world', { length: 8, omission: '…' })).toBe('hello w…');
    });

    it('handles separator string', () => {
      expect(truncate('hello world foo', { length: 12, separator: ' ' })).toBe('hello...');
    });

    it('handles separator regex', () => {
      // With length 14, omission '...' (3 chars), max content is 11 chars
      // 'hello--worl' has separator '--' at position 5, so truncates before it
      expect(truncate('hello--world--foo', { length: 14, separator: /--/ })).toBe('hello...');
    });

    it('handles very short length', () => {
      expect(truncate('hello', { length: 2 })).toBe('..');
    });

    it('handles invalid length', () => {
      expect(truncate('hello', { length: -1 })).toBe('hello');
    });
  });

  describe('truncateMiddle', () => {
    it('truncates in the middle', () => {
      expect(truncateMiddle('hello world', 8)).toBe('hel...ld');
    });

    it('does not truncate short string', () => {
      expect(truncateMiddle('hello', 10)).toBe('hello');
    });

    it('uses custom omission', () => {
      expect(truncateMiddle('hello world', 8, '…')).toBe('hell…rld');
    });

    it('handles very short length', () => {
      expect(truncateMiddle('hello', 2)).toBe('..');
    });

    it('handles length equal to omission', () => {
      expect(truncateMiddle('hello world', 3)).toBe('...');
    });
  });

  describe('wordWrap', () => {
    it('wraps text at specified width', () => {
      expect(wordWrap('hello world', { width: 6 })).toBe('hello\nworld');
    });

    it('handles multiple spaces', () => {
      expect(wordWrap('hello   world', { width: 6 })).toBe('hello\nworld');
    });

    it('handles indent option', () => {
      expect(wordWrap('hello world', { width: 6, indent: '  ' })).toBe('  hello\n  world');
    });

    it('handles cut option for long words', () => {
      expect(wordWrap('helloo', { width: 3, cut: true })).toBe('hel\nloo');
    });

    it('handles paragraphs', () => {
      expect(wordWrap('hello\n\nworld', { width: 10 })).toBe('hello\n\nworld');
    });

    it('handles empty string', () => {
      expect(wordWrap('', { width: 10 })).toBe('');
    });

    it('handles zero width', () => {
      expect(wordWrap('hello', { width: 0 })).toBe('hello');
    });

    it('handles long words without cut', () => {
      expect(wordWrap('hello world', { width: 4, cut: false })).toBe('hello\nworld');
    });
  });

  describe('slugify', () => {
    it('creates slug from string', () => {
      expect(slugify('Hello World')).toBe('hello-world');
    });

    it('removes diacritics', () => {
      expect(slugify('Héllo Wörld')).toBe('hello-world');
    });

    it('uses custom separator', () => {
      expect(slugify('Hello World', { separator: '_' })).toBe('hello_world');
    });

    it('handles uppercase option', () => {
      expect(slugify('Hello World', { lowercase: false })).toBe('Hello-World');
    });

    it('handles strict mode', () => {
      expect(slugify('Hello@World!', { strict: true })).toBe('helloworld');
    });

    it('removes leading/trailing separators', () => {
      expect(slugify('---hello---')).toBe('hello');
    });
  });

  describe('between', () => {
    it('extracts string between delimiters', () => {
      expect(between('hello [world]', '[', ']')).toBe('world');
    });

    it('returns empty string if start not found', () => {
      expect(between('hello world', '[', ']')).toBe('');
    });

    it('returns empty string if end not found', () => {
      expect(between('hello [world', '[', ']')).toBe('');
    });
  });

  describe('betweenAll', () => {
    it('extracts all strings between delimiters', () => {
      expect(betweenAll('hello [world] and [foo]', '[', ']')).toEqual(['world', 'foo']);
    });

    it('returns empty array if none found', () => {
      expect(betweenAll('hello world', '[', ']')).toEqual([]);
    });
  });

  describe('remove', () => {
    it('removes all occurrences of string', () => {
      expect(remove('hello world world', 'world')).toBe('hello  ');
    });

    it('removes matches of regex', () => {
      expect(remove('hello 123 world 456', /\d+/g)).toBe('hello  world ');
    });

    it('handles regex without global flag', () => {
      expect(remove('hello 123 world 456', /\d+/)).toBe('hello  world ');
    });
  });

  describe('replaceFirst', () => {
    it('replaces first occurrence', () => {
      expect(replaceFirst('hello world world', 'world', 'foo')).toBe('hello foo world');
    });

    it('returns original if not found', () => {
      expect(replaceFirst('hello', 'world', 'foo')).toBe('hello');
    });
  });

  describe('replaceLast', () => {
    it('replaces last occurrence', () => {
      expect(replaceLast('hello world world', 'world', 'foo')).toBe('hello world foo');
    });

    it('returns original if not found', () => {
      expect(replaceLast('hello', 'world', 'foo')).toBe('hello');
    });
  });

  describe('replaceAll', () => {
    it('replaces all occurrences', () => {
      expect(replaceAll('hello world world', 'world', 'foo')).toBe('hello foo foo');
    });
  });

  describe('mask', () => {
    it('masks part of string', () => {
      // mask('hello world', 2, 4) masks positions 2-5: 'llo ' -> '****'
      expect(mask('hello world', 2, 4)).toBe('he****world');
    });

    it('masks with custom character', () => {
      expect(mask('hello world', 2, 4, '#')).toBe('he####world');
    });

    it('masks from negative index', () => {
      expect(mask('hello world', -5, 3)).toBe('hello ***ld');
    });

    it('masks to end when length not specified', () => {
      expect(mask('hello', 2)).toBe('he***');
    });

    it('handles out of bounds start', () => {
      expect(mask('hello', 10)).toBe('hello');
    });
  });

  describe('shuffle', () => {
    it('returns string with same characters', () => {
      const result = shuffle('abc');
      expect(result.length).toBe(3);
      expect(result.split('').sort().join('')).toBe('abc');
    });

    it('handles empty string', () => {
      expect(shuffle('')).toBe('');
    });
  });

  describe('chunk', () => {
    it('splits string into chunks', () => {
      expect(chunk('hello', 2)).toEqual(['he', 'll', 'o']);
    });

    it('handles size larger than string', () => {
      expect(chunk('hi', 5)).toEqual(['hi']);
    });

    it('handles empty string', () => {
      expect(chunk('', 2)).toEqual([]);
    });

    it('handles invalid size', () => {
      expect(chunk('hello', 0)).toEqual(['hello']);
    });

    it('handles non-integer size', () => {
      expect(chunk('hello', 1.5)).toEqual(['hello']);
    });
  });

  describe('splitBy', () => {
    it('splits by multiple delimiters', () => {
      expect(splitBy('a,b;c', [',', ';'])).toEqual(['a', 'b', 'c']);
    });

    it('filters empty results', () => {
      expect(splitBy('a,,b', [','])).toEqual(['a', 'b']);
    });

    it('handles empty delimiters', () => {
      expect(splitBy('hello', [])).toEqual(['hello']);
    });
  });

  describe('join', () => {
    it('joins array with separator', () => {
      expect(join(['a', 'b', 'c'], ', ')).toBe('a, b, c');
    });

    it('uses last separator', () => {
      expect(join(['a', 'b', 'c'], ', ', ' and ')).toBe('a, b and c');
    });

    it('handles empty array', () => {
      expect(join([], ', ')).toBe('');
    });

    it('handles single element', () => {
      expect(join(['a'], ', ')).toBe('a');
    });
  });

  describe('stripTags', () => {
    it('removes HTML tags', () => {
      expect(stripTags('<p>hello</p>')).toBe('hello');
    });

    it('handles nested tags', () => {
      expect(stripTags('<div><p>hello</p></div>')).toBe('hello');
    });

    it('handles self-closing tags', () => {
      expect(stripTags('hello<br/>world')).toBe('helloworld');
    });
  });

  describe('normalizeLineEndings', () => {
    it('normalizes to LF by default', () => {
      expect(normalizeLineEndings('hello\r\nworld')).toBe('hello\nworld');
    });

    it('normalizes to CRLF', () => {
      expect(normalizeLineEndings('hello\nworld', '\r\n')).toBe('hello\r\nworld');
    });

    it('normalizes to CR', () => {
      expect(normalizeLineEndings('hello\nworld', '\r')).toBe('hello\rworld');
    });

    it('handles mixed line endings', () => {
      expect(normalizeLineEndings('a\r\nb\nc\rd')).toBe('a\nb\nc\nd');
    });
  });

  describe('surround', () => {
    it('wraps string with wrapper', () => {
      expect(surround('hello', '"')).toBe('"hello"');
    });
  });

  describe('ensurePrefix', () => {
    it('adds prefix if missing', () => {
      expect(ensurePrefix('world', 'hello ')).toBe('hello world');
    });

    it('does not duplicate prefix', () => {
      expect(ensurePrefix('hello world', 'hello ')).toBe('hello world');
    });
  });

  describe('ensureSuffix', () => {
    it('adds suffix if missing', () => {
      expect(ensureSuffix('hello', '.txt')).toBe('hello.txt');
    });

    it('does not duplicate suffix', () => {
      expect(ensureSuffix('hello.txt', '.txt')).toBe('hello.txt');
    });
  });

  describe('removePrefix', () => {
    it('removes prefix', () => {
      expect(removePrefix('hello world', 'hello ')).toBe('world');
    });

    it('returns original if no prefix', () => {
      expect(removePrefix('world', 'hello ')).toBe('world');
    });
  });

  describe('removeSuffix', () => {
    it('removes suffix', () => {
      expect(removeSuffix('hello.txt', '.txt')).toBe('hello');
    });

    it('returns original if no suffix', () => {
      expect(removeSuffix('hello', '.txt')).toBe('hello');
    });
  });

  describe('lines', () => {
    it('splits into lines', () => {
      expect(lines('a\nb\nc')).toEqual(['a', 'b', 'c']);
    });

    it('handles different line endings', () => {
      expect(lines('a\r\nb\nc\rd')).toEqual(['a', 'b', 'c', 'd']);
    });
  });

  describe('first', () => {
    it('gets first n chars', () => {
      expect(first('hello', 2)).toBe('he');
    });

    it('returns whole string if n > length', () => {
      expect(first('hi', 5)).toBe('hi');
    });
  });

  describe('last', () => {
    it('gets last n chars', () => {
      expect(last('hello', 2)).toBe('lo');
    });

    it('returns whole string if n > length', () => {
      expect(last('hi', 5)).toBe('hi');
    });
  });
});
