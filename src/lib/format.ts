export function getCurrencySymbol(currency: string): string {
  switch (currency.toUpperCase()) {
    case "EUR":
      return "€";
    case "USD":
      return "$";
    case "GBP":
      return "£";
    case "EGP":
      return "EGP ";
    default:
      return `${currency} `;
  }
}

export function formatMoney(amount: number, currency = "EUR"): string {
  const symbol = getCurrencySymbol(currency);
  const formatted = Number.isInteger(amount) ? String(amount) : amount.toFixed(2);
  return `${symbol}${formatted}`;
}

export function formatDuration(value: number, unit: string): string {
  const normalized = unit.trim().toLowerCase();
  if (normalized.startsWith("hour")) {
    return `${value} ${value === 1 ? "hour" : "hours"}`;
  }
  if (normalized.startsWith("day")) {
    return `${value} ${value === 1 ? "day" : "days"}`;
  }
  return `${value} ${unit.trim()}`;
}

export function formatTimeFrom(timeFrom: string): string {
  const match = /^(\d{1,2}):(\d{2})/.exec(timeFrom?.trim() ?? "");
  if (!match) return timeFrom || "Flexible";
  const hours24 = Number(match[1]);
  const minutes = match[2];
  const period = hours24 >= 12 ? "PM" : "AM";
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  return `${hours12}:${minutes} ${period}`;
}

export function formatAvailableDays(days: string[]): string {
  if (!days || days.length === 0 || days.length >= 7) return "Daily";
  return days.map((d) => d.slice(0, 3)).join(", ");
}

export function createShortDescription(description: string, maxLen = 148): string {
  const cleaned = description.replace(/\s+/g, " ").trim();
  if (cleaned.length <= maxLen) return cleaned;
  const sliced = cleaned.slice(0, maxLen);
  const lastSpace = sliced.lastIndexOf(" ");
  return `${(lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced).trim()}…`;
}
