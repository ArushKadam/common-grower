/**
 * StrideUp bookings: a small web app that runs in the team.strideup@gmail.com Google account.
 * It is not part of the website files. It is pasted into script.google.com once (steps in source/README.md).
 *
 * What it does
 *  - GET  ?taken=1   tells the booking card which times are already busy in the Google Calendar,
 *                    so visitors only see free times. Only times are shared, never event names.
 *  - POST (a booking) checks the time is still free, puts the call in the Google Calendar with its own
 *                    Google Meet link, sends the visitor a calendar invite and a "You're booked" email,
 *                    and emails StrideUp the booking.
 *
 * Keep DAYS, TIMES, CLOSED, WEEKS_AHEAD and LENGTH the same as BOOKING at the top of source/menu-and-forms.js.
 * Needs the "Google Calendar API" service (Services, +, Google Calendar API, Add).
 */
const OWNER = "team.strideup@gmail.com";
const PHONE = "925-413-1735";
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
// every bookable slot from tomorrow (Pacific time) to WEEKS_AHEAD weeks out: [{ key: "2026-12-18 10:00am", start, end }]
function slots() {
  const list = [], now = new Date(), first = at(fmt(now, "yyyy-MM-dd"), "12:00pm");
  for (let i = 1; i <= WEEKS_AHEAD * 7; i++) {
    const noon = new Date(first.getTime() + i * 864e5), ymd = fmt(noon, "yyyy-MM-dd"), wd = +fmt(noon, "u") % 7;
    if (!DAYS.includes(wd) || CLOSED.includes(ymd)) continue;
    TIMES.forEach((t) => { const s = at(ymd, t); list.push({ key: ymd + " " + t, ymd, time: t, start: s, end: new Date(s.getTime() + LENGTH * 6e4) }); });
  }
  return list;
}
function busy(from, to) {
  const r = Calendar.Freebusy.query({ timeMin: from.toISOString(), timeMax: to.toISOString(), timeZone: TZ, items: [{ id: "primary" }] });
  return (r.calendars.primary.busy || []).map((b) => [new Date(b.start).getTime(), new Date(b.end).getTime()]);
}
const clash = (s, b) => b.some(([a, z]) => s.start.getTime() < z && s.end.getTime() > a);
const out = (o) => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const isEmail = (s) => /^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(s);

// ---- which times are taken ----
function doGet() {
  const all = slots();
  if (!all.length) return out({ taken: [] });
  const b = busy(all[0].start, all[all.length - 1].end);
  return out({ taken: all.filter((s) => clash(s, b)).map((s) => s.key) });
}

// ---- a booking ----
function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return out({ success: false, message: "Bad request" }); }
  if (d.botcheck) return out({ success: false, message: "Bad request" });
  const name = String(d.name || "").trim().slice(0, 100), email = String(d.email || "").trim().slice(0, 150);
  const business = String(d.business || "").trim().slice(0, 150);
  if (!name || !business || !isEmail(email)) return out({ success: false, message: "Missing details" });
  const guests = String(d.guests || "").split(/[\s,;]+/).filter(isEmail).slice(0, 3);
  const slot = slots().find((s) => s.key === d.slot);
  if (!slot) return out({ success: false, taken: true, message: "That time can no longer be booked." });

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    // limits against spam
    const cache = CacheService.getScriptCache(), dayKey = "day-" + fmt(new Date(), "yyyy-MM-dd"), mailKey = "mail-" + email.toLowerCase();
    if (+(cache.get(dayKey) || 0) >= MAX_PER_DAY || +(cache.get(mailKey) || 0) >= MAX_PER_EMAIL) return out({ success: false, message: "Too many bookings" });
    if (clash(slot, busy(slot.start, slot.end))) return out({ success: false, taken: true, message: "That time was just taken." });

    const when = fmt(slot.start, "EEEE, MMMM d, yyyy") + ", " + slot.time + " – " + fmt(slot.end, "h:mma").toLowerCase() + " Pacific time";
    const answers = [["Time", when], ["Name", name], ["Email", email], ["Business", business], ["Where", d.where], ["Website", d.website],
      ["Services", d.services], ["Help with", d.message], ["Guests", guests.join(", ")]].filter(([, v]) => v && String(v).trim());
    const text = answers.map(([k, v]) => k + ": " + String(v).trim().slice(0, 2000)).join("\n");

    // the call in the Google Calendar, with its own Meet link; Google emails the visitor (and guests) the invite
    const ev = Calendar.Events.insert({
      summary: "Free consultation: " + name + " (" + business + ")",
      description: text,
      start: { dateTime: slot.start.toISOString(), timeZone: TZ },
      end: { dateTime: slot.end.toISOString(), timeZone: TZ },
      attendees: [{ email: email, displayName: name }].concat(guests.map((g) => ({ email: g }))),
      conferenceData: { createRequest: { requestId: Utilities.getUuid(), conferenceSolutionKey: { type: "hangoutsMeet" } } },
      reminders: { useDefault: true },
    }, "primary", { conferenceDataVersion: 1, sendUpdates: "all" });
    const meet = ev.hangoutLink || "";

    // "You're booked" to the visitor
    const first = name.split(" ")[0];
    MailApp.sendEmail({
      to: email, replyTo: OWNER, name: "StrideUp",
      subject: "You're booked: free consultation with StrideUp, " + fmt(slot.start, "EEE, MMM d") + " at " + slot.time,
      body: "Hi " + first + ",\n\nYou're booked for a free 30-minute consultation with StrideUp.\n\nWhen: " + when + "\n" +
        (meet ? "Google Meet: " + meet + "\n" : "") + "\nWe also sent you a calendar invite. Need to change the time? Reply to this email or call " + PHONE + ".\n\nStrideUp",
      htmlBody: '<div style="font-family:Arial,sans-serif;font-size:16px;line-height:1.5;color:#1B1E22">' +
        "<p>Hi " + esc(first) + ",</p><p>You're booked for a free 30-minute consultation with StrideUp.</p>" +
        '<p style="background:#F0F2F3;border-radius:12px;padding:14px 16px"><b>When</b><br>' + esc(when) +
        (meet ? '<br><br><b>Google Meet</b><br><a href="' + esc(meet) + '">' + esc(meet.replace(/^https:\/\//, "")) + "</a>" : "") + "</p>" +
        (meet ? '<p><a href="' + esc(meet) + '" style="display:inline-block;background:#1B1E22;color:#fff;text-decoration:none;padding:12px 20px;border-radius:10px">Join the call</a></p>' : "") +
        "<p>We also sent you a calendar invite. Need to change the time? Reply to this email or call " + PHONE + ".</p><p>StrideUp</p></div>",
    });
    // the booking to StrideUp
    MailApp.sendEmail({ to: OWNER, replyTo: email, name: "StrideUp website",
      subject: "New booking: " + name + ", " + fmt(slot.start, "EEE, MMM d") + " at " + slot.time, body: text + (meet ? "\nGoogle Meet: " + meet : "") });

    cache.put(dayKey, String(+(cache.get(dayKey) || 0) + 1), 86400);
    cache.put(mailKey, String(+(cache.get(mailKey) || 0) + 1), 21600);
    return out({ success: true, meet: meet });
  } finally {
    lock.releaseLock();
  }
}
