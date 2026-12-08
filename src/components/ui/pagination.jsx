import { useState } from "react";
import { Button } from "./button";

export default function Pagination({
  page,
  pageCount,
  onPageChange,
  isExpanded,
  onExpandedChange,
  viewAllLabel,
  className = "",
}) {
  const [pageInput, setPageInput] = useState(String(page));

  const changePage = (nextPage) => {
    onPageChange(nextPage);
    setPageInput(String(nextPage));
  };

  const handlePageSubmit = (event) => {
    event.preventDefault();
    const targetPage = Number(pageInput);

    if (
      Number.isInteger(targetPage) &&
      targetPage >= 1 &&
      targetPage <= pageCount
    ) {
      changePage(targetPage);
    }
  };

  return isExpanded ? (
    <div
      className={`flex flex-wrap items-center justify-center gap-3 ${className}`}
    >
      <Button
        type="button"
        onClick={() => changePage(page - 1)}
        disabled={page === 1}
      >
        Previous
      </Button>
      <form onSubmit={handlePageSubmit} className="flex items-center gap-2">
        <label htmlFor="pagination-page" className="text-sm">
          Page
        </label>
        <input
          id="pagination-page"
          type="number"
          min="1"
          max={pageCount}
          step="1"
          required
          value={pageInput}
          onChange={(event) => setPageInput(event.target.value)}
          className="w-16 rounded-md border border-slate-300 px-2 py-1"
        />
        <span>of {pageCount}</span>
        <Button type="submit" disabled={pageCount < 1}>
          Go
        </Button>
      </form>
      <Button
        type="button"
        onClick={() => changePage(page + 1)}
        disabled={page === pageCount}
      >
        Next
      </Button>
      <Button type="button" onClick={() => onExpandedChange(false)}>
        Hide
      </Button>
    </div>
  ) : (
    <div className={`flex justify-center ${className}`}>
      <Button type="button" onClick={() => onExpandedChange(true)}>
        {viewAllLabel}
      </Button>
    </div>
  );
}
