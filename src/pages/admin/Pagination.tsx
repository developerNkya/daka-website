import { PAGE_SIZE } from './admin-data'

export function Pagination({ page, count, pending, setPage }: {
  page: number; count: number; pending: boolean; setPage: (page: number) => void
}) {
  const pages = Math.max(1, Math.ceil(count / PAGE_SIZE))
  if (pages === 1 && page === 0) return null
  return <div className="admin-pagination" aria-label="Pagination">
    <button className="button button--quiet" type="button" disabled={pending || page === 0} onClick={() => setPage(page - 1)}>Previous</button>
    <span>Page {page + 1} of {Math.max(page + 1, pages)}</span>
    <button className="button button--quiet" type="button" disabled={pending || page + 1 >= pages} onClick={() => setPage(page + 1)}>Next</button>
  </div>
}
