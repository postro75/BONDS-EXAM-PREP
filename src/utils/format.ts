/**
 * Formatuje liczbę po polsku (przecinek dziesiętny, bez spacji tysięcy, domyślnie 2 miejsca).
 */
export function formatPl(value: number, decimals = 2): string {
  if (!Number.isFinite(value)) return '—';
  const fixed = Object.is(Math.round(value * Math.pow(10, decimals)), -0)
    ? (0).toFixed(decimals)
    : value.toFixed(decimals);
  return fixed.replace('.', ',');
}

/**
 * Formatuje ułamek dziesiętny jako procent po polsku (np. 0.080094 -> "8,01%").
 */
export function formatPct(decimalRate: number, decimals = 2): string {
  if (!Number.isFinite(decimalRate)) return '—';
  return `${formatPl(decimalRate * 100, decimals)}%`;
}

/**
 * Tasowanie tablicy algorytmem Fishera-Yatesa (zwraca nową kopię).
 */
export function shuffleArray<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export interface BondCalcInput {
  /** Stopy spot jako ułamki dziesiętne, np. 0.06 dla 6% */
  s1: number;
  s2: number;
  s3: number;
  /** Wartość nominalna N */
  nominal: number;
  /** Stopa kuponowa jako ułamek dziesiętny, np. 0.09 dla 9% */
  couponRate: number;
}

export interface BondCalcResult {
  // Stopy terminowe
  f12: number;
  f23: number;
  f13: number;
  f13Check: number;
  // Oczekiwane stopy za rok
  e1s1: number;
  e1s2: number;
  // Zerokuponowa 2-letnia
  zero2P0: number;
  zero2P1: number;
  zero2TR1: number;
  // Zerokuponowa 3-letnia
  zero3P0: number;
  zero3P1: number;
  zero3TR1: number;
  // Obligacja kuponowa 3-letnia
  couponAmount: number;
  pv1: number;
  pv2: number;
  pv3: number;
  couponP0: number;
  currentYield: number;
  ytm: number;
  // Horyzont 1 rok (kuponowa)
  p1Flow1: number;
  p1Flow2: number;
  couponP1: number;
  couponTR1: number;
  expectedCY1: number;
  // Horyzont 2 lata (kuponowa)
  reinvestedC1: number;
  couponP2: number;
  w2: number;
  couponTR2: number;
  expectedCY2: number;
  // Sprawdziany TR_h = s_h
  diffZero2TR1: number;
  diffZero3TR1: number;
  diffCouponTR1: number;
  diffCouponTR2: number;
}

/**
 * Oblicza YTM 3-letniej obligacji kuponowej metodą bisekcji.
 */
export function solveYtmBisection(
  price: number,
  coupon: number,
  nominal: number,
  tolerance = 1e-12,
  maxIterations = 200
): number {
  const pvAt = (y: number) =>
    coupon / (1 + y) + coupon / Math.pow(1 + y, 2) + (coupon + nominal) / Math.pow(1 + y, 3);

  let low = -0.95;
  let high = 5.0;

  // Rozszerz górną granicę jeśli cena jest bardzo niska
  while (pvAt(high) > price && high < 1000) {
    high *= 2;
  }

  for (let i = 0; i < maxIterations; i++) {
    const mid = (low + high) / 2;
    const diff = pvAt(mid) - price;
    if (Math.abs(diff) < tolerance || (high - low) / 2 < tolerance) {
      return mid;
    }
    // Funkcja ceny jest ściśle malejąca względem y
    if (diff > 0) {
      low = mid;
    } else {
      high = mid;
    }
  }
  return (low + high) / 2;
}

/**
 * Pełny zestaw obliczeń dla obligacji zerokuponowych i 3-letniej obligacji kuponowej
 * przy założeniu czystej teorii oczekiwań i kapitalizacji rocznej.
 */
export function calculateBondMetrics(input: BondCalcInput): BondCalcResult {
  const { s1, s2, s3, nominal, couponRate } = input;
  const C = nominal * couponRate;

  // 4.1 Stopy terminowe
  const f12 = Math.pow(1 + s2, 2) / (1 + s1) - 1;
  const f23 = Math.pow(1 + s3, 3) / Math.pow(1 + s2, 2) - 1;
  const f13 = Math.sqrt(Math.pow(1 + s3, 3) / (1 + s1)) - 1;
  const f13Check = Math.sqrt((1 + f12) * (1 + f23)) - 1;

  // 4.2 Oczekiwane stopy za rok
  const e1s1 = f12;
  const e1s2 = f13;

  // 4.3 Obligacje zerokuponowe
  const zero2P0 = nominal / Math.pow(1 + s2, 2);
  const zero2P1 = nominal / (1 + f12);
  const zero2TR1 = zero2P1 / zero2P0 - 1;

  const zero3P0 = nominal / Math.pow(1 + s3, 3);
  const zero3P1 = nominal / Math.pow(1 + f13, 2);
  const zero3TR1 = zero3P1 / zero3P0 - 1;

  // 4.4 Obligacja kuponowa 3-letnia
  const pv1 = C / (1 + s1);
  const pv2 = C / Math.pow(1 + s2, 2);
  const pv3 = (C + nominal) / Math.pow(1 + s3, 3);
  const couponP0 = pv1 + pv2 + pv3;

  const currentYield = couponP0 > 0 ? C / couponP0 : 0;
  const ytm = couponP0 > 0 ? solveYtmBisection(couponP0, C, nominal) : 0;

  // Horyzont 1 rok
  const p1Flow1 = C / (1 + f12);
  const p1Flow2 = (C + nominal) / Math.pow(1 + f13, 2);
  const couponP1 = p1Flow1 + p1Flow2;
  const couponTR1 = (C + couponP1) / couponP0 - 1;
  const expectedCY1 = couponP1 > 0 ? C / couponP1 : 0;

  // Horyzont 2 lata
  const reinvestedC1 = C * (1 + f12);
  const couponP2 = (C + nominal) / (1 + f23);
  const w2 = reinvestedC1 + C + couponP2;
  const couponTR2 = Math.sqrt(w2 / couponP0) - 1;
  const expectedCY2 = couponP2 > 0 ? C / couponP2 : 0;

  return {
    f12,
    f23,
    f13,
    f13Check,
    e1s1,
    e1s2,
    zero2P0,
    zero2P1,
    zero2TR1,
    zero3P0,
    zero3P1,
    zero3TR1,
    couponAmount: C,
    pv1,
    pv2,
    pv3,
    couponP0,
    currentYield,
    ytm,
    p1Flow1,
    p1Flow2,
    couponP1,
    couponTR1,
    expectedCY1,
    reinvestedC1,
    couponP2,
    w2,
    couponTR2,
    expectedCY2,
    diffZero2TR1: Math.abs(zero2TR1 - s1),
    diffZero3TR1: Math.abs(zero3TR1 - s1),
    diffCouponTR1: Math.abs(couponTR1 - s1),
    diffCouponTR2: Math.abs(couponTR2 - s2),
  };
}
