export type CompactPaginationSlot =
  | { type: 'page'; page: number }
  | { type: 'ellipsis'; targetPage: number; direction: 'prev' | 'next' };

/**
 * Generates at most 3 page numbers at a time with dynamic ellipsis slots
 * representing hidden preceding or following pages.
 */
export const getCompactPaginationItems = (
  currentPage: number,
  totalPages: number
): CompactPaginationSlot[] => {
  const safeTotal = Math.max(1, Math.floor(totalPages));
  const safeCurrent = Math.min(safeTotal, Math.max(1, Math.floor(currentPage)));

  if (safeTotal <= 3) {
    return Array.from({ length: safeTotal }, (_, index) => ({
      type: 'page',
      page: index + 1,
    }));
  }

  let start: number;
  let end: number;

  if (safeCurrent <= 2) {
    start = 1;
    end = 3;
  } else if (safeCurrent >= safeTotal - 1) {
    start = safeTotal - 2;
    end = safeTotal;
  } else {
    start = safeCurrent - 1;
    end = safeCurrent + 1;
  }

  const slots: CompactPaginationSlot[] = [];

  if (start > 1) {
    slots.push({
      type: 'ellipsis',
      targetPage: Math.max(1, start - 1),
      direction: 'prev',
    });
  }

  for (let page = start; page <= end; page += 1) {
    slots.push({ type: 'page', page });
  }

  if (end < safeTotal) {
    slots.push({
      type: 'ellipsis',
      targetPage: Math.min(safeTotal, end + 1),
      direction: 'next',
    });
  }

  return slots;
};
