import React from "react";

const Pagination = ({
  currentPage,
  totalPages,
  hasNext,
  hasPrev,
  onNext,
  onPrev,
  onGoToPage,
  total,
}) => {
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);

      let start = Math.max(2, currentPage - 1);
      let end = Math.min(totalPages - 1, currentPage + 1);

      if (start > 2) {
        pages.push("...");
      }

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      if (end < totalPages - 1) {
        pages.push("...");
      }

      pages.push(totalPages);
    }

    return pages;
  };

  const pageNumbers = getPageNumbers();

  return (
    <div className="flex items-center justify-between px-6 py-4 bg-white border-t border-gray-200 rounded-b-lg">
      <div className="text-sm text-gray-600">
        Showing page{" "}
        <span className="font-semibold text-gray-900">{currentPage}</span> of{" "}
        <span className="font-semibold text-gray-900">{totalPages}</span> (
        {total} total vehicles)
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={onPrev}
          disabled={!hasPrev}
          className={`
            px-3 py-2 rounded-lg font-medium text-sm transition-all duration-200
            ${
              hasPrev
                ? "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 hover:shadow-md"
                : "bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200"
            }
          `}
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>

        <div className="flex gap-1">
          {pageNumbers.map((page, index) =>
            page === "..." ? (
              <span
                key={`ellipsis-${index}`}
                className="px-3 py-2 text-gray-500"
              >
                ...
              </span>
            ) : (
              <button
                key={page}
                onClick={() => onGoToPage(page)}
                className={`
                  px-3 py-2 rounded-lg font-medium text-sm transition-all duration-200
                  ${
                    currentPage === page
                      ? "bg-primary-600 text-white shadow-md"
                      : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 hover:shadow-md"
                  }
                `}
              >
                {page}
              </button>
            )
          )}
        </div>

        <button
          onClick={onNext}
          disabled={!hasNext}
          className={`
            px-3 py-2 rounded-lg font-medium text-sm transition-all duration-200
            ${
              hasNext
                ? "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 hover:shadow-md"
                : "bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200"
            }
          `}
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Pagination;
