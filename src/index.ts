/**
 * strfi - High-performance string utilities
 * @author Sepehr Mohseni <https://github.com/sepehr-mohseni>
 * @license MIT
 */

// Types
export type {
  LocaleOptions,
  TruncateOptions,
  WrapOptions,
  PadOptions,
  SlugOptions,
  TemplateOptions,
  CompareOptions,
  ReplaceOptions,
  EscapeContext
} from './types';

// Case transformations
export {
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
} from './case';

// Whitespace and padding
export {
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
} from './whitespace';

// String manipulation
export {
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
} from './manipulation';

// Validation
export {
  isBlank,
  isNotBlank,
  isEmpty,
  isNotEmpty,
  isAlpha,
  isAlphanumeric,
  isNumeric,
  isInteger,
  isDecimal,
  isAscii,
  isPrintableAscii,
  isHexadecimal,
  isUUID,
  isEmail,
  isURL,
  isJSON,
  isIPv4,
  isIPv6,
  isCreditCard,
  isSlug,
  startsWith,
  endsWith,
  contains,
  containsAll,
  containsAny,
  matches,
  compare,
  equals,
  equalsIgnoreCase,
  isPalindrome,
  isWhitespace,
  hasUpperCase,
  hasLowerCase,
  hasDigits,
  hasSpecialChars
} from './validation';

// Escape and encoding
export {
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
} from './escape';

// Search and analysis
export {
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
} from './search';

// Unicode and i18n
export {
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
} from './unicode';

// Formatting and templates
export {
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
} from './format';
