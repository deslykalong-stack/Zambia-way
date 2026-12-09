import React from 'react';
import { getCompactPaginationItems } from '../utils/pagination';

interface CompactPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  ariaLabel: string;
}

export const CompactPagination: React.FC<CompactPaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  ariaLabel,
}) => {
  const safeTotal = Math.max(1, totalPages);
  const safeCurrent = Math.min(safeTotal, Math.max(1, currentPage));
  const slots = getCompactPaginationItems(safeCurrent, safeTotal);

  return (
    <nav
      aria-label={ariaLabel}
      className="flex items-center justify-center flex-wrap gap-1.5"
    >
      <button
        type="button"
        disabled={safeCurrent <= 1}
        onClick={() => onPageChange(Math.max(1, safeCurrent - 1))}
        className="px-3.5 py-2 rounded-full border border-black/15 bg-white text-xs font-bold text-[#002B11] hover:border-[#002B11] hover:bg-[#F2F2F2] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-black/15 disabled:hover:bg-white transition-colors cursor-pointer"
      >
        Previous
      </button>

      {slots.map((slot) =>
        slot.type === 'ellipsis' ? (
          <button
            key={`ellipsis-${slot.direction}`}
            type="button"
            onClick={() => onPageChange(slot.targetPage)}
            aria-label={`Jump to page ${slot.targetPage}`}
            title={`Go to page ${slot.targetPage}`}
            className="min-w-[34px] h-9 px-2 rounded-full text-xs font-bold text-[#002B11]/70 hover:text-[#002B11] hover:bg-[#F2F2F2] transition-colors cursor-pointer select-none"
          >
            ...
          </button>
        ) : (
          <button
            key={`page-${slot.page}`}
            type="button"
            onClick={() => onPageChange(slot.page)}
            aria-current={slot.page === safeCurrent ? 'page' : undefined}
            className={`min-w-[36px] h-9 px-2.5 rounded-full text-xs font-bold tabular-nums transition-colors cursor-pointer ${
              slot.page === safeCurrent
                ? 'bg-[#002B11] text-white'
                : 'bg-white border border-black/15 text-[#002B11] hover:border-[#00AA6C] hover:bg-[#F2F2F2]'
            }`}
          >
            {slot.page}
          </button>
        )
      )}

      <button
        type="button"
        disabled={safeCurrent >= safeTotal}
        onClick={() => onPageChange(Math.min(safeTotal, safeCurrent + 1))}
        className="px-3.5 py-2 rounded-full border border-black/15 bg-white text-xs font-bold text-[#002B11] hover:border-[#002B11] hover:bg-[#F2F2F2] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-black/15 disabled:hover:bg-white transition-colors cursor-pointer"
      >
        Next
      </button>
    </nav>
  );
};
