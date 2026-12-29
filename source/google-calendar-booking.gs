/**
 * MarcoSEO bookings: a small web app that runs in the arush@marcoseo.com Google Workspace account (its emails come from there).
 * It is not part of the website files. It is pasted into script.google.com as Code.gs (steps in source/README.md).
 *
 * What it does
 *  - GET  ?taken=1        tells the booking card which times are already busy in the Google Calendar,
 *                         so visitors only see free times. Only times are shared, never event names.
 *  - GET  ?booking=CODE   the booking behind a Reschedule or Cancel link, for the change page on the site.
 *  - GET  ?ics=CODE       the booking as a calendar file (kept for links in emails sent before Add to Calendar moved to Google Calendar).
 *  - POST (a booking)     checks the time is still free, puts the call in the Google Calendar with its own
 *                         Google Meet link (no Google invite goes to the visitor), then sends two emails,
 *                         each on its own: a branded "You're booked!" email to the visitor, and a lead notice
 *                         with every answer to BRAND_EMAIL. If an email fails, the booking still succeeds.
 *  - POST action "move"   moves a booked call to a new free time.
 *  - POST action "cancel" cancels a booked call in three steps, each on its own: takes it off the calendar (the time opens up
 *                         again), sends the visitor a "We're sad to see you go" email, and sends BRAND_EMAIL every detail.
 *
 * After pasting a change: Deploy > Manage deployments > pencil > Version: New version > Deploy.
 * Saving alone does nothing: the live web app address keeps running the last deployed version.
 *
 * Keep DAYS, TIMES, CLOSED, WEEKS_AHEAD and LENGTH the same as BOOKING at the top of source/menu-and-forms.js,
 * and APP the same as BOOK_URL in source/build.js. Needs the Google Calendar API service (listed in appsscript.json).
 */
const BRAND_EMAIL = "arush@marcoseo.com";                    // gets the new booking notices; visitors' replies go here
const APP = "https://script.google.com/macros/s/AKfycbxq1Ad5UMOn_zVOargEn_76okIrqM7ngMboEnP6KU_kcgF04_6FeCGkr48kO_5hv4p18Q/exec";
const SITE = "https://marcoseo.com/book.html";                           // where the Reschedule and Cancel links go
const TZ = "America/Los_Angeles";
const DAYS = [1, 2, 3, 4, 5];                                            // 0 Sunday ... 6 Saturday
const TIMES = ["9:00am", "10:00am", "11:30am", "1:00pm", "2:30pm", "4:00pm"];
const CLOSED = ["2026-12-25", "2027-01-01"];
const WEEKS_AHEAD = 8;
const LENGTH = 30;                                                       // minutes
const MAX_PER_DAY = 30;                                                  // bookings a day, against spam
const MAX_PER_EMAIL = 3;                                                 // upcoming calls one email can hold at once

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
const clean = (v, n) => String(v == null ? "" : v).trim().slice(0, n || 2000);

// ---- the booking behind a Reschedule or Cancel link ----
function findBooking(code) {
  if (!/^[a-f0-9]{32}$/.test(String(code || ""))) return null;
  const r = Calendar.Events.list("primary", { privateExtendedProperty: "booking=" + code, singleEvents: true, maxResults: 1 });
  const ev = (r.items || [])[0];
  if (!ev || ev.status === "cancelled") return null;
  const p = ev.extendedProperties.private;
  return { ev, start: new Date(ev.start.dateTime), end: new Date(ev.end.dateTime), name: p.name || "", email: p.email || "", business: p.business || "", guests: guestsOf(ev, p) };
}
// the people copied on the emails. Bookings made before guests were saved on the event have them in its description only
function guestsOf(ev, p) {
  const line = p.guests || (String(ev.description || "").match(/^Guests: (.*)$/m) || [])[1] || "";
  return line.split(/[\s,;]+/).filter(isEmail).slice(0, 3);
}
// Reschedule and Cancel: the same two marcoseo.com links in the emails and on the site's "You're booked" screen
const changeLink = (code) => SITE + "?booking=" + code;
const cancelLink = (code) => changeLink(code) + "&cancel=1";
// the outlined buttons under "Join the call" in the visitor's email. Add to Calendar opens Google Calendar with the call filled in;
// Apple Calendar and Outlook use the calendar file attached to the same email (icsBlob).
function calendarLink(start, end, meet, code) {
  return "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent("Free consultation with MarcoSEO") +
    "&dates=" + icsTime(start) + "/" + icsTime(end) + "&details=" + encodeURIComponent((meet ? "Join the call: " + meet + "\n" : "") + "Reschedule or cancel: " + changeLink(code)) +
    (meet ? "&location=" + encodeURIComponent(meet) : "");
}
const visitorLinks = (code, start, end, meet) => [{ href: calendarLink(start, end, meet, code), label: "Add to Calendar" },
  { href: changeLink(code), label: "Reschedule" }, { href: cancelLink(code), label: "Cancel" }];

// ---- the calendar file (.ics) ----
// Its UID is the calendar event's, so a file from a "moved" email updates the same entry instead of adding a second one.
const icsText = (s) => String(s).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
const icsTime = (d) => Utilities.formatDate(d, "UTC", "yyyyMMdd'T'HHmmss'Z'");
function icsOf(ev, start, end, code) {
  const meet = ev.hangoutLink || "";
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//MarcoSEO//Bookings//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", "BEGIN:VEVENT",
    "UID:" + (ev.iCalUID || code + "@marcoseo.com"), "SEQUENCE:" + (ev.sequence || 0), "DTSTAMP:" + icsTime(new Date()),
    "DTSTART:" + icsTime(start), "DTEND:" + icsTime(end), "SUMMARY:" + icsText("Free consultation with MarcoSEO"),
    "DESCRIPTION:" + icsText((meet ? "Join the call: " + meet + "\n" : "") + "Reschedule or cancel: " + changeLink(code)),
    meet ? "LOCATION:" + icsText(meet) : "", meet ? "URL:" + meet : "", "END:VEVENT", "END:VCALENDAR"]
    .filter(Boolean).map((l) => l.match(/.{1,73}/g).join("\r\n ")).join("\r\n") + "\r\n";      // lines folded at 75 bytes
}

const icsBlob = (ev, start, end, code) => Utilities.newBlob(icsOf(ev, start, end, code), "text/calendar", "marcoseo-consultation.ics");
const SAVE = "Google Calendar: use the button below. Apple or Outlook: open the attached calendar file.";

// ---- emails ----
// One branded layout for every email: a white card on light gray, built from tables with inline styles so it holds up
// in Gmail, Apple Mail, Outlook and on phones. The logo is a PNG on the live site (don't rename or remove it).
const HOME = "https://marcoseo.com";
const LOGO = HOME + "/assets/img/email-logo.png";                       // 489 x 90 file, shown at 163 x 30
const INK = "#1B1E22", MUTED = "#5F6670", LINE = "#E5E7EB", EDGE = "#D1D5DB", ORANGE = "#F97316", PAGE = "#ECEEF0", BOX = "#F7F8F9";
const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";

// on phones: slimmer margins, and every button the full width of the card, one under the other
const PHONE = "<style>@media (max-width:480px){.page{padding:16px 10px!important}.card{padding:28px 18px 24px!important}" +
  ".title{font-size:26px!important;line-height:32px!important}.cta{width:100%!important}.cta a,.alt{display:block!important}.alt{margin:0 0 10px!important}}</style>";

// m: { title, sub, rows: [[label, value]], note, cta: { href, label }, links: [{ href, label }], footer, preview }
// Centered card: logo, big title, one-line greeting, a details box, an orange pill button, then outlined buttons.
function emailParts(m) {
  const links = m.links || [], footer = m.footer || "Questions? Just reply to this email.", f = "font-family:" + FONT + ";";
  const text = [
    m.title + "\n" + m.sub,
    m.rows.map(([k, v]) => k + ": " + v).join("\n") + (m.note ? "\n" + m.note : ""),
    m.cta ? m.cta.label + ": " + m.cta.href : "",
    links.map((l) => l.label + ": " + l.href).join("\n"),
    footer + "\n\nMarcoSEO · marcoseo.com",
  ].filter(Boolean).join("\n\n");

  const line = (inner, i) => '<p style="margin:' + (i ? "6px" : "0") + " 0 0;" + f + "font-size:15px;line-height:23px;color:" + INK + '">' + inner + "</p>";
  const row = ([k, v], i) => line('<b style="font-weight:700">' + esc(k) + ":</b> " + esc(v).replace(/\n/g, "<br>"), i);
  const button = m.cta ? '<table role="presentation" class="cta" align="center" cellpadding="0" cellspacing="0" border="0" style="margin:28px auto 0"><tr>' +
    '<td align="center" bgcolor="' + ORANGE + '" style="border-radius:999px;background:' + ORANGE + '">' +
    '<a href="' + esc(m.cta.href) + '" target="_blank" style="display:inline-block;padding:13px 30px;' + f +
    'font-size:15px;line-height:20px;font-weight:700;color:#FFFFFF;text-decoration:none;border-radius:999px">' + esc(m.cta.label) + "</a></td></tr></table>" : "";
  const outline = (l) => '<a class="alt" href="' + esc(l.href) + '" target="_blank" style="display:inline-block;margin:0 4px 8px;padding:10px 18px;border:1px solid ' + EDGE +
    ';border-radius:8px;background:#FFFFFF;' + f + "font-size:15px;line-height:20px;font-weight:600;color:" + INK + ';text-decoration:none">' + esc(l.label) + "</a>";
  const more = links.length ? '<div style="margin:' + (m.cta ? "16px" : "24px") + ' 0 0;text-align:center">' + links.map(outline).join("") + "</div>" : "";

  const html = '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><title>' + esc(m.title) + "</title>" + PHONE + "</head>" +
    '<body style="margin:0;padding:0;background:' + PAGE + ';-webkit-text-size-adjust:100%">' +
    '<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent">' + esc(m.preview || m.sub) + "</div>" +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="' + PAGE + '" style="background:' + PAGE + '"><tr><td class="page" align="center" style="padding:32px 16px">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#FFFFFF" style="max-width:560px;background:#FFFFFF;border:1px solid ' + LINE +
    ';border-radius:12px;border-collapse:separate"><tr><td class="card" align="center" style="padding:36px 32px 30px;text-align:center">' +
    '<a href="' + HOME + '" target="_blank" style="text-decoration:none"><img src="' + LOGO + '" width="163" height="30" alt="MarcoSEO" border="0" ' +
    'style="display:block;margin:0 auto;width:163px;height:30px;border:0;outline:none;text-decoration:none"></a>' +
    '<h1 class="title" style="margin:28px 0 0;' + f + "font-size:30px;line-height:36px;font-weight:700;letter-spacing:-0.5px;color:" + INK + '">' + esc(m.title) + "</h1>" +
    '<p style="margin:10px 0 0;' + f + "font-size:15px;line-height:22px;color:" + MUTED + '">' + esc(m.sub) + "</p>" +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="' + BOX + '" style="margin:26px 0 0;background:' + BOX + ";border:1px solid " + LINE +
    ';border-radius:10px;border-collapse:separate"><tr><td align="left" style="padding:16px 18px;text-align:left">' +
    m.rows.map(row).join("") + (m.note ? line(esc(m.note), 1) : "") + "</td></tr></table>" + button + more +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:30px 0 0"><tr><td style="border-top:1px solid ' + LINE + ';font-size:0;line-height:0">&nbsp;</td></tr></table>' +
    '<p style="margin:20px 0 0;' + f + "font-size:13px;line-height:20px;color:" + MUTED + '">' + esc(footer) + "</p>" +
    '<p style="margin:6px 0 0;' + f + "font-size:13px;line-height:20px;color:" + MUTED + '">MarcoSEO &middot; <a href="' + HOME +
    '" target="_blank" style="color:' + MUTED + ';text-decoration:underline">marcoseo.com</a></p>' +
    "</td></tr></table></td></tr></table></body></html>";
  return { text, html };
}

// Every email goes through here, in its own try/catch: if one fails it is logged (Apps Script > Executions)
// and the other email and the booking carry on. send.note keeps the outcome in words, for the brand email.
//
// Two ways out:
//  - Gmail (the Gmail API service, in the project's Services list): the same way as an email typed in Gmail. Use this one.
//  - MailApp, when that service isn't there or fails. On this Workspace account Google accepts MailApp emails, shows them in
//    Sent, and never delivers them outside marcoseo.com, with no bounce (tested 2026-12-28). So "accepted" is not "arrived".
function send(what, opts) {
  const to = opts.to + (opts.cc ? " (copy to " + opts.cc + ")" : "");
  let problem = "The Gmail service is off";
  if (typeof Gmail !== "undefined") {
    try {
      Gmail.Users.Messages.send({ raw: Utilities.base64EncodeWebSafe(mimeOf(opts), Utilities.Charset.UTF_8) }, "me");
      send.note = "Sent to " + to;
      console.log(what + " email: " + send.note);
      return true;
    } catch (err) {
      problem = "Gmail said: " + (err && err.message || err);
      console.error(what + " email through Gmail: " + problem);
    }
  }
  try {
    MailApp.sendEmail(opts);
    send.note = "MAY NOT ARRIVE at " + to + ", please write to them yourself. " + problem;
    console.log(what + " email: " + send.note);
    return true;
  } catch (err) {
    send.note = "NOT sent to " + to + ". " + problem + ". Google said: " + (err && err.message || err);
    console.error(what + " email: " + send.note + " " + (err && err.stack || ""));
    return false;
  }
}
// the email as Gmail's API wants it: plain text and HTML versions, then any attached files
function mimeOf(o) {
  const b64 = (v) => (typeof v === "string" ? Utilities.base64Encode(v, Utilities.Charset.UTF_8) : Utilities.base64Encode(v)).replace(/.{76}(?=.)/g, "$&\r\n");
  // header text in short encoded pieces, so names with accents (or line breaks) can't break the headers
  const head = (v) => (Array.from(String(v).replace(/\s+/g, " ")).join("\u0000").match(/(?:[^\u0000]+\u0000?){1,10}/g) || [""])
    .map((x) => "=?UTF-8?B?" + Utilities.base64Encode(x.replace(/\u0000/g, ""), Utilities.Charset.UTF_8) + "?=").join("\r\n ");
  const mark = "m" + Utilities.getUuid().replace(/-/g, ""), alt = "a" + mark;
  const part = (type) => "Content-Type: " + type + "\r\nContent-Transfer-Encoding: base64\r\n";
  return ["From: " + head(o.name || "MarcoSEO") + " <" + BRAND_EMAIL + ">", "To: " + o.to, o.cc ? "Cc: " + o.cc : "", "Reply-To: " + (o.replyTo || BRAND_EMAIL),
    "Subject: " + head(o.subject), "MIME-Version: 1.0", 'Content-Type: multipart/mixed; boundary="' + mark + '"'].filter(Boolean).join("\r\n") + "\r\n\r\n" +
    "--" + mark + '\r\nContent-Type: multipart/alternative; boundary="' + alt + '"\r\n\r\n' +
    "--" + alt + "\r\n" + part("text/plain; charset=UTF-8") + "\r\n" + b64(o.body) + "\r\n" +
    "--" + alt + "\r\n" + part("text/html; charset=UTF-8") + "\r\n" + b64(o.htmlBody) + "\r\n--" + alt + "--\r\n" +
    (o.attachments || []).map((f) => "--" + mark + "\r\n" + part(f.getContentType() + '; name="' + f.getName() + '"') +
      'Content-Disposition: attachment; filename="' + f.getName() + '"\r\n\r\n' + b64(f.getBytes()) + "\r\n").join("") + "--" + mark + "--\r\n";
}
function mailVisitor(to, subject, m, attachments, cc) {
  const { text, html } = emailParts(m), opts = { to, replyTo: BRAND_EMAIL, name: "MarcoSEO", subject, body: text, htmlBody: html, attachments: attachments || [] };
  if (cc && cc.length) opts.cc = cc.join(",");
  return send("Client", opts);
}
function mailBrand(subject, replyTo, m) {
  const { text, html } = emailParts(m);
  return send("Brand", { to: BRAND_EMAIL, replyTo: replyTo || BRAND_EMAIL, name: "MarcoSEO website", subject, body: text, htmlBody: html });
}

// Both emails for a new booking. b: { name, email, business, guests, start, end, meet, code, ev, rows }
function sendBookingEmails(b) {
  const first = b.name.split(" ")[0], short = shortOf(b.start);
  const client = mailVisitor(b.email, "Confirmed: Your Consultation with MarcoSEO", {
    title: "You're booked!", sub: "Hi " + first + ", your free " + LENGTH + "-minute consultation with MarcoSEO is confirmed.",
    rows: b.rows,                                                        // the same details box as the brand email
    note: SAVE,
    cta: b.meet ? { href: b.meet, label: "Join the call" } : null, links: visitorLinks(b.code, b.start, b.end, b.meet),
    preview: "Free consultation on " + short + " Pacific time.",
  }, [icsBlob(b.ev, b.start, b.end, b.code)], b.guests);
  // the brand email says whether the client's email went out, and if not, why (so nobody has to dig through the logs)
  const clientNote = send.note;
  const brand = mailBrand("New Booking: " + b.name + " — " + short + " PT", b.email, {
    title: "New booking", sub: b.name + (b.business ? " from " + b.business : "") + " booked a free consultation.",
    rows: [["Confirmation email to the client", clientNote]].concat(b.rows), cta: b.meet ? { href: b.meet, label: "Join the call" } : null,
    links: [b.ev.htmlLink ? { href: b.ev.htmlLink, label: "Open in Calendar" } : null,
      { href: changeLink(b.code), label: "Reschedule" }, { href: cancelLink(b.code), label: "Cancel" }].filter(Boolean),
    footer: "Reply to this email to write to " + first + " directly.", preview: short + " PT, " + b.email,
  });
  return { client, brand };
}

// Every answer the visitor sent, labelled, for the brand email. Fields not listed in LABELS still show up at the end.
const LABELS = [["name", "Name"], ["email", "Email"], ["phone", "Phone"], ["business", "Business"], ["website", "Website"], ["where", "Where"],
  ["services", "Services"], ["plan", "Plan"], ["message", "Notes"], ["guests", "Guests"]];
const NOT_ANSWERS = ["slot", "botcheck", "action", "code"];
function answerRows(d, when) {
  const known = LABELS.map(([k]) => k), rows = [["When", when], ["Duration", LENGTH + " minutes"]];
  LABELS.forEach(([k, label]) => { if (clean(d[k])) rows.push([label, clean(d[k])]); });
  Object.keys(d).filter((k) => !known.includes(k) && !NOT_ANSWERS.includes(k) && clean(d[k]))
    .forEach((k) => rows.push([k.charAt(0).toUpperCase() + k.slice(1).replace(/_/g, " "), clean(d[k])]));
  return rows;
}

function doGet(e) {
  const q = (e && e.parameter) || {};
  if (q.ics) {
    const b = findBooking(q.ics);
    if (!b) return ContentService.createTextOutput("We could not find that booking. It may have been cancelled. Book a new time at " + SITE);
    return ContentService.createTextOutput(icsOf(b.ev, b.start, b.end, q.ics)).setMimeType(ContentService.MimeType.ICAL).downloadAsFile("marcoseo-consultation.ics");
  }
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
  try {
    lock.waitLock(20000);
    return d.action === "move" || d.action === "cancel" ? change(d) : book(d);
  } catch (err) {
    // always answer in JSON, so the site can fall back to its backup form instead of hanging on an error page
    console.error("Booking request failed: " + (err && err.stack || err));
    return out({ success: false, message: "Something went wrong" });
  } finally {
    lock.releaseLock();
  }
}

// how many upcoming website bookings this email has on the calendar (capital letters don't matter)
function upcomingFor(email) {
  const me = email.toLowerCase(), to = new Date(Date.now() + (WEEKS_AHEAD + 1) * 7 * 864e5);
  let token, count = 0;
  do {
    const r = Calendar.Events.list("primary", { timeMin: new Date().toISOString(), timeMax: to.toISOString(), singleEvents: true, maxResults: 250, pageToken: token });
    (r.items || []).forEach((ev) => {
      const p = ev.extendedProperties && ev.extendedProperties.private;
      if (p && p.booking && ev.status !== "cancelled" && String(p.email || "").toLowerCase() === me) count++;
    });
    token = r.nextPageToken;
  } while (token);
  return count;
}

// ---- a new booking ----
function book(d) {
  const name = clean(d.name, 100), email = clean(d.email, 150), business = clean(d.business, 150);
  if (!name || !business || !isEmail(email)) return out({ success: false, message: "Missing details" });
  const guests = String(d.guests || "").split(/[\s,;]+/).filter(isEmail).slice(0, 3);
  const slot = slots().find((s) => s.key === d.slot);
  if (!slot) return out({ success: false, taken: true, message: "That time can no longer be booked." });

  // limits against spam
  const cache = CacheService.getScriptCache(), dayKey = "day-" + fmt(new Date(), "yyyy-MM-dd");
  // "limited" tells the site to show a message rather than send the booking through its backup form
  if (+(cache.get(dayKey) || 0) >= MAX_PER_DAY) return out({ success: false, limited: "day", message: "Too many bookings" });
  // one email can hold MAX_PER_EMAIL upcoming calls; cancelled and past calls don't count, so a cancel frees a place right away
  const held = upcomingFor(email);
  if (held >= MAX_PER_EMAIL) return out({ success: false, limited: "email", held: held, message: "Too many bookings" });
  if (clash(slot, busy(slot.start, slot.end))) return out({ success: false, taken: true, message: "That time was just taken." });

  const when = whenOf(slot.start, slot.end), code = Utilities.getUuid().replace(/-/g, "");
  const rows = answerRows(Object.assign({}, d, { name, email, business, guests: guests.join(", ") }), when);

  // the call in the Google Calendar, with its own Meet link. No attendees, so Google sends no invite: the visitor gets only
  // our emails (guests are copied on them), and adds the call with the attached calendar file or the Add to Calendar button.
  // If this fails, doPost answers success: false and the site sends the booking through its backup form.
  const ev = Calendar.Events.insert({
    summary: "Free consultation: " + name + " (" + business + ")",
    description: rows.map(([k, v]) => k + ": " + v).join("\n") + "\n\nReschedule or cancel: " + changeLink(code),
    start: { dateTime: slot.start.toISOString(), timeZone: TZ },
    end: { dateTime: slot.end.toISOString(), timeZone: TZ },
    conferenceData: { createRequest: { requestId: Utilities.getUuid(), conferenceSolutionKey: { type: "hangoutsMeet" } } },
    extendedProperties: { private: { booking: code, name: name, email: email, business: business, guests: guests.join(",") } },
    reminders: { useDefault: true },
  }, "primary", { conferenceDataVersion: 1, sendUpdates: "none" });
  const meet = ev.hangoutLink || "";
  cache.put(dayKey, String(+(cache.get(dayKey) || 0) + 1), 86400);

  // the call is booked; the emails can't undo that, whatever happens to them
  const sent = sendBookingEmails({ name, email, business, guests, start: slot.start, end: slot.end, meet, code, ev, rows });
  // the "You're booked" screen on the site uses these for its Reschedule and Cancel buttons
  return out({ success: true, meet: meet, emailed: sent.client, code: code, rescheduleUrl: changeLink(code), cancelUrl: cancelLink(code) });
}

// ---- move or cancel a booked call, from the link in the email ----
function change(d) {
  const b = findBooking(d.code);
  if (!b || b.start.getTime() < Date.now()) return out({ success: false, missing: true, message: "Booking not found" });
  const first = b.name.split(" ")[0], meet = b.ev.hangoutLink || "", old = shortOf(b.start), who = b.name + (b.business ? " (" + b.business + ")" : "");

  if (d.action === "cancel") {
    cancelBooking(b);
    return out({ success: true });
  }

  const slot = slots().find((s) => s.key === d.slot);
  if (!slot || blocked(slot, b.ev.id)) return out({ success: false, taken: true, message: "That time was just taken." });
  const when = whenOf(slot.start, slot.end), was = whenOf(b.start, b.end), now = shortOf(slot.start);
  const ev = Calendar.Events.patch({ start: { dateTime: slot.start.toISOString(), timeZone: TZ }, end: { dateTime: slot.end.toISOString(), timeZone: TZ },
    description: String(b.ev.description || "").replace(/^When: .*$/m, () => "When: " + when) }, "primary", b.ev.id, { sendUpdates: "all" });

  // the call has moved; the emails can't undo that, whatever happens to them
  const rows = [["New time", when], ["Was", was], ["Duration", LENGTH + " minutes"]].concat(bookingDetails(b));
  const join = meet ? { href: meet, label: "Join the call" } : null;
  let clientNote = "No email address on the booking, so nothing was sent.";
  try {
    if (b.email) {
      mailVisitor(b.email, "Moved: your call with MarcoSEO is now " + now, {
        title: "Your call has moved", sub: "Hi " + first + ", your free " + LENGTH + "-minute consultation with MarcoSEO is at a new time.",
        rows: rows, note: SAVE + " If you saved the old time, delete it.",
        cta: join, links: visitorLinks(d.code, slot.start, slot.end, meet), preview: "Your call is now " + now + " Pacific time.",
      }, [icsBlob(ev, slot.start, slot.end, d.code)], b.guests);
      clientNote = send.note;
    }
  } catch (err) {
    clientNote = "NOT sent. " + (err && err.message || err);
    console.error("Move: client email: " + (err && err.stack || err));
  }
  try {
    mailBrand("Moved: " + b.name + " — " + now + " PT", b.email, {
      title: "Booking moved", sub: who + " moved their free consultation. Your Google Calendar has the new time.",
      rows: [["Email to the client", clientNote]].concat(rows), cta: join,
      links: [ev.htmlLink ? { href: ev.htmlLink, label: "Open in Calendar" } : null,
        { href: changeLink(d.code), label: "Reschedule" }, { href: cancelLink(d.code), label: "Cancel" }].filter(Boolean),
      footer: "Reply to this email to write to " + first + " directly.", preview: now + " PT, was " + old + ", " + b.email,
    });
  } catch (err) {
    console.error("Move: brand email: " + (err && err.stack || err));
  }
  return out({ success: true, meet: meet });
}

// ---- cancel a booked call ----
// Three steps, each in its own try/catch, so one failing never stops the others:
//  1. take the call off the Google Calendar, so the time opens up again on the site
//  2. the "We're sad to see you go" email to the visitor
//  3. a cancellation notice to BRAND_EMAIL with every detail of the booking and how steps 1 and 2 went
// There is no booking sheet: the calendar event is the booking, so taking it off the calendar is what marks it cancelled.
function cancelBooking(b) {
  const first = b.name.split(" ")[0], was = whenOf(b.start, b.end), old = shortOf(b.start);

  let removed = false, calendarNote = "";
  try {
    // sendUpdates "all": calls booked before invites stopped have the visitor as a guest, and Google tells them it's cancelled
    Calendar.Events.remove("primary", b.ev.id, { sendUpdates: "all" });
    removed = true;
    calendarNote = "Removed. The time is open again on the site.";
  } catch (err) {
    const said = String(err && err.message || err);
    removed = /not found|has been deleted|404|410/i.test(said);           // someone deleted it already: nothing left to do
    calendarNote = removed ? "Already gone from the calendar." : "NOT removed. Please delete it in Google Calendar. Google said: " + said;
    console.error("Cancel: calendar event " + b.ev.id + ": " + said);
  }

  let client = false, clientNote = "No email address on the booking, so nothing was sent.";
  if (b.email) {
    try {
      client = mailVisitor(b.email, "Cancelled: your call with MarcoSEO, " + old, {
        title: "We're sad to see you go" + (first ? ", " + first : ""),
        sub: "Your free consultation with MarcoSEO is cancelled. If you change your mind, you can book a new time any day.",
        rows: [["Status", "Cancelled"], ["Was", was]], note: "If you saved the call to your own calendar, delete it there.",
        cta: { href: SITE, label: "Book a new time" }, preview: "Your call on " + old + " Pacific time is cancelled.",
      }, [], b.guests);
      clientNote = send.note;
    } catch (err) {
      clientNote = "NOT sent. " + (err && err.message || err);
      console.error("Cancel: client email: " + (err && err.stack || err));
    }
  }

  let brand = false;
  try {
    brand = mailBrand("Booking Cancelled: " + (b.name || b.email) + " — " + old + " PT", b.email, {
      title: "Booking cancelled", sub: (b.name || "A visitor") + (b.business ? " from " + b.business : "") + " cancelled their free consultation.",
      rows: [["Was scheduled for", was], ["Calendar event", calendarNote], ["Cancellation email to the client", clientNote]].concat(bookingDetails(b)),
      footer: b.email ? "Reply to this email to write to " + (first || "them") + " directly." : "", preview: old + " PT, " + b.email,
    });
  } catch (err) {
    console.error("Cancel: brand email: " + (err && err.stack || err));
  }
  console.log("Cancelled " + b.ev.id + ". Calendar: " + calendarNote + " Client email: " + client + ". Brand email: " + brand + ".");
  return { removed, client, brand };
}

// Every answer from the booking, read back from the calendar event, where the booking wrote them as "Label: value" lines
// (Name, Email, Phone, Business, Website, Where, Services, Plan, Notes, Guests and anything else the form sent).
function bookingDetails(b) {
  const rows = [], skip = ["When", "Duration", "Reschedule or cancel"];
  String(b.ev.description || "").split("\n").forEach((l) => {
    const m = l.match(/^([A-Z][A-Za-z ]{0,30}): (.*)$/);
    if (m) rows.push([m[1], m[2]]);
    else if (rows.length && l.trim()) rows[rows.length - 1][1] += "\n" + l;    // the rest of a long note
  });
  const kept = rows.filter(([k]) => !skip.includes(k));
  [["Business", b.business], ["Email", b.email], ["Name", b.name]].forEach(([k, v]) => {
    if (v && !kept.some(([key]) => key === k)) kept.unshift([k, v]);
  });
  return kept;
}

// ---- check the emails without booking anything ----
// In the editor pick testEmails in the function menu and click Run. It sends both booking emails to BRAND_EMAIL with
// sample details (the buttons lead to "booking not found"), and the log shows how many emails are left today.
function testEmails() {
  console.log("Emails left today before the test: " + MailApp.getRemainingDailyQuota());
  const s = slots()[0], code = "0".repeat(32);
  const d = { name: "Sam Rivera", email: BRAND_EMAIL, business: "Rivera Plumbing", website: "riveraplumbing.com", where: "Your area",
    services: "Google Maps, Website", message: "Test booking, please ignore." };
  const sent = sendBookingEmails({ name: d.name, email: d.email, business: d.business, start: s.start, end: s.end,
    meet: "https://meet.google.com/", code, ev: { iCalUID: "test-" + code + "@marcoseo.com", sequence: 0 }, rows: answerRows(d, whenOf(s.start, s.end)) });
  console.log("Client email sent: " + sent.client + ". Brand email sent: " + sent.brand + ".");
}
// Same for a cancellation: pick testCancelEmails and Run. Both emails go to BRAND_EMAIL. The sample call isn't on the
// calendar, so the brand email's "Calendar event" line says "Already gone from the calendar".
function testCancelEmails() {
  const s = slots()[0];
  const rows = answerRows({ name: "Sam Rivera", email: BRAND_EMAIL, phone: "(555) 010-0199", business: "Rivera Plumbing", website: "riveraplumbing.com",
    message: "Test cancellation, please ignore." }, whenOf(s.start, s.end));
  const sent = cancelBooking({ ev: { id: "testcancel" + Date.now(), description: rows.map(([k, v]) => k + ": " + v).join("\n") },
    start: s.start, end: s.end, name: "Sam Rivera", email: BRAND_EMAIL, business: "Rivera Plumbing" });
  console.log("Client email sent: " + sent.client + ". Brand email sent: " + sent.brand + ".");
}

// ---- clear the calendar of website bookings ----
// In the editor pick cancelAllBookings in the function menu and click Run (no deploy needed for this).
// It takes every upcoming call that was booked through the website off the Google Calendar, so all those times open up
// again. Only website bookings (events that carry a booking code); your own events are never touched. No emails go out.
// The log (Execution log, under the code) lists each call it removed.
function cancelAllBookings() {
  const from = new Date(), to = new Date(Date.now() + (WEEKS_AHEAD + 1) * 7 * 864e5);
  let token, removed = 0, failed = 0;
  do {
    const r = Calendar.Events.list("primary", { timeMin: from.toISOString(), timeMax: to.toISOString(), singleEvents: true, maxResults: 250, pageToken: token });
    (r.items || []).forEach((ev) => {
      const p = ev.extendedProperties && ev.extendedProperties.private;
      if (!p || !p.booking || ev.status === "cancelled") return;
      const what = shortOf(new Date(ev.start.dateTime || ev.start.date)) + ", " + (p.name || "?") + " (" + (p.email || "no email") + ")";
      try {
        Calendar.Events.remove("primary", ev.id, { sendUpdates: "none" });
        removed++;
        console.log("Removed: " + what);
      } catch (err) {
        failed++;
        console.error("Could not remove " + what + ": " + (err && err.message || err));
      }
    });
    token = r.nextPageToken;
  } while (token);
  console.log("Done. Removed " + removed + " website booking" + (removed === 1 ? "" : "s") + (failed ? ", " + failed + " could not be removed" : "") + ". No emails were sent.");
}
