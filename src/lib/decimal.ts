type Decimalish = { toString(): string } | number | string | null | undefined;

export function decimalToNumber(value: Decimalish): number | null {
  if (value === null || value === undefined) return null;
  return Number(value.toString());
}
