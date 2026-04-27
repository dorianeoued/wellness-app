// ══════════════════════════════════════════════════════════════════════════════
// Dodo Wellness — Google Apps Script Email Reminders
// ══════════════════════════════════════════════════════════════════════════════
// SETUP:
//  1. Go to https://script.google.com → New project
//  2. Paste this entire file, replacing any existing code
//  3. Click "Save" (Ctrl+S)
//  4. Run setupTriggers() ONCE manually (Run menu → Run function → setupTriggers)
//     Grant permissions when prompted
//  5. Done — emails will arrive at the address in RECIPIENT_EMAIL below
// ══════════════════════════════════════════════════════════════════════════════

const RECIPIENT_EMAIL = "imaouedra@gmail.com"; // ← change if needed
const YOUR_NAME       = "Dodo";

// ── Trigger setup (run once) ──────────────────────────────────────────────────
function setupTriggers() {
  // Remove existing triggers first to avoid duplicates
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));

  // Morning: 8:00 AM
  ScriptApp.newTrigger("sendMorningEmail")
    .timeBased().atHour(8).everyDays(1).create();

  // Midday: 12:00 PM
  ScriptApp.newTrigger("sendMiddayEmail")
    .timeBased().atHour(12).everyDays(1).create();

  // Evening: 8:00 PM
  ScriptApp.newTrigger("sendEveningEmail")
    .timeBased().atHour(20).everyDays(1).create();

  Logger.log("✓ Triggers created: 8am, 12pm, 8pm daily");
}

// ── Shared helpers ────────────────────────────────────────────────────────────
function emailWrapper(title, accentColor, bodyHtml) {
  return `
  <!DOCTYPE html><html><head><meta charset="UTF-8">
  <style>
    body{margin:0;padding:0;background:#0d0a12;font-family:'DM Sans',Helvetica,Arial,sans-serif;color:#f0e8ff}
    .wrap{max-width:560px;margin:32px auto;background:#16111f;border-radius:18px;overflow:hidden;border:1px solid rgba(200,150,255,0.15)}
    .header{padding:28px 32px 22px;border-bottom:1px solid rgba(200,150,255,0.1);background:linear-gradient(135deg,#1e1729 0%,#16111f 100%)}
    .logo{font-size:22px;font-weight:300;color:#f0e8ff;letter-spacing:.05em}.logo span{color:${accentColor};font-style:italic}
    .badge{display:inline-block;margin-top:8px;padding:4px 12px;border-radius:12px;background:${accentColor}22;color:${accentColor};font-size:12px;letter-spacing:.06em;text-transform:uppercase}
    .body{padding:26px 32px}
    h2{font-size:22px;font-weight:400;color:#f0e8ff;margin:0 0 6px}
    p{font-size:14px;color:#8a7aa0;line-height:1.7;margin:0 0 18px;font-weight:300}
    .list-item{display:flex;align-items:flex-start;gap:10px;padding:10px 14px;background:#1e1729;border-radius:10px;margin-bottom:8px;font-size:14px;color:#f0e8ff}
    .list-icon{font-size:18px;flex-shrink:0}
    .highlight{color:#c77dff}
    .footer{padding:18px 32px;border-top:1px solid rgba(200,150,255,0.08);font-size:11px;color:#8a7aa0;line-height:1.6}
    a{color:#c77dff;text-decoration:none}
  </style></head><body>
  <div class="wrap">
    <div class="header">
      <div class="logo">do<span>·</span>studio wellness</div>
      <div class="badge">${title}</div>
    </div>
    <div class="body">${bodyHtml}</div>
    <div class="footer">
      You're receiving this because you subscribed to daily reminders on <a href="https://wellness-app-c240d.web.app">wellness-app-c240d.web.app</a>.<br>
      To unsubscribe, remove the triggers from <a href="https://script.google.com">script.google.com</a>.
    </div>
  </div></body></html>`;
}

// ── Morning email (8 AM) ───────────────────────────────────────────────────────
function sendMorningEmail() {
  const day = new Date().toLocaleDateString("en-CA", { weekday: "long", month: "long", day: "numeric" });

  const vitamins = [
    "Iron",
    "Vitamin D",
    // Add your morning vitamins here
  ];

  const vitaminItems = vitamins.map(v =>
    `<div class="list-item"><span class="list-icon">🌿</span><span>${v}</span></div>`
  ).join("");

  const body = `
    <h2>Good morning, ${YOUR_NAME} 🌅</h2>
    <p>${day} — here's your morning wellness check-in.</p>

    <p style="font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:#8a7aa0;margin-bottom:10px">Morning vitamins</p>
    ${vitaminItems}

    <div style="height:16px"></div>
    <p style="font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:#8a7aa0;margin-bottom:10px">Water goal today</p>
    <div class="list-item"><span class="list-icon">💧</span><span>Aim for <span class="highlight">8 glasses</span> — start your first one now.</span></div>

    <div style="height:20px"></div>
    <p>Open your app to log your mood and start tracking. You've got this. ✦</p>
    <a href="https://wellness-app-c240d.web.app" style="display:inline-block;padding:12px 24px;background:#c77dff;color:#0d0a12;border-radius:10px;font-weight:500;font-size:14px;text-decoration:none">Open Wellness App →</a>
  `;

  GmailApp.sendEmail(RECIPIENT_EMAIL, `🌅 Good morning, ${YOUR_NAME} — your wellness day starts now`, "",
    { htmlBody: emailWrapper("Morning reminder", "#c77dff", body) });
}

// ── Midday email (12 PM) ──────────────────────────────────────────────────────
function sendMiddayEmail() {
  const body = `
    <h2>Midday check-in 💧</h2>
    <p>You're halfway through the day. How are you doing with water?</p>

    <div class="list-item"><span class="list-icon">💧</span><span>Have you had at least <span class="highlight">4 glasses</span> yet?</span></div>
    <div class="list-item"><span class="list-icon">🍵</span><span>Watching caffeine? Keep it under <span class="highlight">300mg</span> by now.</span></div>
    <div class="list-item"><span class="list-icon">🍽</span><span>Had lunch? Take 5 minutes to eat without your screen.</span></div>

    <div style="height:20px"></div>
    <p>A quick log now keeps your streak alive. 🔥</p>
    <a href="https://wellness-app-c240d.web.app" style="display:inline-block;padding:12px 24px;background:#ff6eb4;color:#0d0a12;border-radius:10px;font-weight:500;font-size:14px;text-decoration:none">Log water now →</a>
  `;

  GmailApp.sendEmail(RECIPIENT_EMAIL, `💧 Midday water check-in`, "",
    { htmlBody: emailWrapper("Midday reminder", "#ff6eb4", body) });
}

// ── Evening email (8 PM) ──────────────────────────────────────────────────────
function sendEveningEmail() {
  const prompts = [
    "What was the one moment today you want to remember?",
    "What did your body need today that you gave it?",
    "Name one thing that felt hard, and one thing that felt easy.",
    "What are you releasing before tomorrow?",
    "Who or what are you grateful for today?",
    "What did you do today just for yourself?",
    "If today had a colour, what would it be and why?",
  ];
  const prompt = prompts[new Date().getDay() % prompts.length];

  const eveningMeds = [
    "Magnesium",
    // Add your evening medications here
  ];

  const medItems = eveningMeds.map(m =>
    `<div class="list-item"><span class="list-icon">💊</span><span>${m}</span></div>`
  ).join("");

  const body = `
    <h2>Good evening, ${YOUR_NAME} 🌙</h2>
    <p>The day is winding down. Take a breath — you made it through.</p>

    <p style="font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:#8a7aa0;margin-bottom:10px">Evening medications</p>
    ${medItems}

    <div style="height:16px"></div>
    <p style="font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:#8a7aa0;margin-bottom:10px">Journal prompt for tonight</p>
    <div class="list-item" style="background:rgba(199,125,255,0.08);border:1px solid rgba(199,125,255,0.2)">
      <span class="list-icon">✦</span>
      <span style="font-style:italic;color:#c77dff">"${prompt}"</span>
    </div>

    <div style="height:20px"></div>
    <p>Open the app to log your evening meds, finish your water goal, and write tonight's entry.</p>
    <a href="https://wellness-app-c240d.web.app" style="display:inline-block;padding:12px 24px;background:#00ffb3;color:#0d0a12;border-radius:10px;font-weight:500;font-size:14px;text-decoration:none">Open journal →</a>
  `;

  GmailApp.sendEmail(RECIPIENT_EMAIL, `🌙 Evening reminder — meds + journal time`, "",
    { htmlBody: emailWrapper("Evening reminder", "#00ffb3", body) });
}

// ── doPost: handle email subscription from the web app ───────────────────────
// This endpoint is called by the Subscribe button in the wellness app.
// Deploy as a Web App (Execute as: Me, Who has access: Anyone) to activate.
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const email = data.email || "";
    const username = data.username || "there";
    const vitamins = (data.vitamins || []).join(", ") || "your vitamins";
    const waterGoal = data.waterGoal || 8;

    if (!email || !email.includes("@")) {
      return ContentService.createTextOutput(JSON.stringify({ status: "error", message: "Invalid email" }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    const welcomeBody = `
      <h2>Welcome to daily reminders, ${username}! 🌸</h2>
      <p>You've subscribed to daily wellness reminders from your Dodo app. Here's what to expect:</p>

      <div class="list-item"><span class="list-icon">🌅</span><span><strong>8am</strong> — Morning vitamins (${vitamins}) + water goal reminder</span></div>
      <div class="list-item"><span class="list-icon">☀️</span><span><strong>12pm</strong> — Midday water check-in</span></div>
      <div class="list-item"><span class="list-icon">🌙</span><span><strong>8pm</strong> — Evening meds + journal prompt</span></div>

      <div style="height:20px"></div>
      <p>Your daily water goal is set to <span class="highlight">${waterGoal} glasses</span>. Keep up the good work. ✦</p>
      <a href="https://wellness-app-c240d.web.app" style="display:inline-block;padding:12px 24px;background:#c77dff;color:#0d0a12;border-radius:10px;font-weight:500;font-size:14px;text-decoration:none">Open your app →</a>
    `;

    GmailApp.sendEmail(email, "✦ You're subscribed to your wellness reminders", "",
      { htmlBody: emailWrapper("Welcome!", "#c77dff", welcomeBody) });

    // Also notify yourself
    GmailApp.sendEmail(RECIPIENT_EMAIL, `New subscriber: ${email}`, `${username} (${email}) just subscribed.`);

    return ContentService.createTextOutput(JSON.stringify({ status: "ok" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
