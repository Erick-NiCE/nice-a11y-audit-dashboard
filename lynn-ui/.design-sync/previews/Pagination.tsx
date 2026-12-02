import { useState } from 'react';
import { Pagination } from 'lynn-ui';

export function Canonical() {
  const [page, setPage] = useState(3);
  return (
    <div style={{ width: 600 }}>
      <Pagination page={page} onPageChange={setPage} total={248} pageSize={10} />
    </div>
  );
}

export function WithPageSize() {
  const [page, setPage] = useState(2);
  const [size, setSize] = useState(25);
  return (
    <div style={{ width: 600 }}>
      <Pagination page={page} onPageChange={setPage} total={1840} pageSize={size} pageSizeOptions={[10, 25, 50, 100]} onPageSizeChange={setSize} />
    </div>
  );
}

export function FewPages() {
  const [page, setPage] = useState(1);
  return (
    <div style={{ width: 520 }}>
      <Pagination page={page} onPageChange={setPage} pageCount={4} />
    </div>
  );
}

export function LastPage() {
  const [page, setPage] = useState(25);
  return (
    <div style={{ width: 600 }}>
      <Pagination page={page} onPageChange={setPage} total={248} pageSize={10} siblings={2} />
    </div>
  );
}
