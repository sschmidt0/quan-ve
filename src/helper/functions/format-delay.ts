export const formatDelay = (delay?: number | null) => {
  if (typeof delay !== "number") return "";
  const mins = Math.round(delay / 60);
  if (mins === 0) return "(en hora)";
  return mins > 0 ? `(+${mins} min)` : `(${mins} min)`;
};
