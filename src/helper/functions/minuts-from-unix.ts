export const minutesFromUnix = (unix: number) => {
  const now = Date.now() / 1000;
  return Math.max(0, Math.round((unix - now) / 60));
};
