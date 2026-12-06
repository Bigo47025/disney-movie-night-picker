const fs = require("fs");
const path = require("path");
const data = JSON.parse(fs.readFileSync(path.join(__dirname, "../data/films.json"), "utf8"));
const films = data.films;
let failed = 0;
function ok(cond, msg) { if (!cond) { console.error("FAIL", msg); failed++; } else { console.log("ok", msg); } }
ok(films.length >= 50, "film count " + films.length);
ok(new Set(films.map((f) => f.id)).size === films.length, "unique ids");
ok(new Set(films.map((f) => f.title + f.year)).size === films.length, "unique title+year");
films.forEach((f) => {
  ok(f.title && f.year >= 1937 && f.runtime >= 60 && f.runtime <= 180, "facts " + f.id);
  ok(["G", "PG", "NR"].indexOf(f.rating) !== -1, "rating " + f.id);
  ok(["disney", "pixar"].indexOf(f.studio) !== -1, "studio " + f.id);
  ok(Array.isArray(f.moods) && f.moods.length, "moods " + f.id);
});
ok(films.some((f) => f.title === "Mary Poppins" && f.rating === "NR"), "Mary Poppins is NR");
ok(films.find((f) => f.title === "The Incredibles").runtime === 115, "Incredibles runtime");
ok(films.find((f) => f.title === "Frozen").year === 2013, "Frozen year");
ok(films.find((f) => f.title === "Sleeping Beauty").year === 1959, "Sleeping Beauty year");
ok(films.find((f) => f.title === "Ratatouille").runtime === 111, "Ratatouille runtime");
// filter helper
function decadeOf(year) { return Math.floor(year / 10) * 10; }
function matches(f, q) {
  if (q.hide && q.seen.indexOf(f.id) !== -1) return false;
  if (q.mood !== "all" && f.moods.indexOf(q.mood) === -1) return false;
  if (q.rating !== "all" && f.rating !== q.rating) return false;
  if (q.decade !== "all" && String(decadeOf(f.year)) !== q.decade) return false;
  if (q.runtime === "short" && f.runtime >= 90) return false;
  if (q.runtime === "medium" && (f.runtime < 90 || f.runtime > 110)) return false;
  if (q.runtime === "long" && f.runtime <= 110) return false;
  return true;
}
const shorts = films.filter((f) => matches(f, {mood:"all", runtime:"short", rating:"all", decade:"all", hide:false, seen:[]}));
ok(shorts.every((f) => f.runtime < 90) && shorts.length > 5, "short filter " + shorts.length);
const gOnly = films.filter((f) => matches(f, {mood:"all", runtime:"all", rating:"G", decade:"all", hide:false, seen:[]}));
ok(gOnly.every((f) => f.rating === "G") && gOnly.length > 10, "G filter " + gOnly.length);
const nineties = films.filter((f) => matches(f, {mood:"all", runtime:"all", rating:"all", decade:"1990", hide:false, seen:[]}));
ok(nineties.every((f) => f.year >= 1990 && f.year <= 1999), "1990s filter " + nineties.length);
if (failed) process.exit(1);
console.log("All film checks passed:", films.length, "films");
