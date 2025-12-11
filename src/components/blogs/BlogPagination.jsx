// src/components/blogs/BlogPagination.jsx
import React from "react";

const BlogPagination = ({ currentPage, totalPages, onPageChange }) => {
  // Hide pagination if only 1 page or no pages
  if (totalPages <= 1) return null;

  const renderPageNumbers = () => {
    const pages = [];
    const maxPagesToShow = 5;

    let startPage = Math.max(0, currentPage - Math.floor(maxPagesToShow / 2));
    let endPage = Math.min(totalPages - 1, startPage + maxPagesToShow - 1);

    // Adjust start if we're near the end
    if (endPage - startPage < maxPagesToShow - 1) {
      startPage = Math.max(0, endPage - maxPagesToShow + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <button
          key={i}
          onClick={() => onPageChange(i)}
          className={`
            px-4 py-2 rounded-lg font-medium transition
            ${currentPage === i
              ? 'bg-forest-600 text-white'
              : 'bg-white text-neutral-700 hover:bg-neutral-100 border border-neutral-300'
            }
          `}
        >
          {i + 1}
        </button>
      );
    }

    return pages;
  };

  return (
    <div className="flex items-center justify-center gap-2 mt-12">
      {/* Previous Button */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 0}
        className={`
          px-3 py-2 rounded-lg font-medium transition
          ${currentPage === 0
            ? 'bg-neutral-200 text-neutral-400 cursor-not-allowed'
            : 'bg-white text-neutral-700 hover:bg-neutral-100 border border-neutral-300'
          }
        `}
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Page Numbers */}
      {renderPageNumbers()}

      {/* Next Button */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages - 1}
        className={`
          px-3 py-2 rounded-lg font-medium transition
          ${currentPage === totalPages - 1
            ? 'bg-neutral-200 text-neutral-400 cursor-not-allowed'
            : 'bg-white text-neutral-700 hover:bg-neutral-100 border border-neutral-300'
          }
        `}
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
};

export default BlogPagination;
