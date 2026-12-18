
import { useSearchParams } from 'react-router';
import './Pagination.css';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
}

export function Pagination({
  currentPage,
  totalPages,
}: PaginationProps) {
  const [searchParams, setSearchParams] = useSearchParams();

  function changePage(page: number) {
    const params = new URLSearchParams(searchParams);
    params.set('page', String(page));
    setSearchParams(params);
  }

  return (
    <div className="pagination">
      <button
        type="button"
        disabled={currentPage <= 1}
        onClick={() => changePage(currentPage - 1)}
      >
        Previous
      </button>

      <span>
        Page {currentPage} of {totalPages}
      </span>

      <button
        type="button"
        disabled={currentPage >= totalPages}
        onClick={() => changePage(currentPage + 1)}
      >
        Next
      </button>
    </div>
  );
}
