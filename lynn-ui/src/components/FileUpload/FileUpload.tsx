import { useId, useRef, useState } from 'react';
import type { CSSProperties, DragEvent } from 'react';
import { ProgressBar } from '../ProgressBar/ProgressBar.js';
import { IconCheck } from '../../icons/icons.js';
import {
  IconAlertCircle,
  IconFile,
  IconUpload,
  IconX,
  cx,
  useControllable,
  useField,
} from '../FormField/internal.js';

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

const formatSize = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(bytes < 10240 ? 1 : 0)} KB`;
  const mb = bytes / (1024 * 1024);
  return `${Number.isInteger(mb) ? mb : mb.toFixed(1)} MB`;
};

function matchesAccept(file: File, accept: string | undefined) {
  if (!accept) return true;
  const tokens = accept.split(',').map((t) => t.trim().toLowerCase()).filter(Boolean);
  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();
  return tokens.some((token) =>
    token.startsWith('.')
      ? name.endsWith(token)
      : token.endsWith('/*')
        ? type.startsWith(token.slice(0, -1))
        : type === token
  );
}

let counter = 0;
const nextId = () => `lynn-file-${Date.now().toString(36)}-${++counter}`;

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
export function FileUpload(props: FileUploadProps) {
  const {
    value,
    defaultValue = [],
    onChange,
    onFilesAccepted,
    onRetry,
    accept,
    multiple = true,
    maxSize,
    maxFiles,
    title = 'Drag files here or browse',
    hint,
    disabled,
    invalid,
    name,
    id,
    className,
    style,
  } = props;

  const field = useField();
  const generated = useId();
  const inputId = id ?? field?.id ?? generated;
  const hintId = `${inputId}-hint`;
  const isDisabled = disabled ?? field?.disabled ?? false;
  const isInvalid = invalid ?? field?.invalid ?? false;
  const [items, setItems] = useControllable<FileUploadItem[]>(value, defaultValue, onChange);
  const [dragging, setDragging] = useState(false);
  const [announce, setAnnounce] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const depth = useRef(0);

  const defaultHint = [
    accept ? accept.split(',').map((t) => t.trim().replace(/^\./, '').toUpperCase()).join(', ') : null,
    maxSize != null ? `up to ${formatSize(maxSize)}` : null,
  ]
    .filter(Boolean)
    .join(', ');
  const hintText = hint ?? (defaultHint || undefined);

  const addFiles = (list: FileList | File[]) => {
    if (isDisabled) return;
    const incoming = [...list];
    const room = multiple ? (maxFiles != null ? maxFiles - items.filter((i) => i.status !== 'error').length : Infinity) : 1;
    const accepted: FileUploadItem[] = [];
    const rejected: FileUploadItem[] = [];
    for (const file of incoming) {
      let reason: string | null = null;
      if (!matchesAccept(file, accept)) reason = 'File type not allowed';
      else if (maxSize != null && file.size > maxSize) reason = `Too large, max ${formatSize(maxSize)}`;
      else if (accepted.length >= room) reason = maxFiles != null ? `Limit is ${maxFiles} files` : 'Only one file';
      if (reason) rejected.push({ id: nextId(), name: file.name, size: file.size, status: 'error', error: reason });
      else accepted.push({ id: nextId(), name: file.name, size: file.size, file, status: 'idle' });
    }
    const base = multiple ? items : [];
    const next = [...base, ...accepted, ...rejected];
    setItems(next);
    if (accepted.length) onFilesAccepted?.(accepted.map((i) => i.file as File), accepted);
    setAnnounce(
      [
        accepted.length ? `${accepted.length} ${accepted.length === 1 ? 'file' : 'files'} added` : '',
        rejected.length ? `${rejected.length} ${rejected.length === 1 ? 'file' : 'files'} rejected: ${rejected[0].error}` : '',
      ]
        .filter(Boolean)
        .join('. ')
    );
  };

  const removeItem = (item: FileUploadItem) => {
    setItems(items.filter((i) => i.id !== item.id));
    setAnnounce(`${item.name} removed`);
    inputRef.current?.focus();
  };

  const onDrag = (event: DragEvent<HTMLLabelElement>, kind: 'enter' | 'over' | 'leave' | 'drop') => {
    if (isDisabled) return;
    event.preventDefault();
    if (kind === 'enter') {
      depth.current += 1;
      setDragging(true);
    } else if (kind === 'leave') {
      depth.current = Math.max(0, depth.current - 1);
      if (depth.current === 0) setDragging(false);
    } else if (kind === 'drop') {
      depth.current = 0;
      setDragging(false);
      addFiles(event.dataTransfer.files);
    }
  };

  return (
    <div className={cx('lynn-fileupload', className)} style={style}>
      <label
        htmlFor={inputId}
        className={cx(
          'lynn-fileupload-zone',
          dragging && 'lynn-fileupload-zone-drag',
          isInvalid && 'lynn-fileupload-zone-invalid',
          isDisabled && 'lynn-fileupload-zone-disabled'
        )}
        onDragEnter={(e) => onDrag(e, 'enter')}
        onDragOver={(e) => onDrag(e, 'over')}
        onDragLeave={(e) => onDrag(e, 'leave')}
        onDrop={(e) => onDrag(e, 'drop')}
      >
        <input
          ref={inputRef}
          id={inputId}
          name={name}
          type="file"
          className="lynn-visually-hidden lynn-fileupload-input"
          accept={accept}
          multiple={multiple}
          disabled={isDisabled}
          aria-describedby={[hintText ? hintId : null, field?.describedBy].filter(Boolean).join(' ') || undefined}
          aria-label={field ? undefined : title}
          onChange={(event) => {
            if (event.target.files) addFiles(event.target.files);
            event.target.value = '';
          }}
        />
        <span className="lynn-fileupload-icon" aria-hidden="true">
          <IconUpload size={22} />
        </span>
        <span className="lynn-fileupload-title">
          {dragging ? 'Drop to add' : title}
        </span>
        {hintText ? (
          <span className="lynn-fileupload-hint" id={hintId}>
            {hintText}
          </span>
        ) : null}
      </label>

      {items.length > 0 ? (
        <ul className="lynn-fileupload-list" aria-label="Files">
          {items.map((item) => (
            <li
              key={item.id}
              className={cx('lynn-fileupload-row', `lynn-fileupload-row-${item.status}`)}
            >
              <span className="lynn-fileupload-file-icon" aria-hidden="true">
                <IconFile size={18} />
              </span>
              <span className="lynn-fileupload-meta">
                <span className="lynn-fileupload-name">{item.name}</span>
                <span className="lynn-fileupload-sub">
                  {item.status === 'error' ? (
                    <span className="lynn-fileupload-error">
                      <IconAlertCircle size={13} />
                      {item.error ?? 'Upload failed'}
                    </span>
                  ) : item.status === 'done' ? (
                    <span className="lynn-fileupload-done">
                      <IconCheck size={13} />
                      Uploaded, {formatSize(item.size)}
                    </span>
                  ) : item.status === 'uploading' ? (
                    <span>
                      Uploading {Math.round(item.progress ?? 0)}%
                    </span>
                  ) : (
                    <span>{formatSize(item.size)}</span>
                  )}
                </span>
                {item.status === 'uploading' ? (
                  <ProgressBar
                    value={item.progress ?? 0}
                    ariaLabel={`Uploading ${item.name}`}
                    indeterminate={item.progress == null}
                  />
                ) : null}
              </span>
              {item.status === 'error' && item.file && onRetry ? (
                <button type="button" className="lynn-fileupload-retry" onClick={() => onRetry(item)}>
                  Retry
                </button>
              ) : null}
              <button
                type="button"
                className="lynn-fileupload-remove"
                aria-label={`Remove ${item.name}`}
                onClick={() => removeItem(item)}
              >
                <IconX size={14} />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      <span className="lynn-visually-hidden" role="status" aria-live="polite">
        {announce}
      </span>
    </div>
  );
}
