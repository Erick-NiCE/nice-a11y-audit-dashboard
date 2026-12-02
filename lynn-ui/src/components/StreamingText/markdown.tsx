/*
 * A small, safe markdown renderer for StreamingText. Internal to the ai group.
 *
 * Never injects HTML: everything becomes React elements. Supports headings,
 * paragraphs, bullet and numbered lists, blockquotes, fenced code, and inline
 * bold, italic, code and http(s)/mailto links.
 *
 * Streaming rule: a marker with no closer yet (a half-typed `**bold`) is
 * rendered as if it were closed while `streaming` is true, so the reader never
 * sees a raw asterisk flicker in and out. Once streaming ends, a marker that
 * truly has no partner is shown literally.
 */
import type { ReactNode } from 'react';

const SAFE_URL = /^(https?:|mailto:|\/|#)/i;

function isWordChar(ch: string | undefined): boolean {
  return ch !== undefined && /[A-Za-z0-9]/.test(ch);
}

export function renderInline(src: string, streaming: boolean, keyPrefix = 'i'): ReactNode[] {
  const out: ReactNode[] = [];
  let buf = '';
  let n = 0;
  const key = () => `${keyPrefix}-${n++}`;
  const flush = () => {
    if (buf) {
      out.push(buf);
      buf = '';
    }
  };

  let i = 0;
  while (i < src.length) {
    const ch = src[i];

    if (ch === '\\' && i + 1 < src.length && /[\\`*_[\]()#-]/.test(src[i + 1])) {
      buf += src[i + 1];
      i += 2;
      continue;
    }

    if (ch === '`') {
      const end = src.indexOf('`', i + 1);
      if (end > i + 1) {
        flush();
        out.push(<code key={key()}>{src.slice(i + 1, end)}</code>);
        i = end + 1;
        continue;
      }
      if (end === -1 && streaming && i + 1 < src.length) {
        flush();
        out.push(<code key={key()}>{src.slice(i + 1)}</code>);
        break;
      }
    }

    if (ch === '*' && src[i + 1] === '*' && src[i + 2] !== undefined && !/\s/.test(src[i + 2])) {
      const end = findCloser(src, i + 2, '**');
      if (end !== -1) {
        flush();
        out.push(<strong key={key()}>{renderInline(src.slice(i + 2, end), streaming, key())}</strong>);
        i = end + 2;
        continue;
      }
      if (streaming) {
        flush();
        out.push(<strong key={key()}>{renderInline(src.slice(i + 2), streaming, key())}</strong>);
        break;
      }
    }

    if (
      (ch === '*' || ch === '_') &&
      src[i + 1] !== ch &&
      src[i + 1] !== undefined &&
      !/\s/.test(src[i + 1]) &&
      !(ch === '_' && isWordChar(src[i - 1]))
    ) {
      const end = findCloser(src, i + 1, ch);
      if (end !== -1) {
        flush();
        out.push(<em key={key()}>{renderInline(src.slice(i + 1, end), streaming, key())}</em>);
        i = end + 1;
        continue;
      }
      if (streaming) {
        flush();
        out.push(<em key={key()}>{renderInline(src.slice(i + 1), streaming, key())}</em>);
        break;
      }
    }

    if (ch === '[') {
      const close = src.indexOf('](', i + 1);
      const paren = close === -1 ? -1 : src.indexOf(')', close + 2);
      if (close > i + 1 && paren !== -1) {
        const url = src.slice(close + 2, paren).trim();
        if (SAFE_URL.test(url)) {
          flush();
          out.push(
            <a key={key()} href={url} target={url.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
              {renderInline(src.slice(i + 1, close), streaming, key())}
            </a>
          );
          i = paren + 1;
          continue;
        }
      }
      // A link still arriving: show its text, not its half-typed url.
      if (streaming && close === -1 && src.indexOf(']', i + 1) === -1 && !src.slice(i + 1).includes('\n')) {
        buf += src.slice(i + 1);
        break;
      }
      if (streaming && close !== -1 && paren === -1) {
        flush();
        out.push(<span key={key()}>{renderInline(src.slice(i + 1, close), streaming, key())}</span>);
        break;
      }
    }

    buf += ch;
    i += 1;
  }
  flush();
  return out;
}

function findCloser(src: string, from: number, marker: string): number {
  let j = from;
  while (j < src.length) {
    const at = src.indexOf(marker, j);
    if (at === -1) return -1;
    const before = src[at - 1];
    const after = src[at + marker.length];
    const spaceBefore = before === undefined || /\s/.test(before);
    if (at > from && !spaceBefore) {
      if (marker.length === 1) {
        // `*` must not be half of `**`; `_` must end on a word boundary.
        if (src[at + 1] === marker && marker === '*') {
          j = at + 2;
          continue;
        }
        if (marker === '_' && isWordChar(after)) {
          j = at + 1;
          continue;
        }
      }
      return at;
    }
    j = at + marker.length;
  }
  return -1;
}

type Block =
  | { kind: 'p'; text: string }
  | { kind: 'h'; level: number; text: string }
  | { kind: 'ul' | 'ol'; items: string[] }
  | { kind: 'quote'; text: string }
  | { kind: 'code'; lang: string; text: string; open: boolean };

export function parseBlocks(text: string): Block[] {
  const lines = text.replace(/\r\n/g, '\n').split('\n');
  const blocks: Block[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i += 1;
      continue;
    }

    const fence = /^```(\w*)\s*$/.exec(line);
    if (fence) {
      const body: string[] = [];
      i += 1;
      let closed = false;
      while (i < lines.length) {
        if (/^```\s*$/.test(lines[i])) {
          closed = true;
          i += 1;
          break;
        }
        body.push(lines[i]);
        i += 1;
      }
      blocks.push({ kind: 'code', lang: fence[1], text: body.join('\n'), open: !closed });
      continue;
    }

    const heading = /^(#{1,4})\s+(.*)$/.exec(line);
    if (heading) {
      blocks.push({ kind: 'h', level: heading[1].length, text: heading[2] });
      i += 1;
      continue;
    }

    if (/^\s*[-*+]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*[-*+]\s+/, ''));
        i += 1;
      }
      blocks.push({ kind: 'ul', items });
      continue;
    }

    if (/^\s*\d+[.)]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*\d+[.)]\s+/, ''));
        i += 1;
      }
      blocks.push({ kind: 'ol', items });
      continue;
    }

    if (/^>\s?/.test(line)) {
      const body: string[] = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) {
        body.push(lines[i].replace(/^>\s?/, ''));
        i += 1;
      }
      blocks.push({ kind: 'quote', text: body.join('\n') });
      continue;
    }

    const para: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^```/.test(lines[i]) &&
      !/^#{1,4}\s/.test(lines[i]) &&
      !/^\s*[-*+]\s+/.test(lines[i]) &&
      !/^\s*\d+[.)]\s+/.test(lines[i]) &&
      !/^>\s?/.test(lines[i])
    ) {
      para.push(lines[i]);
      i += 1;
    }
    blocks.push({ kind: 'p', text: para.join('\n') });
  }
  return blocks;
}

function withBreaks(text: string, streaming: boolean, k: string): ReactNode[] {
  return text.split('\n').flatMap((line, j) => [
    ...(j > 0 ? [<br key={`${k}-br${j}`} />] : []),
    ...renderInline(line, streaming, `${k}-${j}`),
  ]);
}

export function renderBlocks(text: string, streaming: boolean, caret: ReactNode): ReactNode[] {
  const blocks = parseBlocks(text);
  const last = blocks.length - 1;
  return blocks.map((b, idx) => {
    const k = `b${idx}`;
    const tail = streaming && idx === last ? caret : null;
    switch (b.kind) {
      case 'h': {
        const Tag = (`h${Math.min(b.level + 2, 6)}`) as 'h3' | 'h4' | 'h5' | 'h6';
        return (
          <Tag key={k}>
            {renderInline(b.text, streaming, k)}
            {tail}
          </Tag>
        );
      }
      case 'ul':
      case 'ol': {
        const Tag = b.kind;
        return (
          <Tag key={k}>
            {b.items.map((it, j) => (
              <li key={j}>
                {renderInline(it, streaming, `${k}-${j}`)}
                {j === b.items.length - 1 ? tail : null}
              </li>
            ))}
          </Tag>
        );
      }
      case 'quote':
        return (
          <blockquote key={k}>
            {withBreaks(b.text, streaming, k)}
            {tail}
          </blockquote>
        );
      case 'code':
        return (
          <pre key={k} className="lynn-ai-stream-pre" tabIndex={0}>
            <code data-lang={b.lang || undefined}>{b.text}</code>
            {tail}
          </pre>
        );
      default:
        return (
          <p key={k}>
            {withBreaks(b.text, streaming, k)}
            {tail}
          </p>
        );
    }
  });
}
