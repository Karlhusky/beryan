/**
 * Smoke test untuk hasil export statis (`out/`).
 *
 * 1. npm run build
 * 2. npm run preview            (menyajikan out/ di http://127.0.0.1:4173)
 * 3. npm run test:e2e            (atau: URL=https://domain-anda npm run test:e2e)
 */
import { chromium } from "playwright";

const url = process.env.URL || "http://127.0.0.1:4173/";
const browser = await chromium.launch();
const failures = [];

function check(cond, label) {
  console.log(cond ? "  ok   " + label : "  FAIL " + label);
  if (!cond) failures.push(label);
}

async function open(viewport, opts = {}) {
  const ctx = await browser.newContext({
    viewport,
    deviceScaleFactor: 1,
    isMobile: !!opts.mobile,
    hasTouch: !!opts.mobile,
    reducedMotion: opts.reducedMotion,
  });
  const page = await ctx.newPage();
  const errs = [];
  page.on("console", (m) => m.type() === "error" && errs.push(m.text().slice(0, 160)));
  page.on("pageerror", (e) => errs.push(e.message.slice(0, 160)));
  page.on("requestfailed", (r) => errs.push("request failed: " + r.url()));
  await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1200);
  return { ctx, page, errs };
}

console.log("desktop 1440x900");
{
  const { ctx, page, errs } = await open({ width: 1440, height: 900 });
  const noOverflow = async () =>
    page.evaluate(() => document.documentElement.scrollWidth === window.innerWidth);
  check(await noOverflow(), "tidak ada overflow horizontal");

  await page.keyboard.press("Tab");
  await page.waitForTimeout(350);
  const skip = await page.evaluate(() => {
    const a = document.activeElement;
    return { cls: a?.className, top: Math.round(a?.getBoundingClientRect().top ?? -999) };
  });
  check(skip.cls === "skip-link" && skip.top >= 0, "skip link menjadi tab stop pertama & terlihat");
  await page.keyboard.press("Enter");
  await page.waitForTimeout(300);
  check((await page.evaluate(() => location.hash)) === "#konten", "skip link menuju #konten");
  await page.evaluate(() => {
    history.replaceState(null, "", location.pathname);
    window.scrollTo(0, 0);
  });

  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < height; y += 600) {
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await page.waitForTimeout(70);
  }
  await page.waitForTimeout(900);

  const imgs = await page.evaluate(() =>
    [...document.images].map((i) => ({ src: i.currentSrc.split("/").pop(), ok: i.complete && i.naturalWidth > 0 })),
  );
  const broken = imgs.filter((i) => !i.ok);
  check(imgs.length > 10 && broken.length === 0, `semua ${imgs.length} gambar termuat`);

  const reveals = await page.evaluate(() => ({
    total: document.querySelectorAll("[data-reveal]").length,
    shown: document.querySelectorAll("[data-reveal].is-inview").length,
  }));
  check(reveals.total === reveals.shown, `semua elemen reveal tampil (${reveals.shown}/${reveals.total})`);

  await page.locator("#histoar").scrollIntoViewIfNeeded();
  const tabs = page.locator("#histoar .tab");
  check((await tabs.count()) === 5, "5 tab galeri HistoAR");
  for (let i = 0; i < 5; i++) {
    const label = await tabs.nth(i).innerText();
    await tabs.nth(i).click();
    await page.waitForTimeout(120);
    const state = await page.evaluate(() => ({
      active: [...document.querySelectorAll("#histoar-panel img.is-active")].map((i) => i.currentSrc.split("/").pop()),
      counter: document.querySelector("#histoar .browser-counter")?.textContent?.replace(/\s+/g, " ").trim(),
    }));
    check(state.active.length === 1 && state.counter?.startsWith(String(i + 1).padStart(2, "0")), `tab ${label}: ${state.active}`);
  }

  await page.locator("#histosky .classroom").scrollIntoViewIfNeeded();
  check((await page.locator(".cycle").count()) === 3, "3 tab siklus HisToSky");
  check((await page.locator(".stage-btn").count()) === 8, "8 tahap CIRC");
  await page.locator(".cycle").nth(1).click();
  await page.locator(".stage-btn").nth(4).click();
  await page.waitForTimeout(700);
  let hs = await page.evaluate(() => ({
    active: [...document.querySelectorAll("#histosky-panel img.is-active")].map((i) => i.currentSrc.split("/").pop()),
    title: document.querySelector(".stage-caption-title")?.textContent?.replace(/\s+/g, " ").trim(),
    count: document.querySelector(".stage-count")?.textContent?.replace(/\s+/g, " ").trim(),
    width: document.querySelector(".progress span")?.style.width,
  }));
  check(hs.active.length === 1 && hs.active[0] === "s2-lkd5.webp", `siklus 02 tahap 05: ${hs.active}`);
  check(hs.title?.includes("Tahap 05") && hs.count === "05 / 08" && hs.width === "62.5%", `caption & progres: ${hs.title} · ${hs.count} · ${hs.width}`);
  await page.locator(".stage-nav .step-btn").nth(1).click();
  await page.waitForTimeout(200);
  hs = await page.evaluate(() => [...document.querySelectorAll("#histosky-panel img.is-active")].map((i) => i.currentSrc.split("/").pop()));
  check(hs[0] === "s2-lkd6.webp", "tombol tahap berikutnya bekerja");
  await page.locator(".cycle").nth(2).click();
  await page.locator(".stage-btn").nth(0).click();
  await page.waitForTimeout(700);
  hs = await page.evaluate(() => [...document.querySelectorAll("#histosky-panel img.is-active")].map((i) => i.currentSrc.split("/").pop()));
  check(hs[0] === "s3-lkd1.webp", "siklus 03 tahap 01: s3-lkd1.webp");

  await page.locator("#histosky").scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  check((await page.evaluate(() => document.querySelector(".nav a[aria-current]")?.textContent)) === "HisToSky", "status nav aktif mengikuti bagian");

  await page.locator("#artester .showcase").scrollIntoViewIfNeeded();
  const arTabs = page.locator("#artester .tab");
  check((await arTabs.count()) === 6, "6 tab galeri AR x VR");
  for (let i = 0; i < 6; i++) {
    const label = await arTabs.nth(i).innerText();
    await arTabs.nth(i).click();
    await page.waitForTimeout(120);
    const state = await page.evaluate(() => ({
      active: [...document.querySelectorAll("#artester-panel img.is-active")].map((i) => i.currentSrc.split("/").pop()),
      counter: document.querySelector("#artester .browser-counter")?.textContent?.replace(/\s+/g, " ").trim(),
      pressed: document.querySelectorAll("#artester .tab[aria-pressed='true']").length,
    }));
    check(
      state.active.length === 1 && state.pressed === 1 && state.counter?.startsWith(String(i + 1).padStart(2, "0")),
      `tab AR x VR ${label}: ${state.active}`,
    );
  }
  check((await page.locator("#artester .marker-item").count()) === 10, "10 marker pada koleksi AR x VR");
  check((await page.locator("#artester .outro-actions a").count()) === 2, "tautan Live & Repo AR x VR tersedia");

  await page.locator("#artester .outro").scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  check((await page.evaluate(() => document.querySelector(".nav a[aria-current]")?.textContent)) === "AR x VR", "status nav aktif AR x VR");
  check(await noOverflow(), "tidak ada overflow horizontal setelah interaksi");
  check(errs.length === 0, "tanpa error konsol / permintaan gagal" + (errs.length ? ": " + errs.join(" | ") : ""));
  await ctx.close();
}

console.log("tablet 834x1112");
{
  const { ctx, page, errs } = await open({ width: 834, height: 1112 });
  check(await page.evaluate(() => document.documentElement.scrollWidth === window.innerWidth), "tidak ada overflow horizontal");
  check(errs.length === 0, "tanpa error");
  await ctx.close();
}

console.log("ponsel 390x844");
{
  const { ctx, page, errs } = await open({ width: 390, height: 844 }, { mobile: true });
  check(await page.evaluate(() => document.documentElement.scrollWidth === window.innerWidth), "tidak ada overflow horizontal");

  await page.locator(".menu-btn").click();
  await page.waitForTimeout(350);
  let menu = await page.evaluate(() => ({
    expanded: document.querySelector(".menu-btn")?.getAttribute("aria-expanded"),
    hidden: document.querySelector("#mobile-nav")?.hasAttribute("hidden"),
  }));
  check(menu.expanded === "true" && menu.hidden === false, "menu ponsel terbuka");
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);
  menu = await page.evaluate(() => ({
    expanded: document.querySelector(".menu-btn")?.getAttribute("aria-expanded"),
    hidden: document.querySelector("#mobile-nav")?.hasAttribute("hidden"),
  }));
  check(menu.expanded === "false" && menu.hidden === true, "menu ponsel tertutup dengan Escape");
  await page.locator(".menu-btn").click();
  await page.waitForTimeout(300);
  await page.locator("#mobile-nav a[href='#histosky']").click();
  await page.waitForTimeout(900);
  menu = await page.evaluate(() => ({ hidden: document.querySelector("#mobile-nav")?.hasAttribute("hidden"), y: Math.round(window.scrollY) }));
  check(menu.hidden === true && menu.y > 1000, "tautan menu menggulir ke bagian & menutup menu");

  await page.locator("#histosky .classroom").scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  const frame = await page.evaluate(() => {
    const r = document.querySelector("#histosky .browser").getBoundingClientRect();
    return { left: Math.round(r.left), right: Math.round(r.right), iw: window.innerWidth };
  });
  check(frame.left >= 0 && frame.right <= frame.iw, `bingkai HisToSky muat di layar (${frame.left}..${frame.right})`);
  await page.locator(".stage-btn").nth(5).evaluate((el) => {
    el.scrollIntoView({ inline: "center", block: "nearest" });
    el.click();
  });
  await page.waitForTimeout(900);
  const chip = await page.evaluate(() => {
    const list = document.querySelector(".stage-list").getBoundingClientRect();
    const btn = document.querySelector(".stage-btn[aria-pressed='true']").getBoundingClientRect();
    return { inView: btn.left >= list.left - 2 && btn.right <= list.right + 2, scrollLeft: document.querySelector(".stage-list").scrollLeft };
  });
  check(chip.inView && chip.scrollLeft > 0, "chip tahap aktif otomatis tergulir ke tengah");
  await page.locator("#artester .showcase").scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  const arFrame = await page.evaluate(() => {
    const r = document.querySelector("#artester .browser").getBoundingClientRect();
    return { left: Math.round(r.left), right: Math.round(r.right), iw: window.innerWidth };
  });
  check(arFrame.left >= 0 && arFrame.right <= arFrame.iw, `bingkai AR x VR muat di layar (${arFrame.left}..${arFrame.right})`);
  const arTabStrip = await page.evaluate(() => {
    const el = document.querySelector("#artester .tabs");
    return { scroll: el.scrollWidth, client: el.clientWidth };
  });
  check(arTabStrip.scroll <= arTabStrip.client + 1, `6 tab AR x VR membungkus tanpa tersembunyi (${arTabStrip.scroll}/${arTabStrip.client})`);
  await page.locator("#artester .tab").nth(5).click();
  await page.waitForTimeout(300);
  const arActive = await page.evaluate(() => ({
    active: [...document.querySelectorAll("#artester-panel img.is-active")].map((i) => i.currentSrc.split("/").pop()),
    counter: document.querySelector("#artester .browser-counter")?.textContent?.replace(/\s+/g, " ").trim(),
  }));
  check(arActive.active[0] === "tour-prambanan.webp" && arActive.counter === "06 / 06", `tab Prambanan di ponsel: ${arActive.active}`);
  check(errs.length === 0, "tanpa error" + (errs.length ? ": " + errs.join(" | ") : ""));
  await ctx.close();
}

console.log("prefers-reduced-motion");
{
  const { ctx, page } = await open({ width: 1280, height: 800 }, { reducedMotion: "reduce" });
  const stats = await page.evaluate(() => {
    const els = [...document.querySelectorAll("[data-reveal]")];
    return { total: els.length, visible: els.filter((el) => getComputedStyle(el).opacity === "1").length };
  });
  check(stats.visible === stats.total, `reveal langsung tampil (${stats.visible}/${stats.total})`);
  await ctx.close();
}

await browser.close();
if (failures.length) {
  console.error(`\n${failures.length} pemeriksaan gagal:\n- ` + failures.join("\n- "));
  process.exit(1);
}
console.log("\nSemua pemeriksaan lolos.");
