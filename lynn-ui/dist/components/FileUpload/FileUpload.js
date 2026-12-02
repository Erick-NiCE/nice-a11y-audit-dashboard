import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId, useRef, useState } from 'react';
import { ProgressBar } from '../ProgressBar/ProgressBar.js';
import { IconCheck } from '../../icons/icons.js';
import { IconAlertCircle, IconFile, IconUpload, IconX, cx, useControllable, useField, } from '../FormField/internal.js';
const formatSize = (bytes) => {
    if (bytes < 1024)
        return `${bytes} B`;
    if (bytes < 1024 * 1024)
        return `${(bytes / 1024).toFixed(bytes < 10240 ? 1 : 0)} KB`;
    const mb = bytes / (1024 * 1024);
    return `${Number.isInteger(mb) ? mb : mb.toFixed(1)} MB`;
};
function matchesAccept(file, accept) {
    if (!accept)
        return true;
    const tokens = accept.split(',').map((t) => t.trim().toLowerCase()).filter(Boolean);
    const name = file.name.toLowerCase();
    const type = file.type.toLowerCase();
    return tokens.some((token) => token.startsWith('.')
        ? name.endsWith(token)
        : token.endsWith('/*')
            ? type.startsWith(token.slice(0, -1))
            : type === token);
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
export function FileUpload(props) {
    const { value, defaultValue = [], onChange, onFilesAccepted, onRetry, accept, multiple = true, maxSize, maxFiles, title = 'Drag files here or browse', hint, disabled, invalid, name, id, className, style, } = props;
    const field = useField();
    const generated = useId();
    const inputId = id ?? field?.id ?? generated;
    const hintId = `${inputId}-hint`;
    const isDisabled = disabled ?? field?.disabled ?? false;
    const isInvalid = invalid ?? field?.invalid ?? false;
    const [items, setItems] = useControllable(value, defaultValue, onChange);
    const [dragging, setDragging] = useState(false);
    const [announce, setAnnounce] = useState('');
    const inputRef = useRef(null);
    const depth = useRef(0);
    const defaultHint = [
        accept ? accept.split(',').map((t) => t.trim().replace(/^\./, '').toUpperCase()).join(', ') : null,
        maxSize != null ? `up to ${formatSize(maxSize)}` : null,
    ]
        .filter(Boolean)
        .join(', ');
    const hintText = hint ?? (defaultHint || undefined);
    const addFiles = (list) => {
        if (isDisabled)
            return;
        const incoming = [...list];
        const room = multiple ? (maxFiles != null ? maxFiles - items.filter((i) => i.status !== 'error').length : Infinity) : 1;
        const accepted = [];
        const rejected = [];
        for (const file of incoming) {
            let reason = null;
            if (!matchesAccept(file, accept))
                reason = 'File type not allowed';
            else if (maxSize != null && file.size > maxSize)
                reason = `Too large, max ${formatSize(maxSize)}`;
            else if (accepted.length >= room)
                reason = maxFiles != null ? `Limit is ${maxFiles} files` : 'Only one file';
            if (reason)
                rejected.push({ id: nextId(), name: file.name, size: file.size, status: 'error', error: reason });
            else
                accepted.push({ id: nextId(), name: file.name, size: file.size, file, status: 'idle' });
        }
        const base = multiple ? items : [];
        const next = [...base, ...accepted, ...rejected];
        setItems(next);
        if (accepted.length)
            onFilesAccepted?.(accepted.map((i) => i.file), accepted);
        setAnnounce([
            accepted.length ? `${accepted.length} ${accepted.length === 1 ? 'file' : 'files'} added` : '',
            rejected.length ? `${rejected.length} ${rejected.length === 1 ? 'file' : 'files'} rejected: ${rejected[0].error}` : '',
        ]
            .filter(Boolean)
            .join('. '));
    };
    const removeItem = (item) => {
        setItems(items.filter((i) => i.id !== item.id));
        setAnnounce(`${item.name} removed`);
        inputRef.current?.focus();
    };
    const onDrag = (event, kind) => {
        if (isDisabled)
            return;
        event.preventDefault();
        if (kind === 'enter') {
            depth.current += 1;
            setDragging(true);
        }
        else if (kind === 'leave') {
            depth.current = Math.max(0, depth.current - 1);
            if (depth.current === 0)
                setDragging(false);
        }
        else if (kind === 'drop') {
            depth.current = 0;
            setDragging(false);
            addFiles(event.dataTransfer.files);
        }
    };
    return (_jsxs("div", { className: cx('lynn-fileupload', className), style: style, children: [_jsxs("label", { htmlFor: inputId, className: cx('lynn-fileupload-zone', dragging && 'lynn-fileupload-zone-drag', isInvalid && 'lynn-fileupload-zone-invalid', isDisabled && 'lynn-fileupload-zone-disabled'), onDragEnter: (e) => onDrag(e, 'enter'), onDragOver: (e) => onDrag(e, 'over'), onDragLeave: (e) => onDrag(e, 'leave'), onDrop: (e) => onDrag(e, 'drop'), children: [_jsx("input", { ref: inputRef, id: inputId, name: name, type: "file", className: "lynn-visually-hidden lynn-fileupload-input", accept: accept, multiple: multiple, disabled: isDisabled, "aria-describedby": [hintText ? hintId : null, field?.describedBy].filter(Boolean).join(' ') || undefined, "aria-label": field ? undefined : title, onChange: (event) => {
                            if (event.target.files)
                                addFiles(event.target.files);
                            event.target.value = '';
                        } }), _jsx("span", { className: "lynn-fileupload-icon", "aria-hidden": "true", children: _jsx(IconUpload, { size: 22 }) }), _jsx("span", { className: "lynn-fileupload-title", children: dragging ? 'Drop to add' : title }), hintText ? (_jsx("span", { className: "lynn-fileupload-hint", id: hintId, children: hintText })) : null] }), items.length > 0 ? (_jsx("ul", { className: "lynn-fileupload-list", "aria-label": "Files", children: items.map((item) => (_jsxs("li", { className: cx('lynn-fileupload-row', `lynn-fileupload-row-${item.status}`), children: [_jsx("span", { className: "lynn-fileupload-file-icon", "aria-hidden": "true", children: _jsx(IconFile, { size: 18 }) }), _jsxs("span", { className: "lynn-fileupload-meta", children: [_jsx("span", { className: "lynn-fileupload-name", children: item.name }), _jsx("span", { className: "lynn-fileupload-sub", children: item.status === 'error' ? (_jsxs("span", { className: "lynn-fileupload-error", children: [_jsx(IconAlertCircle, { size: 13 }), item.error ?? 'Upload failed'] })) : item.status === 'done' ? (_jsxs("span", { className: "lynn-fileupload-done", children: [_jsx(IconCheck, { size: 13 }), "Uploaded, ", formatSize(item.size)] })) : item.status === 'uploading' ? (_jsxs("span", { children: ["Uploading ", Math.round(item.progress ?? 0), "%"] })) : (_jsx("span", { children: formatSize(item.size) })) }), item.status === 'uploading' ? (_jsx(ProgressBar, { value: item.progress ?? 0, ariaLabel: `Uploading ${item.name}`, indeterminate: item.progress == null })) : null] }), item.status === 'error' && item.file && onRetry ? (_jsx("button", { type: "button", className: "lynn-fileupload-retry", onClick: () => onRetry(item), children: "Retry" })) : null, _jsx("button", { type: "button", className: "lynn-fileupload-remove", "aria-label": `Remove ${item.name}`, onClick: () => removeItem(item), children: _jsx(IconX, { size: 14 }) })] }, item.id))) })) : null, _jsx("span", { className: "lynn-visually-hidden", role: "status", "aria-live": "polite", children: announce })] }));
}
