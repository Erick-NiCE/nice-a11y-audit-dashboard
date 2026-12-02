import { useCallback, useRef, useState } from 'react';

/** Controlled-or-uncontrolled state. `value !== undefined` means controlled. */
export function useControllable<T>(
  value: T | undefined,
  defaultValue: T,
  onChange?: (next: T) => void,
): [T, (next: T) => void] {
  const [inner, setInner] = useState<T>(defaultValue);
  const controlled = value !== undefined;
  const current = controlled ? (value as T) : inner;
  const ref = useRef({ controlled, onChange });
  ref.current = { controlled, onChange };
  const set = useCallback((next: T) => {
    if (!ref.current.controlled) setInner(next);
    ref.current.onChange?.(next);
  }, []);
  return [current, set];
}
