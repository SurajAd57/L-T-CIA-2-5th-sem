function getSecondsRemaining(startDate, endDate) {
  const diffMs = endDate.getTime() - startDate.getTime();
  return Math.max(0, Math.round(diffMs / 1000));
}

const start = new Date();
const end = new Date(start.getTime() + 5000);

console.log(`[Task 4] Seconds between demo dates: ${getSecondsRemaining(start, end)}`);
