function startCountdown(seconds) {
  let remaining = seconds;

  const intervalId = setInterval(() => {
    console.log(`[Task 9] Remaining: ${remaining}s`);

    if (remaining <= 0) {
      clearInterval(intervalId);

      // Separate timer used specifically for the notification.
      setTimeout(() => {
        console.log("[Task 9] Time's up!");
      }, 0);
      return;
    }
    remaining -= 1;
  }, 1000);
}

startCountdown(3);
