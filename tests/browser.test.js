const puppeteer = require("puppeteer-core");
const base = process.argv[2] || "http://127.0.0.1:8943/";
(async () => {
  const b = await puppeteer.launch({
    executablePath: process.env.CHROME || "/usr/bin/google-chrome",
    headless: "new",
    args: ["--no-sandbox", "--disable-gpu"]
  });
  const errors = [];
  async function run(w, h, label) {
    const p = await b.newPage();
    p.on("pageerror", (e) => errors.push(label + " pageerror " + e));
    p.on("console", (msg) => { if (msg.type() === "error") errors.push(label + " console " + msg.text()); });
    await p.setViewport({ width: w, height: h, deviceScaleFactor: 1 });
    const res = await p.goto(base, { waitUntil: "networkidle0", timeout: 45000 });
    if (!res || (res.status() !== 200 && res.status() !== 304)) throw new Error(label + " status " + (res && res.status()));
    await p.waitForFunction(() => document.querySelector("#count").textContent.includes("film"));
    const before = await p.$eval("#count", (el) => el.textContent);
    await p.select("#rating", "G");
    await new Promise((r) => setTimeout(r, 150));
    const after = await p.$eval("#count", (el) => el.textContent);
    if (after === before) throw new Error(label + " filter did not change count: " + after);
    await p.click("#spin");
    await p.waitForFunction(() => {
      const t = document.querySelector("#result-title").textContent;
      return t && t !== "Give the wheel a spin" && t !== "Try a wider filter";
    }, { timeout: 8000 });
    const title = await p.$eval("#result-title", (el) => el.textContent);
    await p.click("#mark-seen");
    await new Promise((r) => setTimeout(r, 200));
    const seen = await p.$eval("#seen-wrap", (el) => !el.hidden);
    if (!seen) throw new Error(label + " seen list not shown");
    await p.close();
    console.log("ok", label, title, before, "->", after);
  }
  await run(390, 844, "phone");
  await run(768, 1024, "tablet");
  await run(1280, 900, "desktop");
  await b.close();
  if (errors.length) { console.error(errors); process.exit(1); }
  console.log("browser checks passed");
})().catch((e) => { console.error(e); process.exit(1); });
