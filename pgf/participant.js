// Personal Growth Framework – participant view of saved content (Task 2, Subtask 3)
// Every screen here is drawn from loadContent(), so changes made on the admin
// screen show up without any code edits.
// Routes: #/activities, #/activity/<id>, #/practices, #/practice/<id>

const pEsc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const P_AREAS = { sleep: "Sleep", study: "Study", movement: "Movement", phone: "Phone use", general: "General" };

function activitiesScreen() {
  return `<p class="step-tag">Learn · Experience</p><h1>Activities</h1>
    <p class="lead">Choose a short activity to explore a moment when a plan slips.</p><div id="pv"><p>Loading…</p></div>`;
}
function practicesScreen() {
  return `<p class="step-tag">Apply</p><h1>Practices</h1>
    <p class="lead">Explore optional example practices. ${DEMO_SCOPE}</p><div id="pv"><p>Loading…</p></div>`;
}
function activityDetailScreen() { return `<div id="pv"><p>Loading…</p></div>`; }
function practiceDetailScreen() { return `<div id="pv"><p>Loading…</p></div>`; }

function participantAfterRender(path) {
  const box = document.getElementById("pv");
  if (!box) return;
  loadContent()
    .then(({ content: c }) => {
      const id = decodeURIComponent(path.split("/")[2] || "");
      if (path === "/activities") box.innerHTML = activityList(c);
      else if (path === "/practices") box.innerHTML = practiceList(c);
      else if (path.startsWith("/activity/")) drawActivity(box, c, id);
      else if (path.startsWith("/practice/")) drawPractice(box, c, id);
    })
    .catch(() => { box.innerHTML = `<section class="card empty"><p style="margin:0">Content could not be loaded. Open the app through its link, not as a file.</p></section>`; });
}

// ---------- Lists ----------
const tagChip = (c, id) => { const t = c.outcomeTags.find(x => x.id === id); return `<span class="tag">${pEsc(t ? t.label : id)}</span>`; };

function activityList(c) {
  if (!c.activities.length) return `<p class="card empty">No activities yet.</p>`;
  const journeys = c.activities.filter(a => a.journeyTitle);
  const others = c.activities.filter(a => !a.journeyTitle);
  const card = a => `<a class="menu-item${a.journeyTitle ? " journey" : ""}" href="#/activity/${encodeURIComponent(a.id)}">
      <span class="menu-title">${pEsc(a.journeyTitle || a.title)}</span>
      ${a.journeyTitle ? `<span class="journey-activity">${pEsc(a.title)}</span>` : ""}
      <span class="menu-desc">${pEsc(a.journeyTitle ? (a.type === "story" ? "Story" : a.type === "experiment" ? "Experiment" : ACTIVITY_TYPES[a.type]) : ACTIVITY_TYPES[a.type] || a.type)} · ${pEsc(a.minutes)} min${a.simulated ? " · Simulated example" : ""}</span>
      <span class="menu-desc">${pEsc(a.summary)}</span>
    </a>`;
  return `
    ${journeys.length ? `<section aria-labelledby="journey-heading"><h2 id="journey-heading" style="margin-top:0">Example journeys</h2>
      <p class="note">Made-up scenarios and fictional names, not real participants. Choose, reflect, try a practice, then log a simulated attempt if you wish.</p>
      <div class="menu" id="journey-list">${journeys.map(card).join("")}</div></section>` : ""}
    ${others.length ? `${journeys.length ? "<h2>More activities</h2>" : ""}<div class="menu">${others.map(card).join("")}</div>` : ""}`;
}

function practiceList(c) {
  if (!c.practices.length) return `<p class="card empty">No practices yet.</p>`;
  return `<div class="menu">${c.practices.map(p => `
    <a class="menu-item practice" href="#/practice/${encodeURIComponent(p.id)}">
      <span class="menu-title">${pEsc(p.name)}</span>
      <span class="menu-desc">${pEsc(p.whenToUse)}</span>
    </a>`).join("")}</div>`;
}

// ---------- One activity ----------
function drawActivity(box, c, id) {
  const a = c.activities.find(x => x.id === id);
  if (!a) { box.innerHTML = `<h1>Activity not found</h1><a class="btn btn-secondary" href="#/activities">All activities</a>`; return; }
  const quiz = a.type === "quiz";
  box.innerHTML = `
    <a class="back" href="#/activities">← All activities</a>
    <p class="badges"><span class="badge">${pEsc(ACTIVITY_TYPES[a.type] || a.type)}</span>${a.simulated ? `<span class="badge badge-sim">Simulated example</span>` : ""}</p>
    ${a.journeyTitle ? `<p class="step-tag">${pEsc(a.journeyTitle)}</p>` : ""}
    <h1>${pEsc(a.title)}</h1>
    <p class="note">${pEsc(P_AREAS[a.area] || a.area)} · about ${pEsc(a.minutes)} min</p>
    <section class="card">${a.content.map(p => `<p>${pEsc(p)}</p>`).join("")}</section>
    ${quiz ? quizBlock(a) : choiceBlock(a)}
    <div id="ending" hidden></div>`;
  quiz ? wireQuiz(box, c, a) : wireChoice(box, c, a);
}

// ---------- Choice record (this visit only) ----------
// Remembers which option was picked in each activity, in this browser tab
// only (sessionStorage). It is cleared by "Leave demo" or closing the tab.
// No personal details: just activity id + option id.
const CHOICE_KEY = "pgf-choices";
const choices = {
  all() { try { return JSON.parse(sessionStorage.getItem(CHOICE_KEY) || "{}"); } catch (e) { return {}; } },
  get(activityId) { return this.all()[activityId] || null; },
  last() { return this.all()._last || null; },
  record(activityId, optionId) {
    const all = this.all();
    all[activityId] = { optionId };
    all._last = { activityId, optionId };
    try { sessionStorage.setItem(CHOICE_KEY, JSON.stringify(all)); } catch (e) {}
  },
};

// Questions for the option picked; shared ones if that option has none.
function reflectionFor(cp, o) {
  return (o.reflectionQuestions && o.reflectionQuestions.length) ? o.reflectionQuestions : (cp.reflectionQuestions || []);
}

function choiceBlock(a) {
  const cp = a.choicePoint;
  return `
    <section class="card" id="choice-step" aria-labelledby="cp-h">
      <p class="step-count">Step 1 of 3 · Choose</p>
      <h2 id="cp-h" style="margin-top:0">${pEsc(cp.prompt)}</h2>
      <div id="last-choice"></div>
      <div class="choices">${cp.options.map(o => `<button type="button" class="choice" data-opt="${pEsc(o.id)}">${pEsc(o.text)}</button>`).join("")}</div>
    </section>
    <section class="card" id="outcome-step" tabindex="-1" hidden></section>`;
}

function wireChoice(box, c, a) {
  const cp = a.choicePoint;
  const step1 = box.querySelector("#choice-step"), step2 = box.querySelector("#outcome-step"), end = box.querySelector("#ending");

  const showOutcome = (o, scroll) => {
    choices.record(a.id, o.id);
    step1.hidden = true; end.hidden = true;
    step2.innerHTML = `
      <p class="step-count">Step 2 of 3 · What happened</p>
      <p class="you-chose">You chose: <strong>${pEsc(o.text)}</strong></p>
      ${o.outcome ? `<h2 style="margin-top:0">${pEsc(o.outcome)}</h2>` : ""}
      <div class="feedback"><p style="margin:0">${pEsc(o.feedback)}</p>
        ${o.outcomeTags.length ? `<p class="note" style="margin:8px 0 0">This choice is often linked to: ${o.outcomeTags.map(t => tagChip(c, t)).join("")}</p>` : ""}</div>
      <div class="reflect" id="reflect" aria-labelledby="reflect-h">
        <h3 id="reflect-h" style="margin-top:0">Reflect on your choice</h3>
        <ul class="steps">${reflectionFor(cp, o).map(q => `<li>${pEsc(q)}</li>`).join("")}</ul>
        <p class="note">Take a moment with these fictional prompts. There are no right answers, and nothing you think here is saved.</p>
        <p class="demo-scope" style="margin-bottom:0">${DEMO_SCOPE}</p>
      </div>
      <button type="button" class="btn" id="to-practice">I've thought about it. Show me a practice</button>
      <button type="button" class="btn btn-secondary" id="again">Try another choice</button>`;
    step2.hidden = false;
    step2.querySelector("#to-practice").addEventListener("click", () => {
      showEnding(box, c, a, o.outcomeTags, "", o);
      end.scrollIntoView({ block: "start" });
      end.querySelector("#suggested-heading")?.focus({ preventScroll: true });
    });
    step2.querySelector("#again").addEventListener("click", () => {
      step2.hidden = true; end.hidden = true; step1.hidden = false;
      markLast(); step1.scrollIntoView({ block: "start" });
    });
    if (scroll) { step2.scrollIntoView({ block: "start" }); step2.focus({ preventScroll: true }); }
  };

  const markLast = () => {
    const prev = choices.get(a.id), o = prev && cp.options.find(x => x.id === prev.optionId);
    box.querySelectorAll(".choice").forEach(b => b.classList.toggle("was", !!o && b.dataset.opt === o.id));
    box.querySelector("#last-choice").innerHTML = o
      ? `<p class="note" style="margin:0 0 8px">Last time you chose "${pEsc(o.text)}". You can pick the same or try another.</p>` : "";
  };

  box.querySelectorAll(".choice").forEach(btn => btn.addEventListener("click", () => {
    showOutcome(cp.options.find(x => x.id === btn.dataset.opt), true);
  }));
  markLast();
}

function quizBlock(a) {
  return a.questions.map((q, i) => `
    <section class="card quiz-q" data-q="${i}" aria-labelledby="q${i}">
      <p class="note" style="margin:0">Question ${i + 1} of ${a.questions.length}</p>
      <p id="q${i}"><strong>${pEsc(q.question)}</strong></p>
      <div class="choices">${q.options.map((o, j) => `<button type="button" class="choice" data-q="${i}" data-a="${j}" aria-pressed="false">${pEsc(o)}</button>`).join("")}</div>
      <div class="q-result" aria-live="polite"></div>
    </section>`).join("");
}

function wireQuiz(box, c, a) {
  const answered = {};
  box.querySelectorAll(".choice").forEach(btn => btn.addEventListener("click", () => {
    const i = +btn.dataset.q, j = +btn.dataset.a, q = a.questions[i];
    if (i in answered) return;                       // one try per question
    answered[i] = j === q.answerIndex;
    const sec = box.querySelector(`.quiz-q[data-q="${i}"]`);
    sec.querySelectorAll(".choice").forEach(b => {
      b.disabled = true;
      if (+b.dataset.a === q.answerIndex) b.classList.add("right");
      if (b === btn) b.setAttribute("aria-pressed", "true");
    });
    sec.querySelector(".q-result").innerHTML = `<div class="feedback${answered[i] ? "" : " neutral"}"><p style="margin:0"><strong>${answered[i] ? "That's the one." : "Not quite."}</strong> ${pEsc(q.explanation)}</p></div>`;
    if (Object.keys(answered).length === a.questions.length) {
      const right = Object.values(answered).filter(Boolean).length;
      showEnding(box, c, a, [], `You picked ${right} of ${a.questions.length} the way the examples suggest. There are no grades.`);
    }
  }));
}

function showEnding(box, c, a, choiceTags, lead = "", chosen = null) {
  const byId = id => c.practices.find(p => p.id === id);
  // 1. The practice mapped to this choice (outcome → practice map in content.json).
  const mapped = chosen && chosen.practiceId ? byId(chosen.practiceId) : null;
  // 2. Otherwise / additionally: the activity's suggested practices.
  const rest = a.matchingPracticeIds.map(byId).filter(p => p && p !== mapped);
  const main = mapped ? [mapped] : rest.splice(0, rest.length);
  const card = (p, cls = "") => `<a class="menu-item practice ${cls}" href="#/practice/${encodeURIComponent(p.id)}">
      <span class="menu-title">${pEsc(p.name)}</span><span class="menu-desc">${pEsc(p.ifThen)}</span></a>`;
  const end = box.querySelector("#ending");
  end.innerHTML = `
    ${chosen ? `<p class="step-count">Step 3 of 3 · Try a practice</p>` : ""}
    ${lead ? `<p class="feedback">${pEsc(lead)}</p>` : ""}
    ${a.reflectionQuestions.length ? `<section class="card"><h2 style="margin-top:0">Before you go</h2><ul class="steps">${a.reflectionQuestions.map(q => `<li>${pEsc(q)}</li>`).join("")}</ul></section>` : ""}
    <h2 id="suggested-heading" tabindex="-1">${mapped ? "Suggested for your choice" : "Suggested practice"}</h2>
    ${chosen ? `<p class="note" style="margin-top:0">Because you chose "${pEsc(chosen.text)}"${chosen.outcome ? ` (${pEsc(chosen.outcome)})` : ""}.</p>` : ""}
    <div class="menu" id="main-practice">${main.map(p => card(p, mapped ? "mapped" : "")).join("")}</div>
    ${mapped && rest.length ? `<details class="more"><summary>More practices to explore (${rest.length})</summary><div class="menu">${rest.map(p => card(p)).join("")}</div></details>` : ""}
    <p class="note">Try the practice if you want to, then log a simulated attempt in Progress. ${DEMO_SCOPE}</p>
    ${chosen ? `<button type="button" class="btn btn-secondary" id="again2">Try another choice</button>` : ""}
    <a class="btn btn-secondary" href="#/activities">Not now – back to activities</a>`;
  end.hidden = false;
  const again2 = end.querySelector("#again2");
  if (again2) again2.addEventListener("click", () => box.querySelector("#again").click());
}

// ---------- One practice ----------
function drawPractice(box, c, id) {
  const p = c.practices.find(x => x.id === id);
  if (!p) { box.innerHTML = `<h1>Practice not found</h1><a class="btn btn-secondary" href="#/practices">All practices</a>`; return; }
  const usedBy = c.activities.filter(a => a.matchingPracticeIds.includes(p.id));
  const last = choices.last();
  const la = last && c.activities.find(x => x.id === last.activityId);
  const lo = la && la.choicePoint && la.choicePoint.options.find(x => x.id === last.optionId);
  const fromChoice = lo && (lo.practiceId ? lo.practiceId === p.id : la.matchingPracticeIds.includes(p.id));
  box.innerHTML = `
    <a class="back" href="#/practices">← All practices</a>
    ${fromChoice ? `<div class="from-choice"><p style="margin:0">Suggested because you chose <strong>"${pEsc(lo.text)}"</strong>${lo.outcome ? ` (${pEsc(lo.outcome)})` : ""} in <em>${pEsc(la.title)}</em>.</p>
      <a href="#/activity/${encodeURIComponent(la.id)}">Back to that activity</a></div>` : ""}
    <p class="badges"><span class="badge badge-prac">Example practice</span></p>
    <h1>${pEsc(p.name)}</h1>
    <p class="lead">${pEsc(p.purpose)}</p>
    <p class="note">About ${pEsc(p.minutes)} min · ${p.steps.length} steps · Optional, stop any time</p>
    <p class="demo-scope">${DEMO_SCOPE}</p>
    <button type="button" class="btn" id="start-practice">Start practice</button>
    <p><strong>When to use it:</strong> ${pEsc(p.whenToUse)}</p>
    <section class="card plan"><p class="label" style="margin:0 0 4px">Your if-then plan</p><p style="margin:0">${pEsc(p.ifThen)}</p></section>
    <section class="card"><h2 style="margin-top:0">Steps</h2><ol class="steps">${p.steps.map(s => `<li>${pEsc(s)}</li>`).join("")}</ol>
      <p class="note" style="margin-bottom:0">Linked to: ${p.forOutcomeTags.map(t => tagChip(c, t)).join("")}</p></section>
    <section class="card" id="log-box"></section>
    <p class="note">If things feel hard to manage, you can call Tele-MANAS on 14416 (free, 24×7).</p>
    ${usedBy.length ? `<h2>Suggested after these activities</h2><div class="menu">${usedBy.map(a => `<a class="menu-item" href="#/activity/${encodeURIComponent(a.id)}"><span class="menu-title">${pEsc(a.title)}</span><span class="menu-desc">${pEsc(ACTIVITY_TYPES[a.type] || a.type)}</span></a>`).join("")}</div>` : ""}
    <a class="btn btn-secondary" href="#/practices">Back to practices</a>`;
  box.querySelector("#start-practice").addEventListener("click", () => runPractice(box, c, p));
  drawLogBox(box.querySelector("#log-box"), p, true);
}

// ---------- Guided practice: start → one step at a time → finish ----------
// Works for every practice in content.json. Each step can be skipped, and the
// practice can be stopped at any point. Nothing is logged unless the
// participant taps "Log this practice" (log.js).
function runPractice(box, c, p) {
  const total = p.steps.length, skipped = new Set();
  let i = 0;
  const show = html => {
    box.innerHTML = `<div id="run"><p class="demo-scope">${DEMO_SCOPE}</p>${html}</div>`;
    window.scrollTo(0, 0);
    box.querySelector("h1").focus({ preventScroll: true });
  };
  const on = (id, fn) => { const el = box.querySelector(id); if (el) el.addEventListener("click", fn); };
  const overview = () => { drawPractice(box, c, p.id); window.scrollTo(0, 0); };
  const restart = () => { i = 0; skipped.clear(); step(); };

  const step = () => {
    const last = i === total - 1;
    show(`
      <p class="note" style="margin:0">${pEsc(p.name)}</p>
      <h1 class="run-count" tabindex="-1">Step ${i + 1} of ${total}</h1>
      <div class="run-bar" aria-hidden="true"><i style="width:${(i + 1) / total * 100}%"></i></div>
      <section class="card run-step"><p>${pEsc(p.steps[i])}</p></section>
      <button type="button" class="btn" id="run-next">${last ? "Finish" : "Next step"}</button>
      <div class="run-row">
        ${i ? `<button type="button" class="btn btn-secondary" id="run-back">Back</button>` : ""}
        <button type="button" class="btn btn-secondary" id="run-skip">Skip step</button>
      </div>
      <button type="button" class="run-stop" id="run-stop">Stop practice</button>`);
    const forward = () => { if (last) finish(); else { i++; step(); } };
    on("#run-next", () => { skipped.delete(i); forward(); });
    on("#run-skip", () => { skipped.add(i); forward(); });
    on("#run-back", () => { i--; step(); });
    on("#run-stop", stop);
  };

  const finish = () => {
    const all = skipped.size === total;
    show(`
      <p class="badges"><span class="badge badge-prac">${all ? "Steps skipped" : "Finished"}</span></p>
      <h1 tabindex="-1">${all ? "You've reached the end" : "Practice finished"}</h1>
      <p class="lead">${pEsc(all ? "You skipped every step, and that's okay. You can come back to this whenever you like." : p.finishMessage || "That's the last step. You can stop here.")}</p>
      ${!all && skipped.size ? `<p class="note">You skipped ${skipped.size} step${skipped.size > 1 ? "s" : ""}. That's okay.</p>` : ""}
      ${all ? "" : `<section class="card" id="log-box"></section>`}
      ${!all && p.logPrompt.followUp ? `<section class="reflect"><h2 style="margin-top:0">Something to think about <span class="optional">(optional)</span></h2>
        <p>${pEsc(p.logPrompt.followUp)}</p><p class="note" style="margin-bottom:0">Just for you. There's nothing to type or send.</p></section>` : ""}
      <button type="button" class="btn btn-secondary" id="run-again">Try this practice again</button>
      <a class="btn btn-secondary" href="#/practices">Back to practices</a>`);
    if (!all) drawLogBox(box.querySelector("#log-box"), p, false);
    on("#run-again", restart);
  };

  const stop = () => {
    show(`
      <p class="badges"><span class="badge">Stopped</span></p>
      <h1 tabindex="-1">That's okay</h1>
      <p class="lead">You can stop any time. This practice is here if you want it later.</p>
      <button type="button" class="btn" id="run-resume">Go back to step ${i + 1}</button>
      <button type="button" class="btn btn-secondary" id="run-overview">See the practice again</button>
      <a class="btn btn-secondary" href="#/practices">Back to practices</a>
      <p class="note">If things feel hard to manage, you can call Tele-MANAS on 14416 (free, 24×7).</p>`);
    on("#run-resume", step);
    on("#run-overview", overview);
  };
  step();
}
