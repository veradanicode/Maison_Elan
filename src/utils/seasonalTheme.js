/**
 * Detects the active Maison Elan seasonal decoration based on the current date.
 * Optional URL override for testing any time of year:
 *   ?season=christmas | newyear | valentine | none
 */
export function getActiveSeason(date = new Date()) {
  if (typeof window !== 'undefined') {
    const param = new URLSearchParams(window.location.search)
      .get('season')
      ?.toLowerCase();
    if (['christmas', 'newyear', 'valentine', 'none'].includes(param)) {
      return param;
    }
  }

  const month = date.getMonth() + 1; // 1-12
  const day = date.getDate();

  // December 1–30: Christmas & Winter Frost
  if (month === 12 && day <= 30) {
    return 'christmas';
  }

  // December 31 – January 3: Haute Couture New Year
  if ((month === 12 && day === 31) || (month === 1 && day <= 3)) {
    return 'newyear';
  }

  // February 10–15: Saint-Valentin Paris
  if (month === 2 && day >= 10 && day <= 15) {
    return 'valentine';
  }

  return 'none';
}

/**
 * Returns the celebratory New Year number (e.g., on Dec 31 returns next year;
 * on Jan 1–3 returns the current year).
 */
export function getNewYearNumber(date = new Date()) {
  const month = date.getMonth() + 1;
  return month >= 11 ? date.getFullYear() + 1 : date.getFullYear();
}
