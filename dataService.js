// dataService.js
// Pretends to fetch data: waits delayMs, then resolves with data
// or rejects, based on failChance (0 = never fails, 1 = always fails).
function simulate(data, delayMs, failChance = 0) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < failChance) {
        reject(new Error("Service unavailable"));
      } else {
        resolve(data);
      }
    }, delayMs);
  });
}

module.exports = { simulate };