export interface ReviewSortableItem {
  name: string;
  rating?: number | null;
  reviewCount?: number | null;
  hasPrice?: boolean;
}

export const hasAvailablePrice = (price?: number | null): boolean =>
  typeof price === 'number' && Number.isFinite(price) && price > 0;

export const getNormalizedReviewCount = (
  reviewCount?: number | null
): number => {
  if (typeof reviewCount !== 'number' || !Number.isFinite(reviewCount)) {
    return 0;
  }
  return Math.max(0, reviewCount);
};

export const getNormalizedRating = (rating?: number | null): number => {
  if (typeof rating !== 'number' || !Number.isFinite(rating)) {
    return 0;
  }
  return Math.max(0, rating);
};

/**
 * Global ZambiaWay Most Reviewed comparator:
 * 1. Highest genuine customer review count first (0 / missing always last).
 * 2. Secondary tie-breaker: higher genuine customer rating.
 * 3. Final tie-breaker: alphabetical order by name.
 */
export const compareByMostReviewed = <T extends ReviewSortableItem>(
  a: T,
  b: T
): number => {
  const aReviews = getNormalizedReviewCount(a.reviewCount);
  const bReviews = getNormalizedReviewCount(b.reviewCount);
  if (bReviews !== aReviews) {
    return bReviews - aReviews;
  }

  const aRating = getNormalizedRating(a.rating);
  const bRating = getNormalizedRating(b.rating);
  if (bRating !== aRating) {
    return bRating - aRating;
  }

  return a.name.localeCompare(b.name);
};

/**
 * Strict ZambiaWay Price Available + Most Reviewed hierarchy:
 * 1. Price availability (listings with genuine displayed prices first).
 * 2. Customer review count descending (highest to lowest).
 * 3. Customer rating descending.
 * 4. Alphabetical order by name.
 */
export const compareByPriceAvailableAndMostReviewed = <
  T extends ReviewSortableItem,
>(
  a: T,
  b: T,
  getHasPrice?: (item: T) => boolean
): number => {
  const aHasPrice = getHasPrice ? getHasPrice(a) : Boolean(a.hasPrice);
  const bHasPrice = getHasPrice ? getHasPrice(b) : Boolean(b.hasPrice);
  if (aHasPrice !== bHasPrice) {
    return aHasPrice ? -1 : 1;
  }

  return compareByMostReviewed(a, b);
};

/**
 * Highest Rated comparator:
 * Rated listings first, sorted by rating desc -> review count desc -> A-Z.
 */
export const compareByHighestRated = <T extends ReviewSortableItem>(
  a: T,
  b: T
): number => {
  const aHasRating =
    typeof a.rating === 'number' && Number.isFinite(a.rating) && a.rating > 0;
  const bHasRating =
    typeof b.rating === 'number' && Number.isFinite(b.rating) && b.rating > 0;
  if (aHasRating !== bHasRating) {
    return bHasRating ? 1 : -1;
  }

  const aRating = getNormalizedRating(a.rating);
  const bRating = getNormalizedRating(b.rating);
  if (bRating !== aRating) {
    return bRating - aRating;
  }

  const aReviews = getNormalizedReviewCount(a.reviewCount);
  const bReviews = getNormalizedReviewCount(b.reviewCount);
  if (bReviews !== aReviews) {
    return bReviews - aReviews;
  }

  return a.name.localeCompare(b.name);
};
