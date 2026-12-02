import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const SAFE_URL = /^(https?:|mailto:|\/|#)/i;
function isWordChar(ch) {
    return ch !== undefined && /[A-Za-z0-9]/.test(ch);
}
export function renderInline(src, streaming, keyPrefix = 'i') {
    const out = [];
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
                out.push(_jsx("code", { children: src.slice(i + 1, end) }, key()));
                i = end + 1;
                continue;
            }
            if (end === -1 && streaming && i + 1 < src.length) {
                flush();
                out.push(_jsx("code", { children: src.slice(i + 1) }, key()));
                break;
            }
        }
        if (ch === '*' && src[i + 1] === '*' && src[i + 2] !== undefined && !/\s/.test(src[i + 2])) {
            const end = findCloser(src, i + 2, '**');
            if (end !== -1) {
                flush();
                out.push(_jsx("strong", { children: renderInline(src.slice(i + 2, end), streaming, key()) }, key()));
                i = end + 2;
                continue;
            }
            if (streaming) {
                flush();
                out.push(_jsx("strong", { children: renderInline(src.slice(i + 2), streaming, key()) }, key()));
                break;
            }
        }
        if ((ch === '*' || ch === '_') &&
            src[i + 1] !== ch &&
            src[i + 1] !== undefined &&
            !/\s/.test(src[i + 1]) &&
            !(ch === '_' && isWordChar(src[i - 1]))) {
            const end = findCloser(src, i + 1, ch);
            if (end !== -1) {
                flush();
                out.push(_jsx("em", { children: renderInline(src.slice(i + 1, end), streaming, key()) }, key()));
                i = end + 1;
                continue;
            }
            if (streaming) {
                flush();
                out.push(_jsx("em", { children: renderInline(src.slice(i + 1), streaming, key()) }, key()));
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
                    out.push(_jsx("a", { href: url, target: url.startsWith('http') ? '_blank' : undefined, rel: "noopener noreferrer", children: renderInline(src.slice(i + 1, close), streaming, key()) }, key()));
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
                out.push(_jsx("span", { children: renderInline(src.slice(i + 1, close), streaming, key()) }, key()));
                break;
            }
        }
        buf += ch;
        i += 1;
    }
    flush();
    return out;
}
function findCloser(src, from, marker) {
    let j = from;
    while (j < src.length) {
        const at = src.indexOf(marker, j);
        if (at === -1)
            return -1;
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
export function parseBlocks(text) {
    const lines = text.replace(/\r\n/g, '\n').split('\n');
    const blocks = [];
    let i = 0;
    while (i < lines.length) {
        const line = lines[i];
        if (!line.trim()) {
            i += 1;
            continue;
        }
        const fence = /^```(\w*)\s*$/.exec(line);
        if (fence) {
            const body = [];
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
            const items = [];
            while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
                items.push(lines[i].replace(/^\s*[-*+]\s+/, ''));
                i += 1;
            }
            blocks.push({ kind: 'ul', items });
            continue;
        }
        if (/^\s*\d+[.)]\s+/.test(line)) {
            const items = [];
            while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i])) {
                items.push(lines[i].replace(/^\s*\d+[.)]\s+/, ''));
                i += 1;
            }
            blocks.push({ kind: 'ol', items });
            continue;
        }
        if (/^>\s?/.test(line)) {
            const body = [];
            while (i < lines.length && /^>\s?/.test(lines[i])) {
                body.push(lines[i].replace(/^>\s?/, ''));
                i += 1;
            }
            blocks.push({ kind: 'quote', text: body.join('\n') });
            continue;
        }
        const para = [];
        while (i < lines.length &&
            lines[i].trim() &&
            !/^```/.test(lines[i]) &&
            !/^#{1,4}\s/.test(lines[i]) &&
            !/^\s*[-*+]\s+/.test(lines[i]) &&
            !/^\s*\d+[.)]\s+/.test(lines[i]) &&
            !/^>\s?/.test(lines[i])) {
            para.push(lines[i]);
            i += 1;
        }
        blocks.push({ kind: 'p', text: para.join('\n') });
    }
    return blocks;
}
function withBreaks(text, streaming, k) {
    return text.split('\n').flatMap((line, j) => [
        ...(j > 0 ? [_jsx("br", {}, `${k}-br${j}`)] : []),
        ...renderInline(line, streaming, `${k}-${j}`),
    ]);
}
export function renderBlocks(text, streaming, caret) {
    const blocks = parseBlocks(text);
    const last = blocks.length - 1;
    return blocks.map((b, idx) => {
        const k = `b${idx}`;
        const tail = streaming && idx === last ? caret : null;
        switch (b.kind) {
            case 'h': {
                const Tag = (`h${Math.min(b.level + 2, 6)}`);
                return (_jsxs(Tag, { children: [renderInline(b.text, streaming, k), tail] }, k));
            }
            case 'ul':
            case 'ol': {
                const Tag = b.kind;
                return (_jsx(Tag, { children: b.items.map((it, j) => (_jsxs("li", { children: [renderInline(it, streaming, `${k}-${j}`), j === b.items.length - 1 ? tail : null] }, j))) }, k));
            }
            case 'quote':
                return (_jsxs("blockquote", { children: [withBreaks(b.text, streaming, k), tail] }, k));
            case 'code':
                return (_jsxs("pre", { className: "lynn-ai-stream-pre", tabIndex: 0, children: [_jsx("code", { "data-lang": b.lang || undefined, children: b.text }), tail] }, k));
            default:
                return (_jsxs("p", { children: [withBreaks(b.text, streaming, k), tail] }, k));
        }
    });
}
