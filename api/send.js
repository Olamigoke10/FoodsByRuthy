/* global process */
import { GUEST_OPTIONS, SITE, TIME_SLOTS, formatTime, guestLabel, isClosedOn } from "../src/data/site.js";

const TOPICS = {
  general: "General question",
  reservation: "Reservation help",
  event: "Private event or catering",
  feedback: "Feedback",
};

const reply = (status, body) => Response.json(body, { status });

const line = (value, max = 200) =>
  typeof value === "string" ? value.replace(/\s+/g, " ").trim().slice(0, max) : "";
const paragraph = (value) => (typeof value === "string" ? value.trim().slice(0, 5000) : "");

const isDate = (iso) => {
  const d = new Date(`${iso}T12:00:00Z`);
  return /^\d{4}-\d{2}-\d{2}$/.test(iso) && !Number.isNaN(d.getTime()) && d.toISOString().startsWith(iso);
};
const todayAtRestaurant = () => new Date().toLocaleDateString("en-CA", { timeZone: SITE.timeZone });

/** Returns { subject, text } for a valid submission, or null. */
const buildMessage = (data, name, email, phone) => {
  if (data.type === "booking") {
    const { date, time, guests } = data;
    const valid =
      phone &&
      isDate(date) &&
      date >= todayAtRestaurant() &&
      !isClosedOn(date) &&
      TIME_SLOTS.includes(time) &&
      GUEST_OPTIONS.includes(guests);
    if (!valid) return null;

    const day = new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", {
      timeZone: "UTC",
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
    return {
      subject: `Booking request: ${name}, ${guestLabel(guests)}, ${day}, ${formatTime(time)}`,
      text: [
        `Date: ${day}`,
        `Time: ${formatTime(time)}`,
        `Guests: ${guestLabel(guests)}`,
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        "",
        `Special requests: ${paragraph(data.notes) || "None"}`,
        "",
        "This table is not confirmed yet. Reply to this email to reach the guest.",
      ].join("\n"),
    };
  }

  if (data.type === "contact") {
    const message = paragraph(data.message);
    if (!message || !Object.hasOwn(TOPICS, data.topic)) return null;
    return {
      subject: `Website message: ${TOPICS[data.topic]}, from ${name}`,
      text: [`Name: ${name}`, `Email: ${email}`, `Phone: ${phone || "Not given"}`, "", message].join("\n"),
    };
  }

  return null;
};

export async function POST(request) {
  let data;
  try {
    data = await request.json();
  } catch {
    data = null;
  }
  if (!data || typeof data !== "object") return reply(400, { error: "invalid" });

  // Hidden field that people never see; bots that fill it get a quiet success.
  if (data.website) return reply(200, { ok: true });

  const name = line(data.name);
  const email = line(data.email);
  const message =
    name && /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)
      ? buildMessage(data, name, email, line(data.phone, 50))
      : null;
  if (!message) return reply(400, { error: "invalid" });

  const { RESEND_API_KEY, MAIL_TO, MAIL_FROM } = process.env;
  if (!RESEND_API_KEY || !MAIL_TO) {
    console.error("Set RESEND_API_KEY and MAIL_TO in the Vercel project settings.");
    return reply(503, { error: "not_configured" });
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: MAIL_FROM || "FoodsByRuthy <onboarding@resend.dev>",
        to: [MAIL_TO],
        reply_to: email,
        ...message,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.error("Resend rejected the email:", res.status, await res.text());
      return reply(502, { error: "send_failed" });
    }
  } catch (error) {
    console.error("Could not reach Resend:", error.message);
    return reply(502, { error: "send_failed" });
  }
  return reply(200, { ok: true });
}
