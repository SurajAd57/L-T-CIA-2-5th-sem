const argDuration = parseInt(process.argv[2], 10);
const DURATION = Number.isNaN(argDuration) ? 10 : argDuration; // default 10s

console.log(`[Task 5] Countdown duration set to ${DURATION} seconds.`);
console.log('[Task 5] Type "cancel" and press Enter at any time to stop early.');

let remaining = DURATION;
const intervalId = setInterval(() => {
  console.log(`[Task 5] Remaining: ${remaining}s`);
  remaining -= 1;
  if (remaining < 0) {
    clearInterval(intervalId);
    console.log('[Task 5] Countdown finished.');
    process.stdin.pause();
  }
}, 1000);

process.stdin.setEncoding('utf8');
process.stdin.on('data', (input) => {
  const command = input.trim().toLowerCase();
  if (command === 'cancel') {
    clearInterval(intervalId);
    console.log('[Task 5] Countdown cancelled by user.');
    process.stdin.pause();
  }
});
