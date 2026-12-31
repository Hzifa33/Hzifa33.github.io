import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SRC_ROOT = path.resolve(__dirname, '..');
const SITE_ROOT = path.resolve(SRC_ROOT, '..');

function setupDomGlobals(lang) {
  const pathname = lang === 'ar' ? '/ar/' : lang === 'es' ? '/es/' : '/';
  globalThis.window = {
    location: { pathname, search: '', hash: '', protocol: 'https:', hostname: 'hzifa33.com' },
    matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {} }),
    addEventListener() {},
    removeEventListener() {},
    scrollY: 0,
    innerHeight: 800,
    history: { pushState() {}, replaceState() {} },
    requestAnimationFrame: () => 0,
    cancelAnimationFrame() {},
    sessionStorage: { getItem: () => null, setItem() {}, removeItem() {} },
    setTimeout,
    clearTimeout,
    setInterval,
    clearInterval
  };
  globalThis.document = {
    documentElement: {
      lang,
      dir: lang === 'ar' ? 'rtl' : 'ltr',
      classList: { contains: () => false, toggle() {}, add() {}, remove() {} },
      scrollHeight: 3000
    },
    body: { style: {} },
    title: '',
    querySelector: () => null,
    getElementById: () => null,
    addEventListener() {},
    removeEventListener() {}
  };
  globalThis.localStorage = { getItem: () => null, setItem() {} };
}

/**
 * Make pre-rendered Framer Motion markup immediately visible (opacity:1, no initial offset)
 * so first paint (FCP/LCP) and non-JS crawlers/AI agents see 100% visible content at 0ms.
 * Also strips React 19's hoisted duplicate <link rel="preload"> inside <div id="root">
 * (which is already declared cleanly in <head>).
 */
function normalizeStaticVisibility(html) {
  return html
    .replace(/^<link\s+rel="preload"[^>]*\/>/i, '')
    .replace(/opacity:\s*0(?=[;"])/g, 'opacity:1')
    .replace(/transform:\s*translateY\([^)]+\)(?:\s*translateZ\(0\))?/g, 'transform:none')
    .replace(/transform:\s*translateX\([^)]+\)(?:\s*translateZ\(0\))?/g, 'transform:none')
    .replace(/transform:\s*scaleX\(0\)(?:\s*translateZ\(0\))?/g, 'transform:none');
}

const TARGETS = [
  { lang: 'en', file: path.join(SITE_ROOT, 'index.html') },
  { lang: 'ar', file: path.join(SITE_ROOT, 'ar', 'index.html') },
  { lang: 'es', file: path.join(SITE_ROOT, 'es', 'index.html') }
];

const server = await createServer({
  root: SRC_ROOT,
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error'
});

try {
  const { App } = await server.ssrLoadModule('/src/App.tsx');
  const markerRx = /<!-- PRERENDER_START -->[\s\S]*?<!-- PRERENDER_END -->/;

  for (const { lang, file } of TARGETS) {
    setupDomGlobals(lang);
    const rawMarkup = renderToStaticMarkup(React.createElement(App));
    const visibleMarkup = normalizeStaticVisibility(rawMarkup);

    const template = fs.readFileSync(file, 'utf-8');
    if (!markerRx.test(template)) {
      throw new Error(`Missing PRERENDER markers in ${file}`);
    }
    const updated = template.replace(
      markerRx,
      `<!-- PRERENDER_START -->${visibleMarkup}<!-- PRERENDER_END -->`
    );
    fs.writeFileSync(file, updated, 'utf-8');
    console.log(`Prerendered ${path.relative(SITE_ROOT, file)} (${(visibleMarkup.length / 1024).toFixed(1)} kB HTML)`);
  }
} finally {
  await server.close();
}
