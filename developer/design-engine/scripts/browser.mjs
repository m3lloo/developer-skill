// Browser driver loader: prefers Playwright, falls back to puppeteer-core or puppeteer.
// Playwright is wrapped to the small puppeteer-style surface the Hallmark scripts use.
import { existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const IDLE = new Set(['networkidle0', 'networkidle2']);

class PwPage {
  constructor(browser, opts = {}) {
    this._browser = browser;
    this._opts = { viewport: null, deviceScaleFactor: 1, isMobile: false, hasTouch: false, ...opts };
    this._listeners = [];
    this._media = {};
    this._ready = null;
  }

  async _open() {
    this._ctx = await this._browser.newContext({
      deviceScaleFactor: this._opts.deviceScaleFactor,
      isMobile: this._opts.isMobile,
      hasTouch: this._opts.hasTouch,
      viewport: this._opts.viewport || { width: 1280, height: 720 },
    });
    this._page = await this._ctx.newPage();
    for (const [ev, fn] of this._listeners) this._page.on(ev, fn);
    if (Object.keys(this._media).length) await this._page.emulateMedia(this._media);
  }

  async _init() { if (!this._ready) this._ready = this._open(); return this._ready; }

  async _rebuild() {
    const old = this._ctx;
    this._ready = this._open();
    await this._ready;
    await old.close().catch(() => {});
  }

  on(ev, fn) { this._listeners.push([ev, fn]); if (this._page) this._page.on(ev, fn); return this; }

  async emulateMediaFeatures(list) {
    await this._init();
    for (const { name, value } of list || []) {
      if (name === 'prefers-reduced-motion') this._media.reducedMotion = value;
      if (name === 'prefers-color-scheme') this._media.colorScheme = value;
    }
    await this._page.emulateMedia(this._media);
  }

  async setViewport({ width, height, deviceScaleFactor = 1, isMobile = false, hasTouch = false }) {
    await this._init();
    const o = this._opts;
    if (deviceScaleFactor !== o.deviceScaleFactor || isMobile !== o.isMobile || hasTouch !== o.hasTouch) {
      Object.assign(o, { deviceScaleFactor, isMobile, hasTouch, viewport: { width, height } });
      await this._rebuild();
    } else {
      o.viewport = { width, height };
      await this._page.setViewportSize({ width, height });
    }
  }

  async goto(url, opts = {}) {
    await this._init();
    const waitUntil = IDLE.has(opts.waitUntil) ? 'networkidle' : opts.waitUntil;
    return this._page.goto(url, { ...opts, waitUntil });
  }

  async screenshot(opts = {}) {
    await this._init();
    const { captureBeyondViewport, ...rest } = opts;
    return this._page.screenshot(rest);
  }

  // Puppeteer passes many arguments to the page function; Playwright takes one.
  async evaluate(fn, ...args) {
    await this._init();
    if (args.length < 2 || typeof fn !== 'function') return this._page.evaluate(fn, args[0]);
    return this._page.evaluate(([src, list]) => (0, eval)(`(${src})`)(...list), [fn.toString(), args]);
  }

  async close() { if (this._ctx) await this._ctx.close().catch(() => {}); }
}

// Everything not overridden is forwarded to the real Playwright page.
// `keyboard` and `mouse` are objects, so they are read from the live page.
const LIVE = new Set(['keyboard', 'mouse']);
const wrapPage = (p) => new Proxy(p, {
  get(t, k) {
    if (typeof k !== 'string' || k === 'then') return undefined;
    if (LIVE.has(k)) return t._page ? t._page[k] : undefined;
    if (k in t) { const v = t[k]; return typeof v === 'function' ? v.bind(t) : v; }
    return async (...a) => { await t._init(); const v = t._page[k]; return typeof v === 'function' ? v.apply(t._page, a) : v; };
  },
});

function adapt(pw) {
  const { chromium } = pw;
  return {
    isPlaywright: true,
    executablePath: () => chromium.executablePath(),
    async launch({ headless = true, executablePath } = {}) {
      const own = existsSync(chromium.executablePath());
      const exe = process.env.CHROME_PATH || (own ? undefined : executablePath);
      const browser = await chromium.launch({ headless, ...(exe ? { executablePath: exe } : {}) });
      return {
        async newPage() { const p = new PwPage(browser); await p._init(); return wrapPage(p); },
        close: () => browser.close(),
      };
    },
    async connect({ browserURL }) {
      const browser = await chromium.connectOverCDP(browserURL);
      return {
        async pages() { return browser.contexts().flatMap((c) => c.pages()); },
        disconnect: () => browser.close(),
      };
    },
  };
}

async function importFrom(roots, names) {
  for (const root of roots) {
    for (const name of names) {
      try {
        const resolved = createRequire(join(root, 'noop.js')).resolve(name);
        const mod = await import(pathToFileURL(resolved).href);
        return mod.default && (mod.default.chromium || mod.default.launch) ? mod.default : mod;
      } catch {}
    }
  }
  return null;
}

export async function loadBrowserDriver(roots) {
  const all = [...roots];
  try {
    const { execSync } = await import('node:child_process');
    const g = execSync('npm root -g', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    if (g) all.push(dirname(g));
  } catch {}
  const pw = await importFrom(all, ['playwright', 'playwright-core']);
  if (pw && pw.chromium) return adapt(pw);
  const pup = await importFrom(all, ['puppeteer-core', 'puppeteer']);
  return pup && typeof pup.launch === 'function' ? pup : null;
}

export const NO_DRIVER = 'needs playwright (preferred), puppeteer-core or puppeteer, found locally, globally or via HALLMARK_PUPPETEER; for Playwright run `npx playwright install chromium`';
