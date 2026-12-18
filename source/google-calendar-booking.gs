/**
 * StrideUp bookings: a small web app that runs in the team.strideup@gmail.com Google account.
 * It is not part of the website files. It is pasted into script.google.com (steps in source/README.md).
 *
 * What it does
 *  - GET  ?taken=1        tells the booking card which times are already busy in the Google Calendar,
 *                         so visitors only see free times. Only times are shared, never event names.
 *  - GET  ?booking=CODE   the booking behind a Reschedule or Cancel link, for the change page on the site.
 *  - POST (a booking)     checks the time is still free, puts the call in the Google Calendar with its own
 *                         Google Meet link, sends the visitor a calendar invite and a "You're booked" email
 *                         with Reschedule and Cancel links, and emails StrideUp the booking.
 *  - POST action "move"   moves a booked call to a new free time.
 *  - POST action "cancel" cancels a booked call.
 *
 * Keep DAYS, TIMES, CLOSED, WEEKS_AHEAD and LENGTH the same as BOOKING at the top of source/menu-and-forms.js.
 * Needs the Google Calendar API service (it is listed in appsscript.json).
 */
const OWNER = "team.strideup@gmail.com";
const SITE = "https://arushkadam.github.io/common-grower/book.html";   // where the Reschedule and Cancel links go
const TZ = "America/Los_Angeles";
const DAYS = [1, 2, 3, 4, 5];                                            // 0 Sunday ... 6 Saturday
const TIMES = ["9:00am", "10:00am", "11:30am", "1:00pm", "2:30pm", "4:00pm"];
const CLOSED = ["2026-12-25", "2027-01-01"];
const WEEKS_AHEAD = 8;
const LENGTH = 30;                                                       // minutes
const MAX_PER_DAY = 30;                                                  // bookings a day, against spam
const MAX_PER_EMAIL = 3;                                                 // bookings per visitor email in 6 hours

// ---- times ----
const hm = (t) => { let [, h, m, ap] = t.match(/(\d+):(\d+)(am|pm)/); h = (+h % 12) + (ap === "pm" ? 12 : 0); return ("0" + h).slice(-2) + ":" + m; };
const at = (ymd, t) => Utilities.parseDate(ymd + " " + hm(t), TZ, "yyyy-MM-dd HH:mm");
const fmt = (d, p) => Utilities.formatDate(d, TZ, p);
const clockOf = (d) => fmt(d, "h:mma").toLowerCase();                   // "9:00am"
const keyOf = (d) => fmt(d, "yyyy-MM-dd") + " " + clockOf(d);           // "2026-12-18 9:00am"
const whenOf = (s, e) => fmt(s, "EEEE, MMMM d, yyyy") + ", " + clockOf(s) + " – " + clockOf(e) + " Pacific time";
const shortOf = (s) => fmt(s, "EEE, MMM d") + " at " + clockOf(s);
// every bookable slot from tomorrow (Pacific time) to WEEKS_AHEAD weeks out: [{ key: "2026-12-18 10:00am", start, end }]
function slots() {
  const list = [], now = new Date(), first = at(fmt(now, "yyyy-MM-dd"), "12:00pm");
  for (let i = 1; i <= WEEKS_AHEAD * 7; i++) {
    const noon = new Date(first.getTime() + i * 864e5), ymd = fmt(noon, "yyyy-MM-dd"), wd = +fmt(noon, "u") % 7;
    if (!DAYS.includes(wd) || CLOSED.includes(ymd)) continue;
    TIMES.forEach((t) => { const s = at(ymd, t); list.push({ key: ymd + " " + t, start: s, end: new Date(s.getTime() + LENGTH * 6e4) }); });
  }
  return list;
}
function busy(from, to) {
  const r = Calendar.Freebusy.query({ timeMin: from.toISOString(), timeMax: to.toISOString(), timeZone: TZ, items: [{ id: "primary" }] });
  return (r.calendars.primary.busy || []).map((b) => [new Date(b.start).getTime(), new Date(b.end).getTime()]);
}
const clash = (s, b) => b.some(([a, z]) => s.start.getTime() < z && s.end.getTime() > a);
// is anything other than the call being moved in the way of this slot?
function blocked(slot, ownId) {
  const r = Calendar.Events.list("primary", { timeMin: slot.start.toISOString(), timeMax: slot.end.toISOString(), singleEvents: true, maxResults: 50 });
  return (r.items || []).some((ev) => ev.id !== ownId && ev.status !== "cancelled" && ev.transparency !== "transparent" && ev.start.dateTime);
}
const out = (o) => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const isEmail = (s) => /^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(s);

// ---- the booking behind a Reschedule or Cancel link ----
function findBooking(code) {
  if (!/^[a-f0-9]{32}$/.test(String(code || ""))) return null;
  const r = Calendar.Events.list("primary", { privateExtendedProperty: "booking=" + code, singleEvents: true, maxResults: 1 });
  const ev = (r.items || [])[0];
  if (!ev || ev.status === "cancelled") return null;
  const p = ev.extendedProperties.private;
  return { ev, start: new Date(ev.start.dateTime), end: new Date(ev.end.dateTime), name: p.name || "", email: p.email || "", business: p.business || "" };
}
const changeLink = (code) => SITE + "?booking=" + code;

// ---- emails to the visitor ----
function mailVisitor(to, subject, first, lines, meet, code) {
  const link = code ? changeLink(code) : "";
  const text = "Hi " + first + ",\n\n" + lines.join("\n\n") + "\n" + (meet ? "\nGoogle Meet: " + meet + "\n" : "") +
    (code ? "\nNeed a different time? Reschedule or cancel here: " + link + "\nOr just reply to this email.\n" : "") + "\nStrideUp";
  const btn = (href, label, dark) => '<a href="' + esc(href) + '" style="display:inline-block;margin:0 8px 8px 0;padding:12px 20px;border-radius:10px;text-decoration:none;' +
    (dark ? "background:#1B1E22;color:#fff" : "background:#F0F2F3;color:#1B1E22") + '">' + label + "</a>";
  const html = '<div style="font-family:Arial,sans-serif;font-size:16px;line-height:1.5;color:#1B1E22">' +
    "<p>Hi " + esc(first) + ",</p>" + lines.map((l, i) => i === 1 ? '<p style="background:#F0F2F3;border-radius:12px;padding:14px 16px">' + esc(l).replace(/\n/g, "<br>") + "</p>" : "<p>" + esc(l) + "</p>").join("") +
    (meet ? "<p>" + btn(meet, "Join the call", true) + "</p>" : "") +
    (code ? "<p>Need a different time?</p><p>" + btn(link, "Reschedule") + btn(link + "&cancel=1", "Cancel") + "</p><p>Or just reply to this email.</p>" : "") +
    "<p>StrideUp</p></div>";
  MailApp.sendEmail({ to, replyTo: OWNER, name: "StrideUp", subject, body: text, htmlBody: html });
}

function doGet(e) {
  const q = (e && e.parameter) || {};
  if (q.booking) {
    const b = findBooking(q.booking);
    if (!b || b.start.getTime() < Date.now()) return out({ found: false });
    return out({ found: true, slot: keyOf(b.start), first: b.name.split(" ")[0], business: b.business, meet: b.ev.hangoutLink || "" });
  }
  // which times are taken
  const all = slots();
  if (!all.length) return out({ taken: [] });
  const b = busy(all[0].start, all[all.length - 1].end);
  return out({ taken: all.filter((s) => clash(s, b)).map((s) => s.key) });
}

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return out({ success: false, message: "Bad request" }); }
  if (d.botcheck) return out({ success: false, message: "Bad request" });
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    if (d.action === "move" || d.action === "cancel") return change(d);
    return book(d);
  } finally {
    lock.releaseLock();
  }
}

// ---- a new booking ----
function book(d) {
  const name = String(d.name || "").trim().slice(0, 100), email = String(d.email || "").trim().slice(0, 150);
  const business = String(d.business || "").trim().slice(0, 150);
  if (!name || !business || !isEmail(email)) return out({ success: false, message: "Missing details" });
  const guests = String(d.guests || "").split(/[\s,;]+/).filter(isEmail).slice(0, 3);
  const slot = slots().find((s) => s.key === d.slot);
  if (!slot) return out({ success: false, taken: true, message: "That time can no longer be booked." });

  // limits against spam
  const cache = CacheService.getScriptCache(), dayKey = "day-" + fmt(new Date(), "yyyy-MM-dd"), mailKey = "mail-" + email.toLowerCase();
  if (+(cache.get(dayKey) || 0) >= MAX_PER_DAY || +(cache.get(mailKey) || 0) >= MAX_PER_EMAIL) return out({ success: false, message: "Too many bookings" });
  if (clash(slot, busy(slot.start, slot.end))) return out({ success: false, taken: true, message: "That time was just taken." });

  const when = whenOf(slot.start, slot.end), code = Utilities.getUuid().replace(/-/g, "");
  const answers = [["Time", when], ["Name", name], ["Email", email], ["Business", business], ["Where", d.where], ["Website", d.website],
    ["Services", d.services], ["Help with", d.message], ["Guests", guests.join(", ")]].filter(([, v]) => v && String(v).trim());
  const text = answers.map(([k, v]) => k + ": " + String(v).trim().slice(0, 2000)).join("\n");

  // the call in the Google Calendar, with its own Meet link; Google emails the visitor (and guests) the invite
  const ev = Calendar.Events.insert({
    summary: "Free consultation: " + name + " (" + business + ")",
    description: text + "\n\nReschedule or cancel: " + changeLink(code),
    start: { dateTime: slot.start.toISOString(), timeZone: TZ },
    end: { dateTime: slot.end.toISOString(), timeZone: TZ },
    attendees: [{ email: email, displayName: name }].concat(guests.map((g) => ({ email: g }))),
    conferenceData: { createRequest: { requestId: Utilities.getUuid(), conferenceSolutionKey: { type: "hangoutsMeet" } } },
    extendedProperties: { private: { booking: code, name: name, email: email, business: business } },
    reminders: { useDefault: true },
  }, "primary", { conferenceDataVersion: 1, sendUpdates: "all" });
  const meet = ev.hangoutLink || "";

  mailVisitor(email, "You're booked: free consultation with StrideUp, " + shortOf(slot.start), name.split(" ")[0],
    ["You're booked for a free 30-minute consultation with StrideUp.", "When\n" + when, "We also sent you a calendar invite."], meet, code);
  MailApp.sendEmail({ to: OWNER, replyTo: email, name: "StrideUp website",
    subject: "New booking: " + name + ", " + shortOf(slot.start), body: text + (meet ? "\nGoogle Meet: " + meet : "") });

  cache.put(dayKey, String(+(cache.get(dayKey) || 0) + 1), 86400);
  cache.put(mailKey, String(+(cache.get(mailKey) || 0) + 1), 21600);
  return out({ success: true, meet: meet });
}

// ---- move or cancel a booked call, from the link in the email ----
function change(d) {
  const b = findBooking(d.code);
  if (!b || b.start.getTime() < Date.now()) return out({ success: false, missing: true, message: "Booking not found" });
  const first = b.name.split(" ")[0], meet = b.ev.hangoutLink || "", old = shortOf(b.start);

  if (d.action === "cancel") {
    Calendar.Events.remove("primary", b.ev.id, { sendUpdates: "all" });
    if (b.email) mailVisitor(b.email, "Cancelled: your call with StrideUp, " + old, first,
      ["Your free consultation is cancelled.", "Was\n" + whenOf(b.start, b.end), "Want to talk another time? Book a new time here: " + SITE], "", "");
    MailApp.sendEmail({ to: OWNER, replyTo: b.email || OWNER, name: "StrideUp website",
      subject: "Cancelled: " + b.name + ", " + old, body: b.name + " (" + b.business + ") cancelled the call on " + whenOf(b.start, b.end) + "." });
    return out({ success: true });
  }

  const slot = slots().find((s) => s.key === d.slot);
  if (!slot || blocked(slot, b.ev.id)) return out({ success: false, taken: true, message: "That time was just taken." });
  Calendar.Events.patch({ start: { dateTime: slot.start.toISOString(), timeZone: TZ }, end: { dateTime: slot.end.toISOString(), timeZone: TZ } },
    "primary", b.ev.id, { sendUpdates: "all" });
  if (b.email) mailVisitor(b.email, "Moved: your call with StrideUp is now " + shortOf(slot.start), first,
    ["Your free consultation has moved.", "New time\n" + whenOf(slot.start, slot.end), "Your calendar invite has the new time too."], meet, d.code);
  MailApp.sendEmail({ to: OWNER, replyTo: b.email || OWNER, name: "StrideUp website",
    subject: "Moved: " + b.name + ", " + old + " to " + shortOf(slot.start), body: b.name + " (" + b.business + ") moved the call to " + whenOf(slot.start, slot.end) + "." });
  return out({ success: true, meet: meet });
}
