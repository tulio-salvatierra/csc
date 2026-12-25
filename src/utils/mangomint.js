import { MANGOMINT_COMPANY_ID, MANGOMINT_SCRIPT_SRC } from "../constants/booking.js";

/**
 * Load Mangomint's booking script once. The company id has to be set before
 * the script runs.
 */
export function loadMangomint() {
  if (typeof window === "undefined") return;
  window.Mangomint = window.Mangomint || {};
  window.Mangomint.CompanyId = MANGOMINT_COMPANY_ID;

  if (document.querySelector(`script[src="${MANGOMINT_SCRIPT_SRC}"]`)) return;
  const script = document.createElement("script");
  script.src = MANGOMINT_SCRIPT_SRC;
  script.async = true;
  document.head.appendChild(script);
}
