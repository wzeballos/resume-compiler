// Utility functions for resume validation and processing
export function isValidEmail(email: string): boolean {
  // Simple email regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

export function isValidDate(dateStr: string): boolean {
  // Accepts ISO string or year-month (YYYY-MM)
  const isoRegex = /^\d{4}-\d{2}-\d{2}$/;
  const yearMonthRegex = /^\d{4}-\d{2}$/;
  return isoRegex.test(dateStr) || yearMonthRegex.test(dateStr);
}

export function parseDate(dateStr: string): Date {
  // If year-month, assume first day of month
  if (/^\d{4}-\d{2}$/.test(dateStr)) {
    return new Date(dateStr + "-01");
  }
  return new Date(dateStr);
}

export function removeDuplicates<T>(items: T[], keyFn: (item: T) => string): T[] {
  const seen = new Set<string>();
  return items.filter(item => {
    const key = keyFn(item);
    if (seen.has(key)) {
      return false;
    }
    seen.add(key);
    return true;
  });
}

export function formatDate(date: Date): string {
  return date.toISOString().split("T")[0]; // YYYY-MM-DD
}
