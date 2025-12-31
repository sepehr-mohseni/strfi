import {
  escapeHtml,
  unescapeHtml,
  escapeRegex,
  escapeSqlLike,
  escapeShell,
  escapeXml,
  unescapeXml,
  toBase64,
  fromBase64,
  toBase64Url,
  fromBase64Url,
  encodeUrl,
  decodeUrl,
  toHex,
  fromHex,
  toAsciiCodes,
  fromAsciiCodes,
  rot13
} from '../src/escape';

describe('escape utilities', () => {
  describe('escapeHtml', () => {
    it('escapes HTML special characters', () => {
      expect(escapeHtml('<script>alert("xss")</script>')).toBe(
        '&lt;script&gt;alert(&quot;xss&quot;)&lt;&#x2F;script&gt;'
      );
    });

    it('escapes ampersand', () => {
      expect(escapeHtml('a & b')).toBe('a &amp; b');
    });

    it('escapes single quotes', () => {
      expect(escapeHtml("it's")).toBe('it&#x27;s');
    });

    it('escapes backticks', () => {
      expect(escapeHtml('`code`')).toBe('&#x60;code&#x60;');
    });

    it('handles empty string', () => {
      expect(escapeHtml('')).toBe('');
    });
  });

  describe('unescapeHtml', () => {
    it('unescapes HTML entities', () => {
      expect(unescapeHtml('&lt;div&gt;')).toBe('<div>');
    });

    it('unescapes quotes', () => {
      expect(unescapeHtml('&quot;hello&quot;')).toBe('"hello"');
    });

    it('unescapes single quotes', () => {
      expect(unescapeHtml('&#x27;hello&#39;')).toBe("'hello'");
    });

    it('unescapes nbsp', () => {
      expect(unescapeHtml('hello&nbsp;world')).toBe('hello world');
    });
  });

  describe('escapeRegex', () => {
    it('escapes regex special characters', () => {
      expect(escapeRegex('a.b*c?d+')).toBe('a\\.b\\*c\\?d\\+');
    });

    it('escapes brackets', () => {
      expect(escapeRegex('[a-z]')).toBe('\\[a\\-z\\]');
    });

    it('escapes curly braces', () => {
      expect(escapeRegex('{1,3}')).toBe('\\{1,3\\}');
    });
  });

  describe('escapeSqlLike', () => {
    it('escapes percent sign', () => {
      expect(escapeSqlLike('100%')).toBe('100\\%');
    });

    it('escapes underscore', () => {
      expect(escapeSqlLike('hello_world')).toBe('hello\\_world');
    });

    it('escapes backslash', () => {
      expect(escapeSqlLike('path\\to')).toBe('path\\\\to');
    });

    it('uses custom escape char', () => {
      expect(escapeSqlLike('100%', '!')).toBe('100!%');
    });
  });

  describe('escapeShell', () => {
    it('wraps in single quotes', () => {
      expect(escapeShell('hello world')).toBe("'hello world'");
    });

    it('escapes single quotes', () => {
      expect(escapeShell("it's")).toBe("'it'\"'\"'s'");
    });

    it('handles empty string', () => {
      expect(escapeShell('')).toBe("''");
    });
  });

  describe('escapeXml', () => {
    it('escapes XML special characters', () => {
      expect(escapeXml('<tag attr="value">')).toBe('&lt;tag attr=&quot;value&quot;&gt;');
    });

    it('escapes apostrophe', () => {
      expect(escapeXml("it's")).toBe('it&apos;s');
    });
  });

  describe('unescapeXml', () => {
    it('unescapes XML entities', () => {
      expect(unescapeXml('&lt;tag&gt;')).toBe('<tag>');
    });

    it('unescapes apostrophe', () => {
      expect(unescapeXml('it&apos;s')).toBe("it's");
    });
  });

  describe('toBase64', () => {
    it('encodes string to base64', () => {
      expect(toBase64('hello')).toBe('aGVsbG8=');
    });

    it('handles unicode', () => {
      expect(toBase64('héllo')).toBe('aMOpbGxv');
    });

    it('handles empty string', () => {
      expect(toBase64('')).toBe('');
    });
  });

  describe('fromBase64', () => {
    it('decodes base64 to string', () => {
      expect(fromBase64('aGVsbG8=')).toBe('hello');
    });

    it('handles unicode', () => {
      expect(fromBase64('aMOpbGxv')).toBe('héllo');
    });
  });

  describe('toBase64Url', () => {
    it('encodes to URL-safe base64', () => {
      const result = toBase64Url('hello world!');
      expect(result).not.toContain('+');
      expect(result).not.toContain('/');
      expect(result).not.toContain('=');
    });
  });

  describe('fromBase64Url', () => {
    it('decodes URL-safe base64', () => {
      const encoded = toBase64Url('hello world!');
      expect(fromBase64Url(encoded)).toBe('hello world!');
    });

    it('handles strings that need padding', () => {
      expect(fromBase64Url('aGVsbG8')).toBe('hello');
    });
  });

  describe('encodeUrl', () => {
    it('encodes URL characters', () => {
      expect(encodeUrl('hello world')).toBe('hello%20world');
    });

    it('encodes special characters', () => {
      expect(encodeUrl('a=b&c=d')).toBe('a%3Db%26c%3Dd');
    });
  });

  describe('decodeUrl', () => {
    it('decodes URL characters', () => {
      expect(decodeUrl('hello%20world')).toBe('hello world');
    });
  });

  describe('toHex', () => {
    it('converts string to hex', () => {
      expect(toHex('hello')).toBe('68656c6c6f');
    });

    it('handles empty string', () => {
      expect(toHex('')).toBe('');
    });
  });

  describe('fromHex', () => {
    it('converts hex to string', () => {
      expect(fromHex('68656c6c6f')).toBe('hello');
    });

    it('returns empty for odd length', () => {
      expect(fromHex('686')).toBe('');
    });

    it('returns empty for invalid hex', () => {
      expect(fromHex('xyz')).toBe('');
    });

    it('handles empty string', () => {
      expect(fromHex('')).toBe('');
    });
  });

  describe('toAsciiCodes', () => {
    it('converts string to ASCII codes', () => {
      expect(toAsciiCodes('abc')).toEqual([97, 98, 99]);
    });

    it('handles empty string', () => {
      expect(toAsciiCodes('')).toEqual([]);
    });
  });

  describe('fromAsciiCodes', () => {
    it('converts ASCII codes to string', () => {
      expect(fromAsciiCodes([97, 98, 99])).toBe('abc');
    });

    it('handles empty array', () => {
      expect(fromAsciiCodes([])).toBe('');
    });
  });

  describe('rot13', () => {
    it('encodes with ROT13', () => {
      expect(rot13('hello')).toBe('uryyb');
    });

    it('decodes with ROT13', () => {
      expect(rot13('uryyb')).toBe('hello');
    });

    it('preserves non-alphabetic characters', () => {
      expect(rot13('hello 123!')).toBe('uryyb 123!');
    });

    it('handles mixed case', () => {
      expect(rot13('Hello World')).toBe('Uryyb Jbeyq');
    });
  });
});
