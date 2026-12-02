import type { CSSProperties } from 'react';
export type FileUploadStatus = 'idle' | 'uploading' | 'done' | 'error';
export interface FileUploadItem {
    id: string;
    name: string;
    /** Bytes. */
    size: number;
    /** The browser File. Absent on a rejected entry or a file restored from a server. */
    file?: File;
    /** 0 to 100, shown while `status` is `uploading`. */
    progress?: number;
    status: FileUploadStatus;
    /** Message shown when `status` is `error`. */
    error?: string;
}
export interface FileUploadProps {
    /** Controlled list. You update `progress` and `status` as your uploads run. */
    value?: FileUploadItem[];
    defaultValue?: FileUploadItem[];
    /** Called with the next list after files are added, rejected or removed. */
    onChange?: (items: FileUploadItem[]) => void;
    /** Called with only the files that passed validation, so you can start uploading. */
    onFilesAccepted?: (files: File[], items: FileUploadItem[]) => void;
    /** Called when Retry is pressed on a failed item that still has its `file`. */
    onRetry?: (item: FileUploadItem) => void;
    /** Same format as the native `accept`: ".csv,.xlsx", "image/*". */
    accept?: string;
    multiple?: boolean;
    /** Largest file in bytes. */
    maxSize?: number;
    /** Most files in the list. */
    maxFiles?: number;
    /** The line in the drop target. */
    title?: string;
    /** Muted line under it. Defaults to a summary of `accept` and `maxSize`. */
    hint?: string;
    disabled?: boolean;
    invalid?: boolean;
    name?: string;
    id?: string;
    className?: string;
    style?: CSSProperties;
}
/**
 * A drag and drop file picker with a validated, removable file list.
 *
 * The drop target is a `<label>` for a visually hidden native
 * `<input type="file">`, so click, Enter and Space open the browser's picker and
 * the input is the focus stop (the ring draws on the target). Files are checked
 * for `accept`, `maxSize` and `maxFiles` before they enter the list; rejects show
 * up as error rows with the reason, so nothing disappears silently. Each row
 * shows progress while `uploading`, a check when `done`, the message on `error`,
 * a Retry when you pass `onRetry`, and a named Remove button. A polite live region
 * announces adds, rejections and removals.
 *
 * It does not upload anything. Usage: pass `onFilesAccepted`, start your
 * requests, and feed `value` back with `status` and `progress` updated.
 *
 * Don't: don't rely on `accept` alone for security, it filters the picker and our
 * check, not what the server receives; validate there too. And don't drop
 * `title` or `hint` for brevity, the limits are the part people need.
 */
export declare function FileUpload(props: FileUploadProps): import("react").JSX.Element;
