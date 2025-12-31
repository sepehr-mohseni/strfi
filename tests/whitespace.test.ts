import {
  trim,
  trimStart,
  trimEnd,
  trimChars,
  trimCharsStart,
  trimCharsEnd,
  collapseWhitespace,
  removeWhitespace,
  padStart,
  padEnd,
  center,
  repeat,
  insert,
  removeAt,
  indent,
  dedent
} from '../src/whitespace';

describe('whitespace utilities', () => {
  describe('trim', () => {
    it('removes whitespace from both ends', () => {
      expect(trim('  hello  ')).toBe('hello');
    });

    it('handles empty string', () => {
      expect(trim('')).toBe('');
    });

    it('handles null/undefined', () => {
      expect(trim(null as unknown as string)).toBe('');
    });
  });

  describe('trimStart', () => {
    it('removes whitespace from start', () => {
      expect(trimStart('  hello  ')).toBe('hello  ');
    });

    it('handles empty string', () => {
      expect(trimStart('')).toBe('');
    });
  });

  describe('trimEnd', () => {
    it('removes whitespace from end', () => {
      expect(trimEnd('  hello  ')).toBe('  hello');
    });

    it('handles empty string', () => {
      expect(trimEnd('')).toBe('');
    });
  });

  describe('trimChars', () => {
    it('removes specific characters from both ends', () => {
      expect(trimChars('---hello---', '-')).toBe('hello');
    });

    it('removes multiple characters', () => {
      expect(trimChars('-_-hello-_-', '-_')).toBe('hello');
    });

    it('handles empty chars', () => {
      expect(trimChars('hello', '')).toBe('hello');
    });

    it('handles empty string', () => {
      expect(trimChars('', '-')).toBe('');
    });

    it('handles regex special characters', () => {
      expect(trimChars('...hello...', '.')).toBe('hello');
    });
  });

  describe('trimCharsStart', () => {
    it('removes specific characters from start', () => {
      expect(trimCharsStart('---hello', '-')).toBe('hello');
    });

    it('handles empty chars', () => {
      expect(trimCharsStart('hello', '')).toBe('hello');
    });
  });

  describe('trimCharsEnd', () => {
    it('removes specific characters from end', () => {
      expect(trimCharsEnd('hello---', '-')).toBe('hello');
    });

    it('handles empty chars', () => {
      expect(trimCharsEnd('hello', '')).toBe('hello');
    });
  });

  describe('collapseWhitespace', () => {
    it('collapses multiple spaces', () => {
      expect(collapseWhitespace('hello   world')).toBe('hello world');
    });

    it('handles tabs and newlines', () => {
      expect(collapseWhitespace('hello\t\nworld')).toBe('hello world');
    });

    it('trims ends', () => {
      expect(collapseWhitespace('  hello   world  ')).toBe('hello world');
    });
  });

  describe('removeWhitespace', () => {
    it('removes all whitespace', () => {
      expect(removeWhitespace('hello world')).toBe('helloworld');
    });

    it('handles tabs and newlines', () => {
      expect(removeWhitespace('hello\t\nworld')).toBe('helloworld');
    });
  });

  describe('padStart', () => {
    it('pads string at start', () => {
      expect(padStart('hello', 10)).toBe('     hello');
    });

    it('pads with custom character', () => {
      expect(padStart('hello', 10, '0')).toBe('00000hello');
    });

    it('does not pad if already long enough', () => {
      expect(padStart('hello', 3)).toBe('hello');
    });

    it('handles invalid length', () => {
      expect(padStart('hello', -1)).toBe('hello');
    });

    it('uses first character of pad string', () => {
      expect(padStart('hello', 10, 'ab')).toBe('aaaaahello');
    });

    it('handles empty pad character', () => {
      expect(padStart('hello', 10, '')).toBe('     hello');
    });
  });

  describe('padEnd', () => {
    it('pads string at end', () => {
      expect(padEnd('hello', 10)).toBe('hello     ');
    });

    it('pads with custom character', () => {
      expect(padEnd('hello', 10, '0')).toBe('hello00000');
    });

    it('does not pad if already long enough', () => {
      expect(padEnd('hello', 3)).toBe('hello');
    });

    it('handles invalid length', () => {
      expect(padEnd('hello', -1)).toBe('hello');
    });
  });

  describe('center', () => {
    it('centers string', () => {
      expect(center('hello', 11)).toBe('   hello   ');
    });

    it('handles odd padding', () => {
      expect(center('hi', 5)).toBe(' hi  ');
    });

    it('pads with custom character', () => {
      expect(center('hello', 11, '-')).toBe('---hello---');
    });

    it('does not pad if already long enough', () => {
      expect(center('hello', 3)).toBe('hello');
    });

    it('handles invalid length', () => {
      expect(center('hello', -1)).toBe('hello');
    });
  });

  describe('repeat', () => {
    it('repeats string n times', () => {
      expect(repeat('ab', 3)).toBe('ababab');
    });

    it('handles zero count', () => {
      expect(repeat('ab', 0)).toBe('');
    });

    it('handles negative count', () => {
      expect(repeat('ab', -1)).toBe('');
    });

    it('handles non-integer count', () => {
      expect(repeat('ab', 1.5)).toBe('');
    });
  });

  describe('insert', () => {
    it('inserts string at position', () => {
      expect(insert('hello', 2, 'XX')).toBe('heXXllo');
    });

    it('inserts at start', () => {
      expect(insert('hello', 0, 'XX')).toBe('XXhello');
    });

    it('inserts at end', () => {
      expect(insert('hello', 5, 'XX')).toBe('helloXX');
    });

    it('handles negative index', () => {
      expect(insert('hello', -1, 'XX')).toBe('XXhello');
    });

    it('handles index beyond length', () => {
      expect(insert('hello', 100, 'XX')).toBe('helloXX');
    });
  });

  describe('removeAt', () => {
    it('removes characters at position', () => {
      expect(removeAt('hello', 1, 2)).toBe('hlo');
    });

    it('removes one character by default', () => {
      expect(removeAt('hello', 1)).toBe('hllo');
    });

    it('handles negative index', () => {
      expect(removeAt('hello', -1)).toBe('hello');
    });

    it('handles index beyond length', () => {
      expect(removeAt('hello', 100)).toBe('hello');
    });

    it('handles invalid count', () => {
      expect(removeAt('hello', 1, 0)).toBe('hello');
    });
  });

  describe('indent', () => {
    it('adds indentation to each line', () => {
      expect(indent('hello\nworld', 2)).toBe('  hello\n  world');
    });

    it('uses default 2 spaces', () => {
      expect(indent('hello')).toBe('  hello');
    });

    it('handles empty string', () => {
      expect(indent('')).toBe('  ');
    });

    it('handles negative spaces', () => {
      expect(indent('hello', -1)).toBe('hello');
    });
  });

  describe('dedent', () => {
    it('removes common indentation', () => {
      expect(dedent('  hello\n  world')).toBe('hello\nworld');
    });

    it('handles mixed indentation', () => {
      expect(dedent('  hello\n    world')).toBe('hello\n  world');
    });

    it('preserves empty lines', () => {
      expect(dedent('  hello\n\n  world')).toBe('hello\n\nworld');
    });

    it('handles string with only empty lines', () => {
      expect(dedent('\n\n')).toBe('\n\n');
    });
  });
});
