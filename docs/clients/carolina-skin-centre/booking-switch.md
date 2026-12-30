# Switching the booking software

1. In `src/constants/booking.js`, change `BOOKING_PROVIDER` (the name shown in copy) and `BOOKING_LINK` (the new link).
2. Run `npm run build`, then `grep -ril "<old provider name>" dist`. It should print nothing.
3. On the preview, tap "Book Your Experience" on a phone. Check that the right business, services, prices and times appear. Don't complete a real appointment.
4. The HydraFacial FAQs say price and appointment length are shown when booking online. Check that this is still true in the new system.
5. Merge on the day the new system starts taking bookings.
6. Same day, change the booking link on the Google Business Profile and in the Booking row of `offsite-mentions.md`.
