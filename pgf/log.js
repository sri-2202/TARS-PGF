// Personal Growth Framework – practice log and Progress history (Task 4, Subtasks 2 and 4)
// Kept in this browser on this phone (localStorage), so entries are still there
// after leaving, reloading or closing the tab. Each entry holds only:
//   { id, practiceId, name, day, at, checkIn? }
// day = the local date practised, at = when it was logged. There is no
// nickname, no free text and nothing is sent anywhere.
const LOG_KEY = "pgf-practice-log-v1";

const practiceLog = {
  // Distinguish an empty demo from an unavailable/corrupt store. Do not overwrite
  // an unreadable history with a new entry; keep the storage error visible.
  read() {
    try {
      const list = JSON.parse(localStorage.getItem(LOG_KEY) || "[]");
      if (!Array.isArray(list)) return { entries: [], available: false };
      const valid = e => e && typeof e.id === "string" && typeof e.practiceId === "string"
        && typeof e.name === "string" && typeof e.day === "string" && /^\d{4}-\d{2}-\d{2}$/.test(e.day)
        && typeof e.at === "string" && Number.isFinite(Date.parse(e.at));
      // A malformed saved record is left untouched instead of silently dropping it.
      if (!list.every(valid)) return { entries: [], available: false };
      return { entries: list, available: true };
    } catch (e) { return { entries: [], available: false }; }
  },
  all() { return this.read().entries; },
  write(list) {                                   // false if storage is blocked or full
    try { localStorage.setItem(LOG_KEY, JSON.stringify(list)); return true; } catch (e) { return false; }
  },
  // Always adds a new entry to what is stored now. It never replaces one.
  add(p, { daysAgo = 0, checkIn = "" } = {}) {
    const existing = this.read();
    if (!existing.available) return null;
    const now = new Date(), day = new Date(now);
    day.setDate(day.getDate() - (daysAgo === 1 ? 1 : 0));
    const entry = { id: (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function")
        ? crypto.randomUUID() : `${now.getTime()}-${Math.random().toString(36).slice(2, 10)}`,
      practiceId: p.id, name: p.name, day: dayKey(day), at: now.toISOString() };
    if (checkIn && p.logPrompt.options.includes(checkIn)) entry.checkIn = checkIn;
    return this.write([...existing.entries, entry]) ? entry : null;
  },
  remove(id) {
    const existing = this.read();
    return existing.available && this.write(existing.entries.filter(e => e.id !== id));
  },
  clear() { try { localStorage.removeItem(LOG_KEY); return true; } catch (e) { return false; } },
};

const dayKey = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
function dayLabel(key) {
  const y = new Date(); y.setDate(y.getDate() - 1);
  const [a, b, c] = key.split("-").map(Number);
  const text = new Date(a, b - 1, c).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
  return key === dayKey(new Date()) ? `Today · ${text}` : key === dayKey(y) ? `Yesterday · ${text}` : text;
}
const timeLabel = iso => new Date(iso).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" });
function entryTime(e) {
  const loggedDay = dayKey(new Date(e.at));
  return loggedDay === e.day ? `Logged at ${timeLabel(e.at)}`
    : `Logged ${new Date(e.at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })} at ${timeLabel(e.at)}`;
}
const countLabel = (n, singular, plural = singular + "s") => `${n} ${n === 1 ? singular : plural}`;

// ---------- Log box: used on the practice page and after finishing ----------
// askDay: offer Today / Yesterday, for a practice done away from the app.
function drawLogBox(el, p, askDay) {
  const row = (name, opts) => `<div class="choices row" data-group="${name}">${opts.map(([v, l], i) =>
    `<button type="button" class="choice" data-v="${pEsc(v)}" aria-pressed="${name === "day" && i === 0}">${pEsc(l)}</button>`).join("")}</div>`;
  el.innerHTML = `
    <h2 style="margin-top:0">${askDay ? "Already practised?" : "Log this practice"}</h2>
    ${askDay ? `<p class="label">When did you try it?</p>${row("day", [["0", "Today"], ["1", "Yesterday"]])}` : ""}
    <p class="label">${pEsc(p.logPrompt.question)} <span class="optional">(optional)</span></p>
    ${row("check", p.logPrompt.options.map(o => [o, o]))}
    <button type="button" class="btn log-save">${askDay ? "Add to my log" : "Log this practice"}</button>
    <p class="error log-error" role="alert"></p>
    <p class="note" style="margin-bottom:0"><strong>Simulated entry.</strong> Use imaginary practice attempts and check-ins only. Saves the practice name, practice date, log time and optional check-in. Only in this browser.</p>`;
  el.querySelectorAll("[data-group]").forEach(g => g.addEventListener("click", ev => {
    const b = ev.target.closest(".choice"); if (!b) return;
    const undo = g.dataset.group === "check" && b.getAttribute("aria-pressed") === "true";   // tap again to clear
    g.querySelectorAll(".choice").forEach(x => x.setAttribute("aria-pressed", x === b && !undo));
  }));
  const pick = name => { const b = el.querySelector(`[data-group="${name}"] [aria-pressed="true"]`); return b ? b.dataset.v : ""; };
  el.querySelector(".log-save").addEventListener("click", () => {
    const save = el.querySelector(".log-save");
    save.disabled = true;
    const e = practiceLog.add(p, { daysAgo: +pick("day") || 0, checkIn: pick("check") });
    if (!e) {
      save.disabled = false;
      el.querySelector(".log-error").textContent = "This browser could not save the entry. Check browser storage settings and try again.";
      return;
    }
    const n = practiceLog.all().filter(x => x.practiceId === p.id).length;
    el.innerHTML = `
      <div role="status" tabindex="-1" class="feedback log-done"><p style="margin:0"><strong>Practice logged</strong><br><span class="note">Simulated entry</span><br>${pEsc(dayLabel(e.day))}<br>${pEsc(entryTime(e))}${e.checkIn ? ` · Check-in: ${pEsc(e.checkIn)}` : ""}</p>
        <p class="note" style="margin:6px 0 0">${n === 1 ? "This is your first entry" : `You now have ${n} entries`} for this practice.</p></div>
      <a class="btn" href="#/progress">View Progress</a>
      ${askDay ? `<button type="button" class="btn btn-secondary log-more">Log another attempt</button>` : ""}`;
    el.querySelector(".log-done").focus({ preventScroll: true });
    // Ignore the second tap of a double tap, so it can't hit the new buttons.
    el.style.pointerEvents = "none";
    setTimeout(() => { el.style.pointerEvents = ""; }, 500);
    const more = el.querySelector(".log-more");
    if (more) more.addEventListener("click", () => drawLogBox(el, p, askDay));
  });
}

// ---------- Progress ----------
function progressScreen() {
  return `<p class="step-tag">Reflect · Grow</p><h1>Progress</h1>
    <p class="lead">Your simulated practice history, grouped by the example practice date.</p><div id="log-view"></div>`;
}

// Second tap confirms, so nothing is deleted by accident.
function confirmTap(btn, askText, act) {
  btn.addEventListener("click", () => {
    if (btn.dataset.sure === "1") return act();
    const was = btn.textContent, label = btn.getAttribute("aria-label");
    btn.dataset.sure = "1"; btn.textContent = askText;
    if (label !== null) btn.setAttribute("aria-label", askText + ": " + label);
    setTimeout(() => {
      btn.dataset.sure = ""; btn.textContent = was;
      if (label !== null) btn.setAttribute("aria-label", label);
    }, 4000);
  });
}

function drawProgress(msg = "") {
  const box = document.getElementById("log-view");
  if (!box) return;
  const { entries, available } = practiceLog.read();
  const list = entries.slice().reverse().sort((a, b) => b.day.localeCompare(a.day) || b.at.localeCompare(a.at));
  const days = [...new Set(list.map(e => e.day))];
  box.innerHTML = `
    <p class="log-msg" role="status" tabindex="-1">${pEsc(msg)}</p>
    ${!available ? `<section class="card empty" role="alert">
      <h2 style="margin-top:0">Practice history unavailable</h2>
      <p style="margin-bottom:0">This browser could not read your demo log. Check its storage settings. No saved entries were changed.</p></section>`
    : list.length ? `<section class="progress-summary" aria-label="Log summary">
      <p id="log-count"><strong>${countLabel(list.length, "entry", "entries")}</strong></p>
      <p id="log-days">${countLabel(days.length, "practice date")}</p>
      <p class="note">Repeat attempts appear as separate entries. Newest practice dates first.</p>
      </section>
      ${days.map(d => {
        const rows = list.filter(e => e.day === d);
        return `<section class="log-day" aria-labelledby="log-day-${pEsc(d)}">
          <header class="log-day-heading"><h2 id="log-day-${pEsc(d)}"><time datetime="${pEsc(d)}">${pEsc(dayLabel(d))}</time></h2>
          <span class="note">${countLabel(rows.length, "entry", "entries")}</span></header>
          <ul class="log-list">${rows.map(e => `<li class="log-item"><div class="log-detail"><strong>${pEsc(e.name)}</strong><span class="entry-label">Simulated entry</span>
            <time class="menu-desc" datetime="${pEsc(e.at)}">${pEsc(entryTime(e))}</time>
            ${e.checkIn ? `<span class="menu-desc">Check-in: ${pEsc(e.checkIn)}</span>` : ""}</div>
            <button type="button" class="link-btn" data-del="${pEsc(e.id)}" aria-label="Delete entry for ${pEsc(e.name)}, ${pEsc(dayLabel(e.day))}, ${pEsc(entryTime(e))}">Delete</button></li>`).join("")}</ul>
        </section>`;
      }).join("")}`
    : `<section class="card empty"><h2 style="margin-top:0">No practices logged yet</h2>
      <p style="margin:0">Choose an example journey, try its suggested practice, then tap “Log this practice”. Your first entry will appear here.</p></section>`}
    <a class="btn" href="#/activities">Explore example journeys</a>
    <a class="btn btn-secondary" href="#/practices">Browse practices</a>
    ${available && list.length ? `<button type="button" class="btn btn-danger" id="log-clear">Delete all entries</button>` : ""}
    <p class="note log-privacy">Simulated demo entries stay in this browser; no account or server is used. Leave demo or delete entries to clear them. This is a demonstration of practice tracking, not a score, health record or proof of real behaviour.</p>`;
  const failed = "This browser didn't save that change.";
  const update = text => { drawProgress(text); box.querySelector(".log-msg").focus({ preventScroll: true }); };
  box.querySelectorAll("[data-del]").forEach(b => confirmTap(b, "Confirm delete", () => update(practiceLog.remove(b.dataset.del) ? "Entry deleted." : failed)));
  const clear = box.querySelector("#log-clear");
  if (clear) confirmTap(clear, "Confirm delete all entries", () => update(practiceLog.clear() ? "All entries deleted." : failed));
}
