import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  className = '',
}) => {
  if (totalPages <= 1) return null;

  // Generate page numbers
  const pages: number[] = [];
  const maxDisplayedPages = 5;

  let startPage = Math.max(1, currentPage - 2);
  let endPage = Math.min(totalPages, startPage + maxDisplayedPages - 1);

  if (endPage - startPage + 1 < maxDisplayedPages) {
    startPage = Math.max(1, endPage - maxDisplayedPages + 1);
  }

  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  const handlePageSelect = (page: number) => {
    onPageChange(page);
    // Smooth scroll to top of catalog section
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  return (
    <div className={`flex items-center justify-center gap-1.5 my-8 ${className}`}>
      {/* Previous Page Arrow Button */}
      {currentPage > 1 && (
        <button
          onClick={() => handlePageSelect(currentPage - 1)}
          className="w-10 h-10 flex items-center justify-center bg-white border border-[#2D2D2D] text-[#2D2D2D] hover:bg-[#2D2D2D] hover:text-white transition cursor-pointer shadow-2xs text-sm font-sans"
          aria-label="Previous Page"
          title="Previous Page"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
      )}

      {/* First Page button if startPage > 1 */}
      {startPage > 1 && (
        <>
          <button
            onClick={() => handlePageSelect(1)}
            className={`w-10 h-10 flex items-center justify-center border transition cursor-pointer shadow-2xs text-sm font-sans font-medium ${
              currentPage === 1
                ? 'bg-[#2D2D2D] text-white border-[#2D2D2D] font-bold'
                : 'bg-white text-[#2D2D2D] border-[#2D2D2D] hover:bg-gray-100'
            }`}
          >
            1
          </button>
          {startPage > 2 && (
            <span className="w-8 h-10 flex items-center justify-center text-gray-500 font-bold select-none text-xs">...</span>
          )}
        </>
      )}

      {/* Main Page Numbers */}
      {pages.map((page) => (
        <button
          key={page}
          onClick={() => handlePageSelect(page)}
          className={`w-10 h-10 flex items-center justify-center border transition cursor-pointer shadow-2xs text-sm font-sans font-medium ${
            currentPage === page
              ? 'bg-[#2D2D2D] text-white border-[#2D2D2D] font-bold'
              : 'bg-white text-[#2D2D2D] border-[#2D2D2D] hover:bg-gray-100'
          }`}
        >
          {page}
        </button>
      ))}

      {/* Last Page button if endPage < totalPages */}
      {endPage < totalPages && (
        <>
          {endPage < totalPages - 1 && (
            <span className="w-8 h-10 flex items-center justify-center text-gray-500 font-bold select-none text-xs">...</span>
          )}
          <button
            onClick={() => handlePageSelect(totalPages)}
            className={`w-10 h-10 flex items-center justify-center border transition cursor-pointer shadow-2xs text-sm font-sans font-medium ${
              currentPage === totalPages
                ? 'bg-[#2D2D2D] text-white border-[#2D2D2D] font-bold'
                : 'bg-white text-[#2D2D2D] border-[#2D2D2D] hover:bg-gray-100'
            }`}
          >
            {totalPages}
          </button>
        </>
      )}

      {/* Next Page Arrow Button */}
      {currentPage < totalPages && (
        <button
          onClick={() => handlePageSelect(currentPage + 1)}
          className="w-10 h-10 flex items-center justify-center bg-white border border-[#2D2D2D] text-[#2D2D2D] hover:bg-[#2D2D2D] hover:text-white transition cursor-pointer shadow-2xs text-sm font-sans"
          aria-label="Next Page"
          title="Next Page"
        >
          <ArrowRight className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};
