function checkTimeLeftPromise(seconds) {
  return new Promise((resolve, reject) => {
    if (typeof seconds !== 'number' || Number.isNaN(seconds) || seconds < 0) {
      reject(new Error(`Invalid duration: ${seconds}`));
      return;
    }
    setTimeout(() => {
      resolve(seconds);
    }, 500);
  });
}

checkTimeLeftPromise(10)
  .then((result) => console.log(`[Task 10] Promise resolved: ${result}s left.`))
  .catch((err) => console.log(`[Task 10] Promise rejected: ${err.message}`));
