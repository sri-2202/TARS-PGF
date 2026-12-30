// Personal Growth Framework – app shell
// A tiny hash router: each screen is a function that returns HTML.
// Each screen is one entry in `routes`. No libraries, no build step.

// ---------- Demo session (Subtask 2) ----------
// The nickname is kept only in this browser tab (sessionStorage). Practice
// logs are kept separately, see log.js. "Leave demo" clears both.
// Nothing is sent anywhere.
const NICK_MAX = 20;
const DEFAULT_NICK = "Guest";
// Scope is shared by the participant and admin screens.
const DEMO_SCOPE = "Self-discovery demo only — not therapy, treatment or medical advice.";

const session = {
  nickname: null,
  load() {
    try { this.nickname = sessionStorage.getItem("pgf-nickname"); } catch (e) {}
  },
  start(nick) {
    this.nickname = nick;
    try { sessionStorage.setItem("pgf-nickname", nick); } catch (e) {}
  },
  end() {
    this.nickname = null;
    try { sessionStorage.removeItem("pgf-choices"); } catch (e) {}
    try { sessionStorage.removeItem("pgf-nickname"); } catch (e) {}
  },
};

// Nicknames are shown on screen, so escape them to keep the page safe.
function escapeHTML(s) {
  return s.replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}

// ---------- Screens ----------
const routes = {
  "/": homeScreen,
  "/start": signInScreen,
  "/profile": profileScreen,
  "/activities": activitiesScreen,
  "/practices": practicesScreen,
  "/progress": progressScreen,
  "/admin": adminScreen,        // team tool, in admin.js
};

// Screens that need the demo nickname first.
const needsSession = ["/profile", "/activities", "/practices", "/progress"];

// ---------- Main navigation (Subtask 3) ----------
// The same four tabs, in the same place, on every screen after sign-in.
const navItems = [
  { path: "/profile",    label: "Main" },
  { path: "/activities", label: "Activities" },
  { path: "/practices",  label: "Practices" },
  { path: "/progress",   label: "Progress" },
];

function updateNavOffset() {
  const nav = document.getElementById("main-nav");
  if (nav) document.documentElement.style.setProperty("--nav-offset", `${nav.hidden ? 8 : nav.offsetHeight + 8}px`);
}

function renderNav(path) {
  const nav = document.getElementById("main-nav");
  if (!session.nickname) { nav.hidden = true; nav.innerHTML = ""; updateNavOffset(); return; }
  nav.hidden = false;
  const current = path.startsWith("/activity/") ? "/activities" : path.startsWith("/practice/") ? "/practices" : path;
  nav.innerHTML = navItems.map(i =>
    `<a href="#${i.path}"${i.path === current ? ' aria-current="page"' : ""}>${i.label}</a>`
  ).join("");
  updateNavOffset();
}


function homeScreen() {
  const cta = session.nickname
    ? `<a class="btn" href="#/profile">Continue as ${escapeHTML(session.nickname)}</a>`
    : `<a class="btn" href="#/start">Enter the demo</a>`;
  return `
    <h1>Turn what you know into what you do</h1>
    <p class="lead">Most of us know what is good for us. The hard part is the moment we planned to act.</p>
    <p class="demo-scope">${DEMO_SCOPE} All examples are simulated.</p>

    <section class="card" aria-labelledby="how">
      <h2 id="how" style="margin-top:0">How it works</h2>
      <ol class="steps">
        <li><strong>Learn</strong> why plans slip</li>
        <li><strong>Experience</strong> a short activity</li>
        <li><strong>Reflect</strong> on a fictional moment</li>
        <li><strong>Apply</strong> one if-then plan</li>
        <li><strong>Grow</strong> by checking in each week</li>
      </ol>
    </section>

    <section class="card" aria-labelledby="example">
      <h2 id="example" style="margin-top:0">A simulated if-then plan</h2>
      <p style="margin:0">"If it is 11 pm, then I put my phone outside the room."</p>
    </section>

    ${cta}
  `;
}

function signInScreen() {
  return `
    <p class="badge">Demo</p>
    <h1>Enter the demo</h1>
    <p class="lead">Use a made-up nickname or enter as Guest.</p>
    <p class="demo-scope">${DEMO_SCOPE}</p>

    <form id="signin" class="card" novalidate>
      <label for="nick" class="label">Nickname <span class="optional">(optional)</span></label>
      <input id="nick" name="nick" type="text" class="input"
             maxlength="${NICK_MAX}" autocomplete="off" autocapitalize="words"
             spellcheck="false" enterkeyhint="go"
             aria-describedby="nick-help">
      <p id="nick-help" class="note">Fictional names only. Do not enter real personal or sensitive information.</p>
      <button type="submit" class="btn">Enter the demo</button>
      <button type="button" id="guest" class="btn btn-secondary">Skip – continue as Guest</button>
    </form>

    <section class="card" aria-labelledby="privacy">
      <h2 id="privacy" style="margin-top:0">What this demo keeps</h2>
      <ul class="steps">
        <li>Your nickname and activity choices, until you close this tab.</li>
        <li>Practices you choose to log: the name, the time and an optional answer like "Okay". These stay in this browser until you delete them.</li>
        <li>"Leave demo" clears your nickname, choices and practice logs. Team content edits are separate. Nothing is sent anywhere.</li>
        <li>No email, phone number, password or health details are asked for.</li>
      </ul>
    </section>

    <a class="btn btn-secondary" href="#/">Back to home</a>
  `;
}

function profileScreen() {
  const nick = escapeHTML(session.nickname);
  const log = practiceLog.read();
  return `
    <p class="badge">Demo profile</p>
    <h1>Hi, ${nick}</h1>
    <p class="lead">This is your simulated demo profile. Nothing here is a real account.</p>

    <section class="card" aria-labelledby="me">
      <h2 id="me" style="margin-top:0">Your profile</h2>
      <dl class="facts">
        <dt>Demo nickname</dt><dd>${nick}</dd>
        <dt>Account type</dt><dd>Demo (no real account)</dd>
        <dt>Practice log entries</dt><dd>${log.available ? log.entries.length : "Unavailable"}</dd>
      </dl>
    </section>

    <h2 id="go">Where to go</h2>
    <nav aria-labelledby="go" class="menu">
      <a class="menu-item" href="#/activities">
        <span class="menu-title">Activities</span>
        <span class="menu-desc">Learn and experience: short games, stories and exercises</span>
      </a>
      <a class="menu-item" href="#/practices">
        <span class="menu-title">Practices</span>
        <span class="menu-desc">Apply: short guided practices to try</span>
      </a>
      <a class="menu-item" href="#/progress">
        <span class="menu-title">Progress</span>
        <span class="menu-desc">Reflect and grow: the practices you have logged</span>
      </a>
    </nav>

    <a class="btn btn-secondary" href="#/">About this app</a>
    <button type="button" id="leave" class="btn btn-secondary">Leave demo</button>
    <p id="leave-error" class="error" role="alert"></p>
  `;
}




function notFoundScreen() {
  return `
    <h1>Coming soon</h1>
    <p class="lead">This part of the demo is not built yet.</p>
    <a class="btn btn-secondary" href="#/">Back to home</a>
  `;
}

// ---------- Screen behaviour ----------
function wireSignIn() {
  const form = document.getElementById("signin");
  if (!form) return;
  const input = document.getElementById("nick");

  form.addEventListener("submit", e => {
    e.preventDefault();
    const nick = input.value.trim().replace(/\s+/g, " ");
    // The field is optional: an empty nickname simply enters as Guest.
    session.start(nick ? nick.slice(0, NICK_MAX) : DEFAULT_NICK);
    location.hash = "#" + (session.returnTo || "/profile"); session.returnTo = null;
  });

  document.getElementById("guest").addEventListener("click", () => {
    session.start(DEFAULT_NICK);
    location.hash = "#" + (session.returnTo || "/profile"); session.returnTo = null;
  });
}

function wireProfile() {
  const leave = document.getElementById("leave");
  if (!leave) return;
  const go = () => {
    if (!practiceLog.clear()) {
      document.getElementById("leave-error").textContent = "The browser could not clear the demo log. Check site storage or clear this site's data before leaving.";
      return;
    }
    session.end(); location.hash = "#/";
  };
  // Confirm before clearing known entries or an unreadable log.
  const log = practiceLog.read();
  if (!log.available || log.entries.length) confirmTap(leave, "Tap again to leave and delete your log", go);
  else leave.addEventListener("click", go);
}

function render() {
  const path = location.hash.replace(/^#/, "") || "/";
  const needs = needsSession.includes(path) || path.startsWith("/activity/") || path.startsWith("/practice/");
  if (needs && !session.nickname) {
    session.returnTo = path;     // come back here after entering the demo
    location.hash = "#/start";   // enter the demo first
    return;
  }
  if (path === "/start" && session.nickname) {
    location.hash = "#/profile"; // already in the demo
    return;
  }
  const screen = routes[path]
    || (path.startsWith("/admin") && routes["/admin"])
    || (path.startsWith("/activity/") && activityDetailScreen)    // participant.js
    || (path.startsWith("/practice/") && practiceDetailScreen)
    || notFoundScreen;
  const main = document.getElementById("main");
  const html = screen();
  if (!html) return;           // screen redirected elsewhere
  renderNav(path);
  main.innerHTML = html;
  wireSignIn();
  wireProfile();
  if (typeof afterRender === "function") afterRender(path);                       // admin.js
  if (path === "/progress") drawProgress();                                      // log.js
  if (typeof participantAfterRender === "function") participantAfterRender(path); // participant.js
  window.scrollTo(0, 0);
  main.focus({ preventScroll: true });   // moves screen-reader focus to the new screen
}

session.load();
window.addEventListener("hashchange", render);
window.addEventListener("DOMContentLoaded", () => {
  // A normal #main hash would be interpreted as a route by this app.
  const skip = document.querySelector(".skip-link");
  if (skip) skip.addEventListener("click", e => {
    e.preventDefault();
    const main = document.getElementById("main");
    main.scrollIntoView({ block: "start" });
    main.focus({ preventScroll: true });
  });
  render();
  window.addEventListener("resize", updateNavOffset);
  const nav = document.getElementById("main-nav");
  if (nav && typeof ResizeObserver !== "undefined") new ResizeObserver(updateNavOffset).observe(nav);
});
// Reflect writes in another demo tab while Progress is open.
window.addEventListener("storage", e => {
  if ((e.key === LOG_KEY || e.key === null) && session.nickname && location.hash === "#/progress") drawProgress();
});
