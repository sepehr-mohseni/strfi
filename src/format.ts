/**
 * Template interpolation and formatting utilities
 */

import { ensureString } from './internal/validation';
import type { TemplateOptions } from './types';

/**
 * Interpolates template with values
 */
export function template(str: string, data: Record<string, unknown>, options?: TemplateOptions): string {
  const s = ensureString(str);
  const open = options?.open ?? '{{';
  const close = options?.close ?? '}}';
  
  const escapedOpen = open.replace(/[-\\^$*+?.()|[\]{}]/g, '\\$&');
  const escapedClose = close.replace(/[-\\^$*+?.()|[\]{}]/g, '\\$&');
  const pattern = new RegExp(`${escapedOpen}\\s*([\\w.]+)\\s*${escapedClose}`, 'g');
  
  return s.replace(pattern, (_, key: string) => {
    const value = getNestedValue(data, key);
    return value !== undefined ? String(value) : '';
  });
}

/**
 * Gets nested value from object using dot notation
 */
function getNestedValue(obj: Record<string, unknown>, path: string): unknown {
  return path.split('.').reduce((current: unknown, key) => {
    if (current !== null && typeof current === 'object' && key in current) {
      return (current as Record<string, unknown>)[key];
    }
    return undefined;
  }, obj);
}

/**
 * Formats string with positional arguments
 */
export function format(str: string, ...args: unknown[]): string {
  const s = ensureString(str);
  return s.replace(/{(\d+)}/g, (_, index: string) => {
    const i = parseInt(index, 10);
    return i < args.length ? String(args[i]) : '';
  });
}

/**
 * Formats string with named arguments
 */
export function formatNamed(str: string, values: Record<string, unknown>): string {
  const s = ensureString(str);
  return s.replace(/{(\w+)}/g, (_, key: string) => {
    return Object.prototype.hasOwnProperty.call(values, key) ? String(values[key]) : '';
  });
}

/**
 * Sprintf-like formatting
 */
export function sprintf(format: string, ...args: unknown[]): string {
  const s = ensureString(format);
  let argIndex = 0;
  
  return s.replace(/%([%dsfoxXbc])/g, (match, specifier: string) => {
    if (specifier === '%') {
      return '%';
    }
    
    if (argIndex >= args.length) {
      return match;
    }
    
    const arg = args[argIndex++];
    
    switch (specifier) {
      case 'd':
        return String(Math.floor(Number(arg)));
      case 'f':
        return String(Number(arg));
      case 's':
        return String(arg);
      case 'o':
        return (Number(arg) >>> 0).toString(8);
      case 'x':
        return (Number(arg) >>> 0).toString(16);
      case 'X':
        return (Number(arg) >>> 0).toString(16).toUpperCase();
      case 'b':
        return (Number(arg) >>> 0).toString(2);
      case 'c':
        return String.fromCharCode(Number(arg));
      default:
        return match;
    }
  });
}

/**
 * Pads number with zeros
 */
export function zeroPad(num: number, length: number): string {
  const str = Math.abs(num).toString();
  const padded = str.padStart(length, '0');
  return num < 0 ? '-' + padded : padded;
}

/**
 * Formats number with thousands separator
 */
export function formatThousands(num: number, separator = ','): string {
  const parts = num.toString().split('.');
  const intPart = parts[0] ?? '';
  const decPart = parts[1];
  
  const formatted = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, separator);
  
  return decPart !== undefined ? `${formatted}.${decPart}` : formatted;
}

/**
 * Formats bytes to human readable size
 */
export function formatBytes(bytes: number, decimals = 2): string {
  if (bytes === 0) {
    return '0 Bytes';
  }
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];
  const i = Math.floor(Math.log(Math.abs(bytes)) / Math.log(k));
  const clampedI = Math.min(i, sizes.length - 1);
  
  return `${parseFloat((bytes / Math.pow(k, clampedI)).toFixed(decimals))} ${sizes[clampedI]}`;
}

/**
 * Formats duration in milliseconds to human readable
 */
export function formatDuration(ms: number): string {
  const seconds = Math.floor((ms / 1000) % 60);
  const minutes = Math.floor((ms / (1000 * 60)) % 60);
  const hours = Math.floor((ms / (1000 * 60 * 60)) % 24);
  const days = Math.floor(ms / (1000 * 60 * 60 * 24));
  
  const parts: string[] = [];
  
  if (days > 0) {
    parts.push(`${days}d`);
  }
  if (hours > 0) {
    parts.push(`${hours}h`);
  }
  if (minutes > 0) {
    parts.push(`${minutes}m`);
  }
  if (seconds > 0 || parts.length === 0) {
    parts.push(`${seconds}s`);
  }
  
  return parts.join(' ');
}

/**
 * Creates ordinal string (1st, 2nd, 3rd, etc.)
 */
export function ordinal(num: number): string {
  const n = Math.abs(num);
  const suffix: string[] = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  const idx1 = (v - 20) % 10;
  const idx2 = v;
  return num + (suffix[idx1] ?? suffix[idx2] ?? 'th');
}

/**
 * Generates lorem ipsum text
 */
export function loremIpsum(words: number): string {
  const lorem = 'lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum'.split(' ');
  
  const result: string[] = [];
  for (let i = 0; i < words; i++) {
    result.push(lorem[i % lorem.length] ?? 'lorem');
  }
  
  const text = result.join(' ');
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/**
 * Generates random string
 */
export function randomString(length: number, charset = 'alphanumeric'): string {
  const charsets: Record<string, string> = {
    alphabetic: 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz',
    numeric: '0123456789',
    alphanumeric: 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789',
    hex: '0123456789abcdef',
    base64: 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/',
    urlsafe: 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'
  };
  
  const chars = charsets[charset] ?? charset;
  let result = '';
  
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  
  return result;
}

/**
 * Generates UUID v4
 */
export function uuid(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

/**
 * Creates a hash code from string
 */
export function hashCode(str: string): number {
  const s = ensureString(str);
  let hash = 0;
  
  for (let i = 0; i < s.length; i++) {
    const char = s.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  
  return hash;
}
