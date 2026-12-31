import { chromium, webkit, devices } from "playwright";

const site = process.env.MEDIA_SITE || "https://timurgromov.ru/";
const corporateSite = process.env.MEDIA_CORPORATE_SITE || "https://corp.timurgromov.ru/";
const aeza = "https://media.89-22-227-133.sslip.io:8443/";
const backup = "https://calcul.timurgromov.ru/site-media/";
const mode = process.env.MEDIA_TEST_MODE || "failure";
const browserName = process.env.MEDIA_TEST_BROWSER || "chromium";
const engines = { chromium, webkit };
if (!["normal", "failure", "stall"].includes(mode) || !engines[browserName]) {
  throw new Error("Use MEDIA_TEST_MODE=normal|failure|stall and MEDIA_TEST_BROWSER=chromium|webkit");
}

const checks = [
  ["wedding music", site, ".wedding-live-music__play", "[data-wedding-music-showreel] video", "live-music-showreel.mp4"],
  ["wedding case", site, 'a[href="#popup:ozero-komo"]:visible', "#clean-showreel-popup.is-open video", "KomoRF26.mp4"],
  ["wedding case preview", site, null, '#rec862347176 video.case-preview-native-video', "demo_komoRF28.mp4"],
  ["materials webinar", new URL("materials/", site).href, '.tn-atom__video-play-link:visible', "#rec861962232 video, #rec862050095 video", "materials_webinar_online_razbor_20260707_browser.mp4"],
  ["materials advice", new URL("materials/", site).href, 'a[href="#popup:video-soveti-1"]:visible', "#rec893268655 video", "materials_popup_1_20260617.mp4"],
  ["jubilee case", new URL("yubiley/", site).href, ".video-wrapper .play-button", ".video-wrapper video", "timur-on-stage.mp4"],
  ["jubilee music", new URL("yubiley/", site).href, "[data-music-showreel] .music-program__play", "[data-music-showreel] video", "live-music-showreel.mp4"],
  ...["", "novogodniy-korporativ/", "portfolio/", "portfolio/novogodniy-korporativ/"].map(path => [
    `corporate ${path || "/"}`, new URL(path, corporateSite).href, ".video-wrapper .play-button", ".video-wrapper video", "timur-on-stage.mp4",
  ]),
  ["corporate music", corporateSite, "[data-music-showreel] .music-program__play", "[data-music-showreel] video", "live-music-showreel.mp4"],
];
const selection = process.env.MEDIA_TEST_CASES?.split(",") || [];
const active = selection.length ? checks.filter(([label]) => selection.includes(label)) : checks;
if (active.length === 0) throw new Error("No matching media scenarios");

const browser = await engines[browserName].launch();
let failures = 0;
try {
  for (const [label, url, button, video, file] of active) {
    const page = await browser.newPage(browserName === "webkit" ? devices["iPhone 13"] : { viewport: { width: 1440, height: 900 } });
    const pending = [];
    let interrupted = 0;
    try {
      if (mode !== "normal") {
        await page.route(aeza + file, route => {
          interrupted += 1;
          if (mode === "failure") return route.abort("connectionfailed");
          pending.push(route);
        });
      }
      await page.goto(url, { waitUntil: "domcontentloaded", timeout: 25000 });
      const action = page.locator(button || video).first();
      if (button) await action.click({ timeout: 10000 });
      else await action.scrollIntoViewIfNeeded({ timeout: 10000 });
      const started = await page.waitForFunction(({ video, primary, reserve, mode }) => {
        const match = [...document.querySelectorAll(video)].find(element =>
          (mode === "normal" ? [primary, reserve].includes(element.currentSrc) : element.currentSrc === reserve) &&
          element.videoWidth > 0 && !element.paused && element.currentTime > 0.3);
        return match && { source: match.currentSrc, seconds: match.currentTime };
      }, { video, primary: aeza + file, reserve: backup + file, mode }, { timeout: 30000 });
      if (mode !== "normal" && interrupted === 0) throw new Error("Aeza was never attempted");
      console.log(JSON.stringify({ label, browserName, mode, ...(await started.jsonValue()), interrupted }));
    } catch (error) {
      failures += 1;
      const state = await page.locator(video).evaluateAll(elements => elements.map(element => ({
        source: element.currentSrc, time: element.currentTime, ready: element.readyState,
        error: element.error?.message, paused: element.paused,
      }))).catch(() => []);
      console.error(JSON.stringify({ label, browserName, mode, interrupted, state, error: error.message.split("\n")[0] }));
    } finally {
      await Promise.allSettled(pending.map(route => route.abort()));
      await page.close();
    }
  }
} finally {
  await browser.close();
}
if (failures) process.exitCode = 1;
