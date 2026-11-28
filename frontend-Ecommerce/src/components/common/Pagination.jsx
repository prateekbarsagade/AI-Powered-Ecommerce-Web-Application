import React from 'react';
import { MdChevronLeft, MdChevronRight } from 'react-icons/md';

const Pagination = ({ totalPages, currentPage, onPageChange }) => {
  if (totalPages <= 1) return null;

  const pages = [];
  const maxButtons = 5;
  
  let startPage = Math.max(0, currentPage - Math.floor(maxButtons / 2));
  let endPage = Math.min(totalPages - 1, startPage + maxButtons - 1);

  if (endPage - startPage + 1 < maxButtons) {
    startPage = Math.max(0, endPage - maxButtons + 1);
  }

  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 py-8 px-4">
      <div className="flex items-center gap-1 sm:gap-2">
        {/* Previous Button */}
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 0}
          className={`flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-300 ${
            currentPage === 0
              ? 'text-gray-300 cursor-not-allowed border border-gray-100'
              : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50 border border-gray-200 active:scale-90'
          }`}
          aria-label="Previous page"
        >
          <MdChevronLeft size={24} />
        </button>

        {/* Page Numbers */}
        <div className="flex items-center gap-1 sm:gap-2 mx-2">
          {startPage > 0 && (
            <>
              <button
                onClick={() => onPageChange(0)}
                className="w-10 h-10 rounded-xl text-sm font-bold transition-all duration-300 border border-gray-200 text-gray-600 hover:text-blue-600 hover:bg-blue-50"
              >
                1
              </button>
              {startPage > 1 && <span className="text-gray-400 font-bold px-1">...</span>}
            </>
          )}

          {pages.map((page) => (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={`w-10 h-10 rounded-xl text-sm font-bold transition-all duration-300 transform ${
                currentPage === page
                  ? 'bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-lg shadow-blue-200 scale-110'
                  : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50 border border-gray-200 hover:scale-105 active:scale-90'
              }`}
            >
              {page + 1}
            </button>
          ))}

          {endPage < totalPages - 1 && (
            <>
              {endPage < totalPages - 2 && <span className="text-gray-400 font-bold px-1">...</span>}
              <button
                onClick={() => onPageChange(totalPages - 1)}
                className="w-10 h-10 rounded-xl text-sm font-bold transition-all duration-300 border border-gray-200 text-gray-600 hover:text-blue-600 hover:bg-blue-50"
              >
                {totalPages}
              </button>
            </>
          )}
        </div>

        {/* Next Button */}
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages - 1}
          className={`flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-300 ${
            currentPage === totalPages - 1
              ? 'text-gray-300 cursor-not-allowed border border-gray-100'
              : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50 border border-gray-200 active:scale-90'
          }`}
          aria-label="Next page"
        >
          <MdChevronRight size={24} />
        </button>
      </div>
      
      <div className="text-sm font-medium text-gray-500 bg-gray-100 px-4 py-1.5 rounded-full border border-gray-200/50">
        Page <span className="text-blue-600 font-bold">{currentPage + 1}</span> of <span className="text-gray-800 font-bold">{totalPages}</span>
      </div>
    </div>
  );
};

export default Pagination;
