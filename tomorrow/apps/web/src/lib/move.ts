import type { Market } from "@/data/mock";

// Picks the period that best describes a market's recent movement.
export function headlineMove(m: Market) {
  const useDay = Math.abs(m.d1) >= 4 || Math.abs(m.d1) >= Math.abs(m.d7);
  const change = useDay ? m.d1 : m.d7;
  return { change, from: m.now - change, period: useDay ? "today" : "this week", hours: useDay ? 24 : 168 };
}
