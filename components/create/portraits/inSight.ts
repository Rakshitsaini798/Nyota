/** Brings a menu that has just opened between the bar at the top and the one at the bottom, when a part of it would be behind them. */
export const inSight = (el?: Element | null) => el?.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
