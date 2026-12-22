/** The season's money. Change these and the home and donate pages follow. */

// Raised from 5,000 to 7,500 on Oct 22, 2026, after Post 28's gift took us past 5,000.
export const SEASON_GOAL: number = 7500;
// 2,979 + American Legion Post 28's 2,060 (check, Oct 22, 2026).
export const SEASON_RAISED: number = 5039;

export const SEASON_LEFT = Math.max(0, SEASON_GOAL - SEASON_RAISED);
export const SEASON_MET = SEASON_RAISED >= SEASON_GOAL;

export const usd = (n: number) =>
  `$${n.toLocaleString("en-US", {
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
