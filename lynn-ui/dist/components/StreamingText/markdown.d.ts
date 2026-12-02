import type { ReactNode } from 'react';
export declare function renderInline(src: string, streaming: boolean, keyPrefix?: string): ReactNode[];
type Block = {
    kind: 'p';
    text: string;
} | {
    kind: 'h';
    level: number;
    text: string;
} | {
    kind: 'ul' | 'ol';
    items: string[];
} | {
    kind: 'quote';
    text: string;
} | {
    kind: 'code';
    lang: string;
    text: string;
    open: boolean;
};
export declare function parseBlocks(text: string): Block[];
export declare function renderBlocks(text: string, streaming: boolean, caret: ReactNode): ReactNode[];
export {};
