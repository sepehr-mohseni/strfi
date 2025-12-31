import {
  countOccurrences,
  countWords,
  countLines,
  countSentences,
  countParagraphs,
  charFrequency,
  wordFrequency,
  indicesOf,
  nthIndexOf,
  extractNumbers,
  extractWords,
  extractEmails,
  extractUrls,
  extractHashtags,
  extractMentions,
  levenshteinDistance,
  similarity,
  longestCommonSubstring,
  longestCommonPrefix,
  longestCommonSuffix
} from '../src/search';

describe('search utilities', () => {
  describe('countOccurrences', () => {
    it('counts occurrences of substring', () => {
      expect(countOccurrences('hello hello hello', 'hello')).toBe(3);
    });

    it('counts overlapping occurrences', () => {
      expect(countOccurrences('aaa', 'aa', true)).toBe(2);
    });

    it('returns 0 for empty search', () => {
      expect(countOccurrences('hello', '')).toBe(0);
    });

    it('returns 0 when not found', () => {
      expect(countOccurrences('hello', 'world')).toBe(0);
    });
  });

  describe('countWords', () => {
    it('counts words in string', () => {
      expect(countWords('hello world')).toBe(2);
    });

    it('handles multiple spaces', () => {
      expect(countWords('hello   world')).toBe(2);
    });

    it('returns 0 for empty string', () => {
      expect(countWords('')).toBe(0);
    });

    it('returns 0 for whitespace only', () => {
      expect(countWords('   ')).toBe(0);
    });
  });

  describe('countLines', () => {
    it('counts lines in string', () => {
      expect(countLines('hello\nworld')).toBe(2);
    });

    it('handles different line endings', () => {
      expect(countLines('a\r\nb\rc')).toBe(3);
    });

    it('returns 0 for empty string', () => {
      expect(countLines('')).toBe(0);
    });
  });

  describe('countSentences', () => {
    it('counts sentences', () => {
      expect(countSentences('Hello. World!')).toBe(2);
    });

    it('handles question marks', () => {
      expect(countSentences('Hello? World!')).toBe(2);
    });

    it('returns 0 for empty string', () => {
      expect(countSentences('')).toBe(0);
    });
  });

  describe('countParagraphs', () => {
    it('counts paragraphs', () => {
      expect(countParagraphs('Hello\n\nWorld')).toBe(2);
    });

    it('returns 0 for empty string', () => {
      expect(countParagraphs('')).toBe(0);
    });
  });

  describe('charFrequency', () => {
    it('returns character frequency map', () => {
      const freq = charFrequency('aab');
      expect(freq.get('a')).toBe(2);
      expect(freq.get('b')).toBe(1);
    });

    it('returns empty map for empty string', () => {
      expect(charFrequency('').size).toBe(0);
    });
  });

  describe('wordFrequency', () => {
    it('returns word frequency map', () => {
      const freq = wordFrequency('hello hello world');
      expect(freq.get('hello')).toBe(2);
      expect(freq.get('world')).toBe(1);
    });

    it('ignores punctuation', () => {
      const freq = wordFrequency('hello, hello!');
      expect(freq.get('hello')).toBe(2);
    });
  });

  describe('indicesOf', () => {
    it('returns all indices of substring', () => {
      expect(indicesOf('hello hello', 'hello')).toEqual([0, 6]);
    });

    it('returns empty array for empty search', () => {
      expect(indicesOf('hello', '')).toEqual([]);
    });

    it('returns empty array when not found', () => {
      expect(indicesOf('hello', 'world')).toEqual([]);
    });
  });

  describe('nthIndexOf', () => {
    it('returns index of nth occurrence', () => {
      expect(nthIndexOf('hello hello hello', 'hello', 2)).toBe(6);
    });

    it('returns -1 if not enough occurrences', () => {
      expect(nthIndexOf('hello', 'hello', 2)).toBe(-1);
    });

    it('returns -1 for n <= 0', () => {
      expect(nthIndexOf('hello', 'hello', 0)).toBe(-1);
    });

    it('returns -1 for empty search', () => {
      expect(nthIndexOf('hello', '', 1)).toBe(-1);
    });
  });

  describe('extractNumbers', () => {
    it('extracts all numbers', () => {
      expect(extractNumbers('a1b2c3')).toEqual([1, 2, 3]);
    });

    it('handles decimals', () => {
      expect(extractNumbers('price: $12.50')).toEqual([12.5]);
    });

    it('handles negative numbers', () => {
      expect(extractNumbers('temp: -5 degrees')).toEqual([-5]);
    });

    it('returns empty array when none found', () => {
      expect(extractNumbers('hello')).toEqual([]);
    });
  });

  describe('extractWords', () => {
    it('extracts all words', () => {
      expect(extractWords('hello world')).toEqual(['hello', 'world']);
    });

    it('filters non-word content', () => {
      expect(extractWords('hello 123 world')).toEqual(['hello', '123', 'world']);
    });
  });

  describe('extractEmails', () => {
    it('extracts email addresses', () => {
      expect(extractEmails('contact: test@example.com')).toEqual(['test@example.com']);
    });

    it('extracts multiple emails', () => {
      expect(extractEmails('a@b.com c@d.com')).toEqual(['a@b.com', 'c@d.com']);
    });

    it('returns empty array when none found', () => {
      expect(extractEmails('no emails here')).toEqual([]);
    });
  });

  describe('extractUrls', () => {
    it('extracts URLs', () => {
      expect(extractUrls('visit https://example.com today')).toEqual(['https://example.com']);
    });

    it('extracts http URLs', () => {
      expect(extractUrls('visit http://example.com')).toEqual(['http://example.com']);
    });

    it('returns empty array when none found', () => {
      expect(extractUrls('no urls here')).toEqual([]);
    });
  });

  describe('extractHashtags', () => {
    it('extracts hashtags', () => {
      expect(extractHashtags('Hello #world #test')).toEqual(['world', 'test']);
    });

    it('returns empty array when none found', () => {
      expect(extractHashtags('no hashtags')).toEqual([]);
    });
  });

  describe('extractMentions', () => {
    it('extracts mentions', () => {
      expect(extractMentions('Hello @user @another')).toEqual(['user', 'another']);
    });

    it('returns empty array when none found', () => {
      expect(extractMentions('no mentions')).toEqual([]);
    });
  });

  describe('levenshteinDistance', () => {
    it('returns 0 for identical strings', () => {
      expect(levenshteinDistance('hello', 'hello')).toBe(0);
    });

    it('returns length for empty string comparison', () => {
      expect(levenshteinDistance('hello', '')).toBe(5);
      expect(levenshteinDistance('', 'hello')).toBe(5);
    });

    it('calculates correct distance', () => {
      expect(levenshteinDistance('kitten', 'sitting')).toBe(3);
    });
  });

  describe('similarity', () => {
    it('returns 1 for identical strings', () => {
      expect(similarity('hello', 'hello')).toBe(1);
    });

    it('returns 1 for empty strings', () => {
      expect(similarity('', '')).toBe(1);
    });

    it('returns value between 0 and 1', () => {
      const sim = similarity('hello', 'hallo');
      expect(sim).toBeGreaterThan(0);
      expect(sim).toBeLessThan(1);
    });
  });

  describe('longestCommonSubstring', () => {
    it('finds longest common substring', () => {
      expect(longestCommonSubstring('abcdef', 'zbcdf')).toBe('bcd');
    });

    it('returns empty for no common substring', () => {
      expect(longestCommonSubstring('abc', 'xyz')).toBe('');
    });

    it('handles empty strings', () => {
      expect(longestCommonSubstring('', 'abc')).toBe('');
      expect(longestCommonSubstring('abc', '')).toBe('');
    });
  });

  describe('longestCommonPrefix', () => {
    it('finds longest common prefix', () => {
      expect(longestCommonPrefix(['hello', 'help', 'hero'])).toBe('he');
    });

    it('returns empty for no common prefix', () => {
      expect(longestCommonPrefix(['abc', 'xyz'])).toBe('');
    });

    it('returns empty for empty array', () => {
      expect(longestCommonPrefix([])).toBe('');
    });

    it('returns full string for single element', () => {
      expect(longestCommonPrefix(['hello'])).toBe('hello');
    });
  });

  describe('longestCommonSuffix', () => {
    it('finds longest common suffix', () => {
      expect(longestCommonSuffix(['testing', 'running', 'jumping'])).toBe('ing');
    });

    it('returns empty for no common suffix', () => {
      expect(longestCommonSuffix(['abc', 'xyz'])).toBe('');
    });

    it('returns empty for empty array', () => {
      expect(longestCommonSuffix([])).toBe('');
    });
  });
});
