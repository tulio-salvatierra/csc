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
export const BOOKING_PROVIDER = "SalonBiz";

export const BOOKING_LINK =
  "https://book.salonbiz.com/widget/#/welcome?comToken=c1185t201404101626pu568R8C68u8RJ4Pz98Mr";
