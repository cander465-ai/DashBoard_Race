// dataService.js
// Pretends to fetch data: waits delayMs, then resolves with data
// or rejects, based on failChance (0 = never fails, 1 = always fails).
// dataService.js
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

// Extra 1 (800 ms)
async function getAnnouncements(failChance = 0) {
  return simulate(
    ["Club fair Friday in the gym", "No school Monday for staff development"],
    800,
    failChance
  );
}

// Extra 2 (1200 ms)
async function getLunchMenu(failChance = 0) {
  return simulate(
    ["Spicy Chicken Sandwich", "Roasted Broccoli", "Fresh Apple Slices"],
    1200,
    failChance
  );
}

// Critical (1500 ms)
async function getBellSchedule(failChance = 0) {
  return simulate(
    [
      "Period 1: 8:00 AM - 8:50 AM",
      "Period 2: 8:55 AM - 9:45 AM",
      "Lunch: 11:30 AM - 12:10 PM",
    ],
    1500,
    failChance
  );
}

module.exports = {
  simulate,
  getAnnouncements,
  getLunchMenu,
  getBellSchedule,
};
