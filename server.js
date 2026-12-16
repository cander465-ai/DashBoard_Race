 // server.js
const express = require("express");
const path = require("path");
const {
  getAnnouncements,
  getLunchMenu,
  getBellSchedule,
} = require("./dataService");

const app = express();
const PORT = 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Helper for non-critical ("extra") promises: catches rejection and returns a fallback
async function fetchExtra(promise, fallbackMessage = "Data currently unavailable.") {
  try {
    const data = await promise;
    return { ok: true, data };
  } catch (err) {
    console.error("Non-critical service failed:", err.message);
    return { ok: false, error: fallbackMessage };
  }
}

// ROUTE 1: Sequential Loading
app.get("/sequential", async (req, res, next) => {
  try {
    const start = performance.now();

    const announcementsData = await getAnnouncements(0);
    const lunchData = await getLunchMenu(0);
    const scheduleData = await getBellSchedule(0);

    const loadTime = (performance.now() - start).toFixed(2);

    res.render("dashboard", {
      mode: "Sequential",
      loadTime,
      announcements: { ok: true, data: announcementsData },
      lunchMenu: { ok: true, data: lunchData },
      bellSchedule: scheduleData,
    });
  } catch (err) {
    next(err); // Forward to Express error-handling middleware
  }
});

// ROUTE 2: Parallel Loading with Resilient Error Handling
app.get("/parallel", async (req, res, next) => {
  try {
    const start = performance.now();

    // Change failChance arguments here (0 vs 1) to test failures:
    const [announcements, lunchMenu, bellSchedule] = await Promise.all([
      fetchExtra(getAnnouncements(0), "Announcements are temporarily unavailable."),
      fetchExtra(getLunchMenu(0), "Lunch menu could not be loaded."),
      getBellSchedule(0), // Critical: NOT wrapped in fetchExtra so rejections propagate!
    ]);

    const loadTime = (performance.now() - start).toFixed(2);

    res.render("dashboard", {
      mode: "Parallel",
      loadTime,
      announcements,
      lunchMenu,
      bellSchedule,
    });
  } catch (err) {
    // Express 4 requires calling next(err) in async routes; Express 5 does it automatically,
    // though explicit try/catch + next(err) works safely in both.
    err.status = 503;
    next(err);
  }
});

// 4-Parameter Error-Handling Middleware (Must be registered AFTER routes)
app.use((err, req, res, next) => {
  console.error("Critical Error Caught:", err.stack);
  const statusCode = err.status || 500;
  res.status(statusCode).render("error", {
    statusCode,
    message: "The school dashboard is currently unavailable because the Bell Schedule service is down.",
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/parallel`);
});

