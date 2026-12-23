// Native source selection works even before React is ready.
export const compactMedia =
  "(max-width: 760px), (pointer: coarse), (prefers-reduced-data: reduce)";

export type ConnectionHints = {
  saveData?: boolean;
  effectiveType?: string;
  downlink?: number;
};

export function needsLowData(connection?: ConnectionHints) {
  if (!connection) return false;
  const { saveData, effectiveType, downlink } = connection;
  return Boolean(
    saveData ||
      (effectiveType && ["slow-2g", "2g", "3g"].includes(effectiveType)) ||
      (typeof downlink === "number" && downlink > 0 && downlink <= 3),
  );
}
