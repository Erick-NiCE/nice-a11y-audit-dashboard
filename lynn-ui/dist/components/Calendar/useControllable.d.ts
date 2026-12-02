/** Controlled-or-uncontrolled state. `value !== undefined` means controlled. */
export declare function useControllable<T>(value: T | undefined, defaultValue: T, onChange?: (next: T) => void): [T, (next: T) => void];
