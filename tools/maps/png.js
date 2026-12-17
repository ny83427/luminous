// Render every Appendix12-*.svg in the given folder to a PNG at twice its size.
const fs = require("fs"), path = require("path");
const {chromium} = require("playwright");
(async () => {
  const dir = process.argv[2];
  const browser = await chromium.launch();
  for (const f of fs.readdirSync(dir).filter(f => /^Appendix12-.*\.svg$/.test(f))) {
    const svg = fs.readFileSync(path.join(dir, f), "utf8");
    const [, W, H] = svg.match(/viewBox="0 0 (\d+) (\d+)"/).map(Number);
    const page = await browser.newPage({viewport: {width: W, height: H}, deviceScaleFactor: 2});
    await page.setContent(`<html><body style="margin:0">${svg.replace(/^<\?xml[^>]*>/, "")}</body></html>`);
    await page.screenshot({path: path.join(dir, f.replace(/\.svg$/, ".png"))});
    await page.close();
    console.log(f);
  }
  await browser.close();
})();
