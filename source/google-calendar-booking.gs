/**
 * MarcoSEO bookings: a small web app that runs in the team.strideup@gmail.com Google account.
 * It is not part of the website files. It is pasted into script.google.com (steps in source/README.md).
 *
 * What it does
 *  - GET  ?taken=1        tells the booking card which times are already busy in the Google Calendar,
 *                         so visitors only see free times. Only times are shared, never event names.
 *  - GET  ?booking=CODE   the booking behind a Reschedule or Cancel link, for the change page on the site.
 *  - POST (a booking)     checks the time is still free, puts the call in the Google Calendar with its own
 *                         Google Meet link, sends the visitor a calendar invite and a "You're booked" email
 *                         with Reschedule and Cancel links, and emails MarcoSEO the booking.
 *  - POST action "move"   moves a booked call to a new free time.
 *  - POST action "cancel" cancels a booked call.
 *
 * Keep DAYS, TIMES, CLOSED, WEEKS_AHEAD and LENGTH the same as BOOKING at the top of source/menu-and-forms.js.
 * Needs the Google Calendar API service (it is listed in appsscript.json).
 */
const OWNER = "team.strideup@gmail.com";
const SITE = "https://marcoseo.com/book.html";                        // where the Reschedule and Cancel links go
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
// One branded layout for the booked, moved and cancelled emails: a white card on light gray, built from tables with
// inline styles so it holds up in Gmail, Apple Mail, Outlook and on phones. The logo is a PNG on the live site.
const HOME = "https://marcoseo.com";
const LOGO = HOME + "/assets/img/email-logo.png";                       // 489 x 90 file, shown at 163 x 30
const INK = "#1B1E22", MUTED = "#5F6670", LINE = "#E5E7EB", ACCENT = "#FF6829";
const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";

// m: { first, title, sub, rows: [[label, value]], note, cta: { href, label }, code, preview }
function emailParts(m) {
  const link = m.code ? changeLink(m.code) : "";
  const text = [
    "Hi " + m.first + ",", m.title + "\n" + m.sub,
    m.rows.map(([k, v]) => k + ": " + v).join("\n") + (m.note ? "\n" + m.note : ""),
    m.cta ? m.cta.label + ": " + m.cta.href : "",
    m.code ? "Need a different time?\nReschedule: " + link + "\nCancel: " + link + "&cancel=1" : "",
    "Questions? Just reply to this email.\n\nMarcoSEO\n" + HOME,
  ].filter(Boolean).join("\n\n");

  const row = ([k, v], i) => '<tr><td style="padding:' + (i ? "12px" : "0") + ' 0 0;font-family:' + FONT + '">' +
    '<div style="font-size:13px;line-height:18px;color:' + MUTED + '">' + esc(k) + "</div>" +
    '<div style="font-size:16px;line-height:24px;font-weight:600;color:' + INK + '">' + esc(v) + "</div></td></tr>";
  const button = m.cta ? '<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:28px 0 0"><tr>' +
    '<td bgcolor="' + INK + '" style="border-radius:8px;background:' + INK + '">' +
    '<a href="' + esc(m.cta.href) + '" target="_blank" style="display:inline-block;padding:14px 28px;font-family:' + FONT +
    ';font-size:16px;line-height:20px;font-weight:600;color:#FFFFFF;text-decoration:none;border-radius:8px">' + esc(m.cta.label) + "</a></td></tr></table>" : "";
  const changes = m.code ? '<p style="margin:20px 0 0;font-family:' + FONT + ';font-size:14px;line-height:22px;color:' + MUTED + '">Need a different time? ' +
    '<a href="' + esc(link) + '" target="_blank" style="color:' + INK + ';font-weight:600;text-decoration:underline">Reschedule</a>' +
    ' &middot; <a href="' + esc(link + "&cancel=1") + '" target="_blank" style="color:' + INK + ';font-weight:600;text-decoration:underline">Cancel</a></p>' : "";

  const html = '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><title>' + esc(m.title) + "</title></head>" +
    '<body style="margin:0;padding:0;background:#ECEEF0;-webkit-text-size-adjust:100%">' +
    '<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent">' + esc(m.preview || m.sub) + "</div>" +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#ECEEF0" style="background:#ECEEF0"><tr><td align="center" style="padding:32px 16px">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#FFFFFF" style="max-width:560px;background:#FFFFFF;border:1px solid ' + LINE +
    ';border-top:4px solid ' + ACCENT + ';border-radius:12px;border-collapse:separate"><tr><td style="padding:32px 32px 28px">' +
    '<a href="' + HOME + '" target="_blank" style="text-decoration:none"><img src="' + LOGO + '" width="163" height="30" alt="MarcoSEO" border="0" ' +
    'style="display:block;width:163px;height:30px;border:0;outline:none;text-decoration:none"></a>' +
    '<p style="margin:28px 0 0;font-family:' + FONT + ';font-size:15px;line-height:22px;color:' + MUTED + '">Hi ' + esc(m.first) + ",</p>" +
    '<h1 style="margin:6px 0 0;font-family:' + FONT + ';font-size:28px;line-height:34px;font-weight:700;letter-spacing:-0.5px;color:' + INK + '">' + esc(m.title) + "</h1>" +
    '<p style="margin:8px 0 0;font-family:' + FONT + ';font-size:16px;line-height:24px;color:' + INK + '">' + esc(m.sub) + "</p>" +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#F7F8F9" style="margin:24px 0 0;background:#F7F8F9;border:1px solid ' + LINE +
    ';border-radius:10px;border-collapse:separate"><tr><td style="padding:18px 20px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">' +
    m.rows.map(row).join("") + "</table>" +
    (m.note ? '<p style="margin:14px 0 0;padding:12px 0 0;border-top:1px solid ' + LINE + ';font-family:' + FONT + ';font-size:14px;line-height:20px;color:' + MUTED + '">' + esc(m.note) + "</p>" : "") +
    "</td></tr></table>" + button + changes +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:32px 0 0"><tr><td style="border-top:1px solid ' + LINE + ';font-size:0;line-height:0">&nbsp;</td></tr></table>' +
    '<p style="margin:20px 0 0;font-family:' + FONT + ';font-size:14px;line-height:20px;color:' + MUTED + '">Questions? Just reply to this email.</p>' +
    '<p style="margin:6px 0 0;font-family:' + FONT + ';font-size:14px;line-height:20px"><a href="' + HOME + '" target="_blank" style="color:' + INK + ';font-weight:600;text-decoration:none">MarcoSEO</a>' +
    ' <span style="color:' + MUTED + '">&middot;</span> <a href="' + HOME + '" target="_blank" style="color:' + MUTED + ';text-decoration:none">marcoseo.com</a></p>' +
    "</td></tr></table></td></tr></table></body></html>";
  return { text, html };
}
function mailVisitor(to, subject, m) {
  const { text, html } = emailParts(m);
  MailApp.sendEmail({ to, replyTo: OWNER, name: "MarcoSEO", subject, body: text, htmlBody: html });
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

  mailVisitor(email, "You're booked: free consultation with MarcoSEO, " + shortOf(slot.start), {
    first: name.split(" ")[0], title: "You're booked!", sub: "Your free 30-minute consultation with MarcoSEO is confirmed.",
    rows: [["When", when], ["Duration", LENGTH + " minutes"]], note: "A calendar invite has also been sent to your email.",
    cta: meet ? { href: meet, label: "Join the call" } : null, code, preview: "Free consultation on " + shortOf(slot.start) + ". A calendar invite is on its way." });
  MailApp.sendEmail({ to: OWNER, replyTo: email, name: "MarcoSEO website",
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
    if (b.email) mailVisitor(b.email, "Cancelled: your call with MarcoSEO, " + old, {
      first, title: "Your call is cancelled", sub: "Your free consultation with MarcoSEO has been cancelled.",
      rows: [["Was", whenOf(b.start, b.end)]], note: "Want to talk another time? You can book a new time any day.",
      cta: { href: SITE, label: "Book a new time" }, code: "" });
    MailApp.sendEmail({ to: OWNER, replyTo: b.email || OWNER, name: "MarcoSEO website",
      subject: "Cancelled: " + b.name + ", " + old, body: b.name + " (" + b.business + ") cancelled the call on " + whenOf(b.start, b.end) + "." });
    return out({ success: true });
  }

  const slot = slots().find((s) => s.key === d.slot);
  if (!slot || blocked(slot, b.ev.id)) return out({ success: false, taken: true, message: "That time was just taken." });
  Calendar.Events.patch({ start: { dateTime: slot.start.toISOString(), timeZone: TZ }, end: { dateTime: slot.end.toISOString(), timeZone: TZ } },
    "primary", b.ev.id, { sendUpdates: "all" });
  if (b.email) mailVisitor(b.email, "Moved: your call with MarcoSEO is now " + shortOf(slot.start), {
    first, title: "Your call has moved", sub: "Your free 30-minute consultation with MarcoSEO is at a new time.",
    rows: [["New time", whenOf(slot.start, slot.end)], ["Duration", LENGTH + " minutes"]], note: "Your calendar invite has the new time too.",
    cta: meet ? { href: meet, label: "Join the call" } : null, code: d.code, preview: "Your call is now " + shortOf(slot.start) + "." });
  MailApp.sendEmail({ to: OWNER, replyTo: b.email || OWNER, name: "MarcoSEO website",
    subject: "Moved: " + b.name + ", " + old + " to " + shortOf(slot.start), body: b.name + " (" + b.business + ") moved the call to " + whenOf(slot.start, slot.end) + "." });
  return out({ success: true, meet: meet });
}
