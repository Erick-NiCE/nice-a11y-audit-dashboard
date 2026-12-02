import { useState } from 'react';
import { FileUpload, FormField } from 'lynn-ui';
import type { FileUploadItem } from 'lynn-ui';

export function Empty() {
  return (
    <div style={{ width: 420 }}>
      <FormField label="Call recordings" help="Upload up to 5 files.">
        <FileUpload multiple accept=".wav,.mp3" maxSize={25 * 1024 * 1024} maxFiles={5}
          title="Drop call recordings here or click to browse" />
      </FormField>
    </div>
  );
}

export function WithFiles() {
  const [items, setItems] = useState<FileUploadItem[]>([
    { id: '1', name: 'queue-export-nov.csv', size: 482000, status: 'done' },
    { id: '2', name: 'agents-roster.xlsx', size: 1250000, status: 'uploading', progress: 62 },
    { id: '3', name: 'transcript-4411.pdf', size: 38000000, status: 'error', error: 'File is larger than 25 MB' },
  ]);
  return (
    <div style={{ width: 420 }}>
      <FileUpload multiple accept=".csv,.xlsx,.pdf" maxSize={25 * 1024 * 1024}
        value={items} onChange={setItems} title="Drop files here or click to browse" />
    </div>
  );
}

export function Invalid() {
  return (
    <div style={{ width: 420 }}>
      <FormField label="Brand logo" error="A logo is required.">
        <FileUpload accept="image/*" title="Drop a PNG or SVG" />
      </FormField>
    </div>
  );
}

export function Disabled() {
  return (
    <div style={{ width: 420 }}>
      <FileUpload disabled title="Uploads are locked for archived reports" />
    </div>
  );
}
