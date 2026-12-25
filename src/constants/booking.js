/**
 * Online booking: the ONE place to change when the booking software changes.
 *
 * Every "Book Your Experience" button, the FAQs and service copy, the
 * ReserveAction schema and llms.txt / llms-full.txt read these two values.
 * The text files use {{BOOKING_PROVIDER}} and {{BOOKING_LINK}}, which
 * scripts/prerender-meta.mjs fills in at build time.
 *
 * Steps for a switch: docs/clients/carolina-skin-centre/booking-switch.md
 */
export const BOOKING_PROVIDER = "Mangomint";

export const BOOKING_LINK = "https://booking.mangomint.com/941038";

/**
 * Mangomint's own booking script (src/utils/mangomint.js loads it). It opens
 * links to BOOKING_LINK in a pop-up on desktop. If it can't load, the buttons
 * still work as plain links. Remove these two and the loader when changing to
 * other booking software.
 */
export const MANGOMINT_COMPANY_ID = 941038;

export const MANGOMINT_SCRIPT_SRC = "https://booking.mangomint.com/app.js";
