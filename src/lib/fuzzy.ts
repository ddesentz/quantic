type HighlightTag = { pre: string; post: string };
type Range = [start: number, end: number];
type FieldSelector = string | RegExp;

interface FuzzyStrictness {
  /** Split the query into tokens (by whitespace) and require each token to match in order. */
  tokenize: boolean; // default: true
  /** Minimum contiguous run length required somewhere in the match (applies when query >= 4). */
  minRun: number; // default: 2
  /** Reject if total character gaps exceed this ratio of the (de-spaced) query length. */
  maxGapRatio: number; // default: 2
  /** Reject if the overall span (lastIdx-firstIdx+1) exceeds this ratio of query length. */
  maxSpanRatio: number; // default: 5
  /** If true, require at least one match char to start at a word boundary. */
  requireWordStart: boolean; // default: false
  /** Reject if computed score falls below this threshold. */
  minScore: number; // default: 0.30
}

interface FuzzyOptions<T> {
  keys?: string[];
  ignoreKeys?: (string | RegExp)[];
  limit?: number;
  caseSensitive?: boolean;
  stripDiacritics?: boolean;
  tag?: HighlightTag;
  getText?: (item: T, key: string, value: unknown) => string | null | undefined;

  /** New: tune fuzzy matching strictness */
  fuzzy?: Partial<FuzzyStrictness>;
}

interface FuzzyOptions<T> {
  /** Keys/paths to search (e.g., ["name", "meta.title", "tags"]). If omitted, search all string-like fields. */
  keys?: string[];
  /** Fields to ignore (exact path, simple glob, or RegExp). Applied after `keys` include filter. */
  ignoreKeys?: FieldSelector[];
  limit?: number;
  caseSensitive?: boolean;
  stripDiacritics?: boolean;
  tag?: HighlightTag;
  getText?: (item: T, key: string, value: unknown) => string | null | undefined;
}

interface FieldHighlight {
  text: string;
  highlighted: string;
  ranges: Range[];
}

export interface MatchResult<T> {
  item: T;
  score: number;
  matchedFields: string[];
  highlightedByField: Record<string, FieldHighlight>;
}

export function fuzzySearch<T>(
  items: T[],
  query: string,
  options: FuzzyOptions<T> = {}
): MatchResult<T>[] {
  const {
    keys,
    ignoreKeys,
    limit,
    caseSensitive = false,
    stripDiacritics = true,
    tag = { pre: "<mark>", post: "</mark>" },
    getText,
  } = options;

  const isIgnored = makeIgnoreMatcher(ignoreKeys);

  // Empty query → return everything (unfiltered), excluding ignored fields, no highlights
  if (!query || !query.trim()) {
    const results: MatchResult<T>[] = items.map((item) => {
      const rawFields = keys?.length
        ? extractByKeys(item, keys, getText)
        : extractAllStrings(item, getText);
      const fields = rawFields.filter(([field]) => !isIgnored(field));

      const highlightedByField: Record<string, FieldHighlight> = {};
      for (const [field, text] of fields) {
        highlightedByField[field] = { text, highlighted: text, ranges: [] };
      }

      return {
        item,
        score: 0,
        matchedFields: [],
        highlightedByField,
      };
    });
    return typeof limit === "number" ? results.slice(0, limit) : results;
  }

  const q = normalize(query, { caseSensitive, stripDiacritics });
  const out: MatchResult<T>[] = [];

  for (const item of items) {
    const rawFields = keys?.length
      ? extractByKeys(item, keys, getText)
      : extractAllStrings(item, getText);
    const fields = rawFields.filter(([field]) => !isIgnored(field));

    let maxScore = 0;
    const matchedFields: string[] = [];
    const highlightedByField: Record<string, FieldHighlight> = {};

    for (const [field, text] of fields) {
      const normText = normalize(text, { caseSensitive, stripDiacritics });
      const match = fuzzyMatch(normText, q, options.fuzzy);

      if (match) {
        const ranges = compressIndices(match.indices);
        const highlighted = applyHighlight(text, match.indices, tag);
        highlightedByField[field] = { text, highlighted, ranges };
        matchedFields.push(field);
        if (match.score > maxScore) maxScore = match.score;
      } else {
        highlightedByField[field] = { text, highlighted: text, ranges: [] };
      }
    }

    if (matchedFields.length > 0) {
      out.push({ item, score: maxScore, matchedFields, highlightedByField });
    }
  }

  out.sort((a, b) => b.score - a.score);
  return typeof limit === "number" ? out.slice(0, limit) : out;
}

/* ---------------------------- Helpers ---------------------------- */

function makeIgnoreMatcher(patterns?: FieldSelector[]) {
  if (!patterns?.length) return (_field: string) => false;

  const regs = patterns.map((p) => (p instanceof RegExp ? p : globToRegExp(p)));

  return (field: string) => regs.some((rx) => rx.test(field));
}

/** Supports:
 *  - exact "a.b.c"
 *  - "*" => single segment (no dot)
 *  - "**" => any depth (can include dots)
 */
function globToRegExp(glob: string): RegExp {
  // Escape regex specials
  let s = glob.replace(/[.+^${}()|[\]\\]/g, "\\$&");
  // Temporary token for "**"
  s = s.replace(/\*\*/g, "__GLOB_DEEP__");
  // "*" -> single segment (no dot)
  s = s.replace(/\*/g, "[^.]*");
  // "**" -> any depth
  s = s.replace(/__GLOB_DEEP__/g, ".*");
  return new RegExp(`^${s}$`);
}

function extractByKeys<T>(
  item: T,
  keys: string[],
  getText?: (item: T, key: string, value: unknown) => string | null | undefined
): Array<[field: string, text: string]> {
  const out: Array<[string, string]> = [];
  for (const key of keys) {
    const val = getByPath(item as any, key);
    const txt = getText ? getText(item, key, val) : defaultToString(val);
    if (typeof txt === "string" && txt.length) out.push([key, txt]);
  }
  return out;
}

function extractAllStrings<T>(
  item: T,
  getText?: (item: T, key: string, value: unknown) => string | null | undefined,
  maxDepth = 3
): Array<[field: string, text: string]> {
  const out: Array<[string, string]> = [];
  const seen = new WeakSet<object>();

  function walk(val: any, path: string[], depth: number) {
    if (depth > maxDepth) return;
    if (val && typeof val === "object") {
      if (seen.has(val)) return;
      seen.add(val);

      if (Array.isArray(val)) {
        val.forEach((v, i) => walk(v, [...path, String(i)], depth + 1));
      } else {
        for (const k of Object.keys(val)) {
          walk(val[k], [...path, k], depth + 1);
        }
      }
    } else {
      const key = path.join(".");
      const txt = getText ? getText(item, key, val) : defaultToString(val);
      if (typeof txt === "string" && txt.length) out.push([key, txt]);
    }
  }

  walk(item as any, [], 0);
  return out;
}

function defaultToString(v: unknown): string | null {
  if (v == null) return null;
  if (typeof v === "string") return v;
  if (typeof v === "number" || typeof v === "boolean") return String(v);
  return null;
}

function getByPath(obj: any, path: string): unknown {
  return path
    .split(".")
    .reduce((acc, key) => (acc == null ? undefined : acc[key]), obj);
}

function normalize(
  s: string,
  opts: { caseSensitive: boolean; stripDiacritics: boolean }
): string {
  let out = s;
  if (!opts.caseSensitive) out = out.toLowerCase();
  if (opts.stripDiacritics) {
    out = out.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }
  return out;
}

function fuzzyMatch(
  text: string,
  query: string,
  strict?: Partial<FuzzyStrictness>
): { indices: number[]; score: number } | null {
  const cfg: FuzzyStrictness = {
    tokenize: true,
    minRun: 2,
    maxGapRatio: 2,
    maxSpanRatio: 5,
    requireWordStart: false,
    minScore: 0.3,
    ...(strict ?? {}),
  };

  const tokens = (cfg.tokenize ? query.trim().split(/\s+/) : [query]).filter(
    Boolean
  );
  if (!tokens.length) return null;

  let from = 0;
  let indices: number[] = [];

  for (const tk of tokens) {
    const part = subseq(text, tk, from);
    if (!part) return null;
    indices = indices.concat(part.indices);
    from = part.nextStart;
  }

  // Stats
  const qLen = query.replace(/\s+/g, "").length || 1;
  const first = indices[0];
  const last = indices[indices.length - 1];
  const span = last - first + 1;

  let gaps = 0,
    longestRun = 1,
    run = 1;
  for (let i = 1; i < indices.length; i++) {
    const d = indices[i] - indices[i - 1] - 1;
    if (d === 0) {
      run++;
      longestRun = Math.max(longestRun, run);
    } else {
      run = 1;
      gaps += Math.max(0, d);
    }
  }

  // Word-start heuristic (on normalized text)
  let hasWordStart = false;
  for (const idx of indices) {
    const prev = text[idx - 1];
    if (idx === 0 || !isWordChar(prev)) {
      hasWordStart = true;
      break;
    }
  }

  // Hard constraints (make it stricter)
  if (qLen >= 4 && longestRun < cfg.minRun) return null;
  if (gaps > cfg.maxGapRatio * qLen) return null;
  if (span > cfg.maxSpanRatio * qLen) return null;
  if (cfg.requireWordStart && !hasWordStart) return null;

  // Scoring favors tight packing, early start, and contiguity.
  const contiguity = 1 / (1 + gaps / qLen);
  const early = 1 / (1 + first);
  const compact = Math.min(1, qLen / Math.max(qLen, span)); // closer to 1 when tightly packed
  let score = 0.55 * contiguity + 0.25 * early + 0.2 * compact;
  if (hasWordStart) score += 0.05;
  score = Math.min(score, 1);

  if (score < cfg.minScore) return null;
  return { indices, score };
}

function subseq(
  text: string,
  token: string,
  from: number
): { indices: number[]; nextStart: number } | null {
  let tIdx = from;
  const out: number[] = [];
  for (let i = 0; i < token.length; i++) {
    const pos = text.indexOf(token[i], tIdx);
    if (pos === -1) return null;
    out.push(pos);
    tIdx = pos + 1;
  }
  return { indices: out, nextStart: tIdx };
}

function isWordChar(ch: string | undefined) {
  return !!ch && /[A-Za-z0-9_]/.test(ch);
}

function compressIndices(indices: number[]): Range[] {
  if (!indices.length) return [];
  const ranges: Range[] = [];
  let start = indices[0];
  let prev = indices[0];
  for (let i = 1; i < indices.length; i++) {
    const cur = indices[i];
    if (cur === prev + 1) {
      prev = cur;
      continue;
    }
    ranges.push([start, prev]);
    start = prev = cur;
  }
  ranges.push([start, prev]);
  return ranges;
}

function applyHighlight(
  original: string,
  indices: number[],
  tag: HighlightTag
): string {
  const ranges = compressIndices(indices);
  if (!ranges.length) return original;
  let out = "",
    cursor = 0;
  for (const [start, end] of ranges) {
    out += original.slice(cursor, start);
    out += tag.pre + original.slice(start, end + 1) + tag.post;
    cursor = end + 1;
  }
  out += original.slice(cursor);
  return out;
}
