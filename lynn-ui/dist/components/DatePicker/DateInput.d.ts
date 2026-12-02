import type { KeyboardEvent, Ref } from 'react';
import type { IsoDate } from '../Calendar/dateUtils.js';
export type DateProblem = 'format' | 'unavailable' | null;
export interface DateInputProps {
    value: IsoDate | null;
    /** Called with a valid, allowed day, or `null` when the text was cleared. */
    onCommit: (value: IsoDate | null) => void;
    /** Reports what is wrong with the typed text, or `null`. */
    onProblem?: (problem: DateProblem) => void;
    locale?: string;
    min?: IsoDate;
    max?: IsoDate;
    isDateDisabled?: (date: IsoDate) => boolean;
    id?: string;
    name?: string;
    placeholder?: string;
    disabled?: boolean;
    required?: boolean;
    invalid?: boolean;
    describedBy?: string;
    'aria-label'?: string;
    'aria-labelledby'?: string;
    inputRef?: Ref<HTMLInputElement>;
    onKeyDown?: (event: KeyboardEvent<HTMLInputElement>) => void;
    className?: string;
}
/**
 * Internal: a text input that shows a day in the locale's numeric order and
 * commits on blur or Enter. Not exported from the package.
 */
export declare function DateInput(props: DateInputProps): import("react").JSX.Element;
