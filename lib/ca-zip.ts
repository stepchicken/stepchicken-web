/**
 * Validates whether a 5-digit US ZIP code belongs to California (90001 - 96162).
 */
export function isCaliforniaZip(zip: string): boolean {
  const cleaned = zip.trim().slice(0, 5);
  if (!/^\d{5}$/.test(cleaned)) return false;
  const num = parseInt(cleaned, 10);
  return num >= 90001 && num <= 96162;
}
