const puppeteer = require("puppeteer-core");
const fs = require("fs");
const path = require("path");
const base = process.argv[2] || "http://127.0.0.1:8943/";
const docs = path.resolve(__dirname, "../docs");
fs.mkdirSync(docs, { recursive: true });
(async () => {
  const b = await puppeteer.launch({
    executablePath: process.env.CHROME || "/usr/bin/google-chrome",
    headless: "new",
    args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"]
  });
  const p = await b.newPage();
  await p.evaluateOnNewDocument(() => localStorage.clear());
  await p.setViewport({ width: 390, height: 900, deviceScaleFactor: 2 });
  await p.goto(base, { waitUntil: "networkidle0", timeout: 45000 });
  await p.waitForFunction(() => document.querySelector("#count").textContent.includes("film"));
  await p.screenshot({ path: path.join(docs, "home.png"), fullPage: true });
  await b.close();
  console.log("wrote docs/home.png");
})().catch((e) => { console.error(e); process.exit(1); });
