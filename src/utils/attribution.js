/**
 * Lead source attribution.
 *
 * On first load we save where the visitor came from (UTM params, referrer,
 * landing page). The lead form sends this along with each submission so
 * Carolina can see which channel (Instagram, Google, TikTok...) sent the lead,
 * even if the visitor browsed a few pages before filling the form.
 *
 * First touch wins for the session; a new visit with UTM params overwrites it.
 */
const KEY = "csc_attribution";
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];

function readStore() {
  try {
    return JSON.parse(window.sessionStorage.getItem(KEY) || "null");
  } catch {
    return null;
  }
}

function writeStore(data) {
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    /* storage blocked: attribution still works for the current page */
  }
}

function fromCurrentPage() {
  const params = new URLSearchParams(window.location.search);
  const data = {};
  UTM_KEYS.forEach((k) => {
    const v = params.get(k);
    if (v) data[k] = v.slice(0, 200);
  });
  // Meta / Google / TikTok click ids also tell us the channel
  if (params.get("fbclid")) data.click_id = "fbclid";
  if (params.get("gclid")) data.click_id = "gclid";
  if (params.get("ttclid")) data.click_id = "ttclid";
  data.referrer = document.referrer && !document.referrer.includes(window.location.host)
    ? document.referrer.slice(0, 300)
    : "";
  data.landing_page = window.location.pathname + window.location.search;
  return data;
}

/** Call once on app load. */
export function captureAttribution() {
  if (typeof window === "undefined") return;
  const current = fromCurrentPage();
  const hasUtm = UTM_KEYS.some((k) => current[k]);
  if (!readStore() || hasUtm) writeStore(current);
}

/** Returns the saved attribution (or the current page's if nothing saved). */
export function getAttribution() {
  if (typeof window === "undefined") return {};
  return readStore() || fromCurrentPage();
}
