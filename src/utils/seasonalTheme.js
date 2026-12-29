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

  // December 31 – January 3: New Year Champagne Sparkle
  if ((month === 12 && day === 31) || (month === 1 && day <= 3)) {
    return 'newyear';
  }

  // February 10–15: Saint-Valentin Paris
  if (month === 2 && day >= 10 && day <= 15) {
    return 'valentine';
  }

  return 'none';
}
