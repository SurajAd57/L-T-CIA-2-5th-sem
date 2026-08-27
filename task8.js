function checkTimeLeftCallback(seconds, callback) {
  if (typeof seconds !== 'number' || Number.isNaN(seconds)) {
    return callback(new Error('seconds must be a number'));
  }
  setTimeout(() => {
    callback(null, seconds); // null error, then the result
  }, 500);
}

checkTimeLeftCallback(10, (err, result) => {
  if (err) {
    console.log(`[Task 8] Callback error: ${err.message}`);
    return;
  }
  console.log(`[Task 8] Callback result: ${result} seconds left.`);
});
