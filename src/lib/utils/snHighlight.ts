import type { CodeLang } from '../types/wiki';

const SN_KEYWORDS = new Set([
  'fn',
  'pub',
  'let',
  'mut',
  'own',
  'const',
  'struct',
  'enum',
  'trait',
  'impl',
  'match',
  'if',
  'else',
  'while',
  'loop',
  'for',
  'in',
  'break',
  'continue',
  'return',
  'use',
  'extern',
  'as',
  'from',
  'type',
  'dyn',
  'async',
  'await',
  'region',
  'defer',
  'provide',
  'scope',
  'timeout',
  'race',
  'freeze',
  'unsafe',
  'macro_rules',
  'requires',
  'ensures',
  'invariant',
  'prove',
  'decreases',
  'effects',
  'where',
  'self',
  'Self',
  'true',
  'false',
  'assert',
  'panic',
  'borrow',
  'move',
  'drop',
  'owned',
  'island',
  'effect',
  'eff',
  'perform',
  'handle',
  'with',
  'resume',
  'resume_clone',
  'abort',
  'const_table',
  'mem_freeze_ro'
]);

const SN_EFFECTS = new Set(['pure', 'io', 'mem', 'net', 'gc', 'ffi', 'fs_read', 'fs_write', 'fs', 'shell']);

const SN_TYPES = new Set([
  'i64',
  'i32',
  'i16',
  'i8',
  'u64',
  'u32',
  'u16',
  'u8',
  'f64',
  'f32',
  'bool',
  'str',
  'Str',
  'Tainted',
  'Secret',
  'Trusted',
  'Option',
  'Result',
  'Command',
  'Vec2',
  'Box'
]);

const SHELL_KEYWORDS = new Set([
  'snc',
  'irm',
  'iex',
  'curl',
  'sh',
  'scoop',
  'winget',
  'code',
  'cd',
  'Get-FileHash',
  'bun',
  'bunx'
]);

export function escapeHtml(raw: string): string {
  return raw
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function wrap(cls: string, raw: string): string {
  return `<span class="${cls}">${escapeHtml(raw)}</span>`;
}

function highlightSn(source: string): string {
  let out = '';
  let i = 0;
  const len = source.length;

  while (i < len) {
    const ch = source[i];
    const next = i + 1 < len ? source[i + 1] : '';

    // Line comment
    if (ch === '/' && next === '/') {
      const end = source.indexOf('\n', i);
      const slice = end === -1 ? source.slice(i) : source.slice(i, end);
      out += wrap('tok-cmt', slice);
      i += slice.length;
      continue;
    }

    // Block comment
    if (ch === '/' && next === '*') {
      const end = source.indexOf('*/', i + 2);
      const slice = end === -1 ? source.slice(i) : source.slice(i, end + 2);
      out += wrap('tok-cmt', slice);
      i += slice.length;
      continue;
    }

    // Attribute #[...] or @fbip / @acyclic
    if (ch === '#' && next === '[') {
      const end = source.indexOf(']', i + 2);
      const slice = end === -1 ? source.slice(i) : source.slice(i, end + 1);
      out += wrap('tok-attr', slice);
      i += slice.length;
      continue;
    }

    if (ch === '@' && /[A-Za-z_]/.test(next)) {
      let j = i + 1;
      while (j < len && /[A-Za-z0-9_]/.test(source[j])) j++;
      out += wrap('tok-attr', source.slice(i, j));
      i = j;
      continue;
    }

    // String literal
    if (ch === '"') {
      let j = i + 1;
      while (j < len && source[j] !== '"') {
        if (source[j] === '\\' && j + 1 < len) j += 2;
        else j++;
      }
      if (j < len) j++;
      out += wrap('tok-str', source.slice(i, j));
      i = j;
      continue;
    }

    // Char literal ('c' or '\n') without swallowing lifetimes like 'a
    if (ch === "'") {
      if (i + 2 < len && source[i + 1] !== '\\' && source[i + 2] === "'") {
        out += wrap('tok-str', source.slice(i, i + 3));
        i += 3;
        continue;
      }
      if (i + 3 < len && source[i + 1] === '\\' && source[i + 3] === "'") {
        out += wrap('tok-str', source.slice(i, i + 4));
        i += 4;
        continue;
      }
    }

    // Number literal (keep 0..10 range operator distinct from floats)
    if (/[0-9]/.test(ch)) {
      let j = i + 1;
      if (ch === '0' && (next === 'x' || next === 'X')) {
        j = i + 2;
        while (j < len && /[0-9a-fA-F_]/.test(source[j])) j++;
      } else {
        while (j < len && /[0-9_]/.test(source[j])) j++;
        if (j + 1 < len && source[j] === '.' && /[0-9]/.test(source[j + 1])) {
          j++;
          while (j < len && /[0-9_]/.test(source[j])) j++;
        }
      }
      out += wrap('tok-num', source.slice(i, j));
      i = j;
      continue;
    }

    // Identifier / keyword / type / function
    if (/[A-Za-z_]/.test(ch)) {
      let j = i + 1;
      while (j < len && /[A-Za-z0-9_]/.test(source[j])) j++;
      const word = source.slice(i, j);
      if (SN_KEYWORDS.has(word)) {
        out += wrap('tok-kw', word);
      } else if (SN_EFFECTS.has(word)) {
        out += wrap('tok-eff', word);
      } else if (SN_TYPES.has(word) || /^[A-Z][A-Za-z0-9_]*$/.test(word)) {
        out += wrap('tok-type', word);
      } else if (j < len && source[j] === '(') {
        out += wrap('tok-fn', word);
      } else {
        out += escapeHtml(word);
      }
      i = j;
      continue;
    }

    out += escapeHtml(ch);
    i++;
  }

  return out;
}

function highlightShell(source: string): string {
  return source
    .split('\n')
    .map((line) => {
      const trimmed = line.trimStart();
      if (trimmed.startsWith('#')) {
        return wrap('tok-cmt', line);
      }

      let out = '';
      let i = 0;
      const len = line.length;
      while (i < len) {
        const ch = line[i];
        if (ch === '"' || ch === "'") {
          const q = ch;
          let j = i + 1;
          while (j < len && line[j] !== q) {
            if (line[j] === '\\' && j + 1 < len) j += 2;
            else j++;
          }
          if (j < len) j++;
          out += wrap('tok-str', line.slice(i, j));
          i = j;
          continue;
        }
        if (ch === '-' && i + 1 < len && /[A-Za-z-]/.test(line[i + 1])) {
          let j = i + 1;
          while (j < len && /[A-Za-z0-9_-]/.test(line[j])) j++;
          out += wrap('tok-eff', line.slice(i, j));
          i = j;
          continue;
        }
        if (/[A-Za-z_]/.test(ch)) {
          let j = i + 1;
          while (j < len && /[A-Za-z0-9_-]/.test(line[j])) j++;
          const word = line.slice(i, j);
          if (SHELL_KEYWORDS.has(word)) {
            out += wrap('tok-kw', word);
          } else if (word.startsWith('http')) {
            out += wrap('tok-str', word);
          } else {
            out += escapeHtml(word);
          }
          i = j;
          continue;
        }
        out += escapeHtml(ch);
        i++;
      }
      return out;
    })
    .join('\n');
}

export function highlightCode(code: string, lang: CodeLang): string {
  if (lang === 'sn') return highlightSn(code);
  if (lang === 'powershell' || lang === 'bash') return highlightShell(code);
  return escapeHtml(code);
}

/**
 * Highlights source code and enforces a strict token-span allowlist so only
 * `<span class="tok-*">` / `</span>` tags can reach `{@html ...}` sinks.
 */
export function sanitizeHighlightedCode(code: string, lang: CodeLang): string {
  const html = highlightCode(code, lang);
  return html.replace(/<(?!span class="tok-[a-z0-9-]+">|\/span>)/gi, '&lt;');
}

/**
 * Safely renders inline backtick code spans in prose without allowing arbitrary HTML.
 */
export function renderInlineProse(text: string): string {
  const parts = text.split('`');
  let html = '';
  for (let i = 0; i < parts.length; i++) {
    if (i % 2 === 1) {
      html += `<code class="prose-inline-code">${escapeHtml(parts[i])}</code>`;
    } else {
      html += escapeHtml(parts[i]);
    }
  }
  return html;
}
