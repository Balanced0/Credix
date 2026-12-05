export interface FormatBDTOptions {
  /** Number of decimal places. Use 0 for marketplace amounts and 2 for ledgers/installments. */
  decimals?: 0 | 2;
  /** Compact notation (Lakh / Crore) for tight chart axes only. Only applied for >= 1,00,000. */
  compact?: boolean;
  /** Append ISO currency code label outside tables when needed. */
  includeCode?: boolean;
}

const TAKA_SYMBOL = "\u09F3";

/**
 * Format a numeric amount in Bangladeshi Taka (৳) using the South Asian
 * 3-2-2 digit grouping system (lakh / crore).
 */
export function formatBDT(
  amount: number,
  options: FormatBDTOptions = {}
): string {
  const { decimals = 0, compact = false, includeCode = false } = options;

  if (!Number.isFinite(amount)) {
    return `${TAKA_SYMBOL}0`;
  }

  const isNegative = amount < 0;
  const absAmount = Math.abs(amount);
  const sign = isNegative ? "-" : "";

  if (compact && absAmount >= 100_00_000) {
    const crore = absAmount / 100_00_000;
    const formatted = crore % 1 === 0 ? crore.toFixed(0) : crore.toFixed(2).replace(/\.?0+$/, "");
    return `${sign}${TAKA_SYMBOL}${formatted}Cr`;
  }

  if (compact && absAmount >= 1_00_000) {
    const lakh = absAmount / 1_00_000;
    const formatted = lakh % 1 === 0 ? lakh.toFixed(0) : lakh.toFixed(2).replace(/\.?0+$/, "");
    return `${sign}${TAKA_SYMBOL}${formatted}L`;
  }

  const formatter = new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  const formattedNumber = formatter.format(absAmount);
  const base = `${sign}${TAKA_SYMBOL}${formattedNumber}`;
  return includeCode ? `${base} BDT` : base;
}

/**
 * Convert an amount >= 1,00,000 into a plain lakh/crore helper string
 * so borrowers and lenders can double-check zero counts on inputs.
 */
export function formatBDTScaleHelper(amount: number): string | null {
  if (!Number.isFinite(amount) || amount < 1_00_000) {
    return null;
  }

  const crores = Math.floor(amount / 1_00_00_000);
  const remainderAfterCrore = amount % 1_00_00_000;
  const lakhs = Math.floor(remainderAfterCrore / 1_00_000);
  const thousands = Math.floor((remainderAfterCrore % 1_00_000) / 1_000);

  const parts: string[] = [];
  if (crores > 0) parts.push(`${crores} crore`);
  if (lakhs > 0) parts.push(`${lakhs} lakh`);
  if (thousands > 0) parts.push(`${thousands} thousand`);

  return parts.length > 0 ? `${parts.join(" ")} Taka` : null;
}
