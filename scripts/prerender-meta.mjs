/**
 * Post-build: write a copy of dist/index.html for each service route with the
 * route's own <title>, description, canonical and social tags.
 *
 * Why: this is a client-rendered SPA, so before this step every URL returned
 * the homepage HTML (canonical pointing at "/") until JavaScript ran. Vercel
 * serves a matching static file before applying the catch-all rewrite, so
 * /services/hydrafacial-midland-tx now gets dist/services/hydrafacial-midland-tx/index.html.
 *
 * Each page also gets its full body HTML, rendered at build time from
 * src/entry-server.jsx (built to dist-ssr/ by `npm run build`). Before this,
 * every URL's <body> was an empty <div id="root"> until JavaScript ran, so
 * Google saw 9 identical blank pages and left most of them "Discovered,
 * currently not indexed". The React app still boots normally and replaces
 * this markup. Head values come from src/data/seoMeta.js, the same source the
 * client-side SEO component uses.
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { SITE_URL, SERVICE_SEO, PAGE_SEO } from "../src/data/seoMeta.js";
import { ARTICLES } from "../src/data/articles.js";
import { BOOKING_PROVIDER, BOOKING_LINK } from "../src/constants/booking.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const distDir = join(root, "dist");
const template = readFileSync(join(distDir, "index.html"), "utf8");
const { render } = await import(join(root, "dist-ssr", "entry-server.js"));

const EMPTY_ROOT = '<div id="root"></div>';
if (!template.includes(EMPTY_ROOT)) {
  throw new Error('prerender-meta: could not find <div id="root"></div> in index.html');
}

/** Put the route's server-rendered markup inside <div id="root">. */
function withBody(html, route) {
  const body = render(route);
  if (body.length < 200) {
    throw new Error(`prerender-meta: ${route} rendered only ${body.length} characters`);
  }
  return html.replace(EMPTY_ROOT, `<div id="root">${body}</div>`);
}

const escapeAttr = (value) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function setTag(html, pattern, replacement, label, route) {
  if (!pattern.test(html)) {
    throw new Error(`prerender-meta: could not find ${label} in index.html (route ${route})`);
  }
  return html.replace(pattern, replacement);
}

function renderRoute(route, { title, description }) {
  const url = `${SITE_URL}${route}`;
  const t = escapeAttr(title);
  const d = escapeAttr(description);
  let html = template;
  html = setTag(html, /<title>[\s\S]*?<\/title>/, `<title>${t}</title>`, "<title>", route);
  html = setTag(html, /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/, `<meta name="description" content="${d}" />`, "meta description", route);
  html = setTag(html, /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${t}" />`, "og:title", route);
  html = setTag(html, /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${d}" />`, "og:description", route);
  html = setTag(html, /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${url}" />`, "og:url", route);
  html = setTag(html, /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${t}" />`, "twitter:title", route);
  html = setTag(html, /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${d}" />`, "twitter:description", route);
  html = setTag(html, /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}" />`, "canonical", route);

  html = withBody(html, route);

  const outDir = join(distDir, route.replace(/^\//, ""));
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "index.html"), html);
  console.log(`prerender-meta: ${route} -> ${title}`);
}

const routes = {
  ...PAGE_SEO,
  ...Object.fromEntries(
    Object.entries(SERVICE_SEO).map(([slug, meta]) => [`/services/${slug}`, meta])
  ),
  ...Object.fromEntries(
    ARTICLES.map((a) => [`/blog/${a.slug}`, { title: a.seoTitle, description: a.description }])
  ),
};

for (const [route, meta] of Object.entries(routes)) renderRoute(route, meta);

// Homepage: dist/index.html already has the homepage head tags; add its body.
// Written after the loop because the loop uses the empty template.
writeFileSync(join(distDir, "index.html"), withBody(template, "/"));
console.log("prerender-meta: / body rendered");

/**
 * Text files for AI assistants: fill in the booking provider and link from
 * src/constants/booking.js, so they can never disagree with the buttons.
 */
for (const file of ["llms.txt", ".well-known/llms.txt", "llms-full.txt"]) {
  const path = join(distDir, file);
  const text = readFileSync(path, "utf8")
    .replaceAll("{{BOOKING_PROVIDER}}", BOOKING_PROVIDER)
    .replaceAll("{{BOOKING_LINK}}", BOOKING_LINK);
  if (text.includes("{{")) throw new Error(`prerender-meta: unfilled placeholder in ${file}`);
  writeFileSync(path, text);
  console.log(`prerender-meta: ${file} booking details filled in`);
}

/**
 * 404 page. With no catch-all rewrite in vercel.json, Vercel answers any URL
 * that has no file with dist/404.html and a real 404 status. Before this,
 * every unknown URL returned the homepage with a 200, which Google reports as
 * "Soft 404". The React app still boots here and shows the NotFound page.
 */
{
  let html = template;
  html = setTag(html, /<title>[\s\S]*?<\/title>/, `<title>Page not found | Carolina Skin Centre</title>`, "<title>", "404");
  html = setTag(html, /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/, `<meta name="robots" content="noindex" />`, "meta robots", "404");
  html = setTag(html, /<meta\s+name="googlebot"\s+content="[^"]*"\s*\/?>/, `<meta name="googlebot" content="noindex" />`, "meta googlebot", "404");
  html = withBody(html, "/__not-found__");
  html = setTag(html, /\s*<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/, "", "canonical", "404");
  writeFileSync(join(distDir, "404.html"), html);
  console.log("prerender-meta: 404.html written");
}
