/**
 * Internal helpers shared by the inputs group. Not exported from the package.
 */
import { createContext, useCallback, useContext, useRef, useState } from 'react';
import type { SVGProps } from 'react';

/* ---------- field context: FormField hands its wiring to the control inside ---------- */

export interface FieldContextValue {
  /** id for the control (what the label's `htmlFor` points at). */
  id: string;
  /** id of the label element, for groups that use `aria-labelledby`. */
  labelId: string;
  /** space-separated ids of the help and error text that are rendered. */
  describedBy: string | undefined;
  invalid: boolean;
  required: boolean;
  disabled: boolean;
}

export const FieldContext = createContext<FieldContextValue | null>(null);

/** The surrounding FormField's wiring, or `null` when the control stands alone. */
export function useField(): FieldContextValue | null {
  return useContext(FieldContext);
}

/* ---------- controlled / uncontrolled state ---------- */

export function useControllable<T>(
  value: T | undefined,
  defaultValue: T,
  onChange?: (next: T) => void
): [T, (next: T) => void] {
  const [inner, setInner] = useState<T>(defaultValue);
  const controlled = value !== undefined;
  const current = controlled ? (value as T) : inner;
  const latest = useRef({ controlled, onChange });
  latest.current = { controlled, onChange };
  const set = useCallback((next: T) => {
    if (!latest.current.controlled) setInner(next);
    latest.current.onChange?.(next);
  }, []);
  return [current, set];
}

export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

export function mergeRefs<T>(...refs: Array<React.Ref<T> | undefined>) {
  return (node: T | null) => {
    for (const ref of refs) {
      if (typeof ref === 'function') ref(node);
      else if (ref) (ref as React.MutableRefObject<T | null>).current = node;
    }
  };
}

/* ---------- Tabler icons the existing set does not carry (outline, 24px) ---------- */

type P = { size?: number; className?: string };
function t(size = 16, className?: string): SVGProps<SVGSVGElement> {
  return {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className,
    'aria-hidden': true,
  };
}

/** Tabler `x`. */
export const IconX = ({ size, className }: P) => (
  <svg {...t(size, className)}>
    <path d="M18 6l-12 12" />
    <path d="M6 6l12 12" />
  </svg>
);
/** Tabler `minus`. */
export const IconMinus = ({ size, className }: P) => (
  <svg {...t(size, className)}>
    <path d="M5 12l14 0" />
  </svg>
);
/** Tabler `plus`. */
export const IconPlus = ({ size, className }: P) => (
  <svg {...t(size, className)}>
    <path d="M12 5l0 14" />
    <path d="M5 12l14 0" />
  </svg>
);
/** Tabler `upload`. */
export const IconUpload = ({ size, className }: P) => (
  <svg {...t(size, className)}>
    <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2" />
    <path d="M7 9l5 -5l5 5" />
    <path d="M12 4l0 12" />
  </svg>
);
/** Tabler `file`. */
export const IconFile = ({ size, className }: P) => (
  <svg {...t(size, className)}>
    <path d="M14 3v4a1 1 0 0 0 1 1h4" />
    <path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z" />
  </svg>
);
/** Tabler `alert-circle`. */
export const IconAlertCircle = ({ size, className }: P) => (
  <svg {...t(size, className)}>
    <path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" />
    <path d="M12 8v4" />
    <path d="M12 16h.01" />
  </svg>
);
