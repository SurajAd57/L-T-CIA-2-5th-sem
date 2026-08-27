function fixedCountdown(seconds) {
  let remaining = seconds;
  const id = setInterval(() => {
    console.log(`[Task 7] ${remaining}`);
    remaining -= 1; // fixed: decrement by 1
    if (remaining <= 0) {
      // fixed: <= instead of !==
      clearInterval(id);
      console.log('[Task 7] Countdown reached zero correctly.');
    }
  }, 1000);
}

fixedCountdown(3);
