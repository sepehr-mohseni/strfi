/**
 * Configuration options for locale-sensitive operations
 */
export interface LocaleOptions {
  locale?: string | string[];
  sensitivity?: 'base' | 'accent' | 'case' | 'variant';
}

/**
 * Options for truncation operations
 */
export interface TruncateOptions {
  length: number;
  omission?: string;
  separator?: string | RegExp;
}

/**
 * Options for word wrap operations
 */
export interface WrapOptions {
  width: number;
  indent?: string;
  cut?: boolean;
}

/**
 * Options for padding operations
 */
export interface PadOptions {
  length: number;
  char?: string;
}

/**
 * Options for slug generation
 */
export interface SlugOptions {
  separator?: string;
  lowercase?: boolean;
  strict?: boolean;
  locale?: string;
}

/**
 * Template interpolation options
 */
export interface TemplateOptions {
  open?: string;
  close?: string;
}

/**
 * Options for comparison operations
 */
export interface CompareOptions extends LocaleOptions {
  ignoreCase?: boolean;
  numeric?: boolean;
}

/**
 * Search and replace options
 */
export interface ReplaceOptions {
  all?: boolean;
  ignoreCase?: boolean;
}

/**
 * Options for escaping
 */
export type EscapeContext = 'html' | 'regex' | 'sql' | 'shell';
