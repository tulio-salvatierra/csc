/**
 * Server entry used only at build time (scripts/prerender-meta.mjs).
 * Renders a route to static HTML so crawlers get real page content in the
 * first response instead of an empty <div id="root">. The browser still boots
 * the normal client app (src/main.jsx), which replaces this markup.
 */
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App.jsx";

export function render(url) {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>
  );
}
