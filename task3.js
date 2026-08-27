function basicDocsStyleCountdown(seconds) {
  let remaining = seconds;

  const id = setInterval(() => {
    console.log(`[Task 3] ${remaining}...`);
    remaining -= 1;

    if (remaining < 0) {
      clearInterval(id);
      console.log('[Task 3] Basic countdown finished.');
    }
  }, 1000);
}

basicDocsStyleCountdown(3);
