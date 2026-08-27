setTimeout(() => {
  console.log('[Task 2] Timer fired after other sync code already ran.');
}, 100);

console.log('[Task 2] This prints immediately, before the timer above fires.');
