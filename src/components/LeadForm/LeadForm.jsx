import { useState } from "react";
import { EMAIL, TELEPHONE, PHONE_DISPLAY } from "../../constants";
import { getAttribution } from "../../utils/attribution";
import { pushLeadSubmit } from "../../utils/gtm";

/**
 * Lead intake form. Submissions go to Carolina's inbox via FormSubmit
 * (free, no account). The very first submission makes FormSubmit send a
 * one-time "Activate form" email to that inbox; nothing is delivered until
 * it is clicked. See docs/clients/carolina-skin-centre/lead-form.md.
 */
const ENDPOINT = `https://formsubmit.co/ajax/${EMAIL}`;

const LEAD_SOURCES = [
  "Instagram",
  "Facebook",
  "TikTok",
  "Google",
  "Referral",
  "Other",
];

const inputClass =
  "w-full rounded-xl border border-black/15 bg-white/80 px-4 py-3 text-base text-neutral-900 placeholder:text-neutral-500 focus:border-neutral-900 focus:outline-none focus:ring-1 focus:ring-neutral-900";

export default function LeadForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [source, setSource] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);

    // Honeypot: real people never see or fill this field
    if (fd.get("company_website")) {
      setStatus("sent");
      return;
    }

    const attribution = getAttribution();
    const payload = {
      _subject: `New website lead: ${fd.get("first_name")} ${fd.get("last_name")} (${fd.get("lead_source")})`,
      _template: "table",
      _captcha: "false",
      first_name: fd.get("first_name"),
      last_name: fd.get("last_name"),
      email: fd.get("email"),
      phone: fd.get("phone"),
      message: fd.get("message"),
      "How did you find us?": fd.get("lead_source"),
      "Other (details)": fd.get("lead_source_other") || "",
      utm_source: attribution.utm_source || "",
      utm_medium: attribution.utm_medium || "",
      utm_campaign: attribution.utm_campaign || "",
      utm_content: attribution.utm_content || "",
      utm_term: attribution.utm_term || "",
      click_id: attribution.click_id || "",
      referrer: attribution.referrer || "(direct)",
      landing_page: attribution.landing_page || "",
      submitted_from: window.location.pathname,
      _replyto: fd.get("email"),
    };

    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      pushLeadSubmit({
        lead_source: fd.get("lead_source"),
        utm_source: payload.utm_source,
        utm_medium: payload.utm_medium,
        utm_campaign: payload.utm_campaign,
        referrer: payload.referrer,
      });
      form.reset();
      setSource("");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-2xl bg-white/70 p-8 text-left" role="status">
        <h3>Thank you!</h3>
        <p className="!text-lg text-neutral-700">
          Carolina received your message and will get back to you soon.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="text-left" aria-labelledby="lead-form-title">
      <h3 id="lead-form-title" className="mb-2">Send a message</h3>
      <p className="!text-lg text-neutral-700 mb-6">
        Tell Carolina about your skin goals and she&rsquo;ll get back to you.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="sr-only">First name</span>
          <input name="first_name" required autoComplete="given-name" placeholder="First name *" className={inputClass} />
        </label>
        <label className="block">
          <span className="sr-only">Last name</span>
          <input name="last_name" required autoComplete="family-name" placeholder="Last name *" className={inputClass} />
        </label>
        <label className="block">
          <span className="sr-only">Email</span>
          <input name="email" type="email" required autoComplete="email" placeholder="Email *" className={inputClass} />
        </label>
        <label className="block">
          <span className="sr-only">Phone</span>
          <input name="phone" type="tel" autoComplete="tel" placeholder="Phone" className={inputClass} />
        </label>
        <label className="block sm:col-span-2">
          <span className="sr-only">Message</span>
          <textarea name="message" rows={4} placeholder="Message" className={inputClass} />
        </label>
      </div>

      <fieldset className="mt-6">
        <legend className="mb-3 text-base font-medium text-neutral-900">How did you find us? *</legend>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {LEAD_SOURCES.map((opt) => (
            <label
              key={opt}
              className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-sm transition-colors ${
                source === opt ? "border-neutral-900 bg-white" : "border-black/15 bg-white/60 hover:bg-white"
              }`}
            >
              <input
                type="radio"
                name="lead_source"
                value={opt}
                required
                checked={source === opt}
                onChange={() => setSource(opt)}
                className="accent-neutral-900"
              />
              {opt}
            </label>
          ))}
        </div>
        {source === "Other" && (
          <input
            name="lead_source_other"
            placeholder="Tell us where (optional)"
            className={`${inputClass} mt-3`}
          />
        )}
      </fieldset>

      {/* Honeypot (hidden from people and screen readers) */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
        <label>
          Leave this empty
          <input name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 w-full rounded-full bg-neutral-900 px-6 py-3 text-base uppercase tracking-widest text-white transition-opacity hover:opacity-85 disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Submit"}
      </button>

      {status === "error" && (
        <p className="!text-base mt-4 text-red-700" role="alert">
          Something went wrong. Please call or text{" "}
          <a href={TELEPHONE} className="underline">{PHONE_DISPLAY}</a> or email {EMAIL}.
        </p>
      )}
    </form>
  );
}
