// Personal Growth Framework – admin add and edit screen (Task 2, Subtask 2)
// Routes:  #/admin/activities   list of activities (default)
//          #/admin/practices    list of practices
//          #/admin/activity/new  or  #/admin/activity/<id>   activity form
//          #/admin/practice/new  or  #/admin/practice/<id>   practice form
// Content is read with loadContent() and saved with saveContent() (content.js).

let ADMIN = { content: null, source: null, flash: "", flashLink: "", dirty: false };

// Unsaved-changes guard: if a form has been changed, tapping a link asks first.
document.addEventListener("click", e => {
  const link = e.target.closest("a[href^='#']");
  if (!link || link.matches("[data-jump], .skip-link") || !ADMIN.dirty || !document.getElementById("form")) return;
  e.preventDefault();
  const bar = document.getElementById("leave-bar");
  bar.hidden = false;
  bar.querySelector("#leave-go").onclick = () => { ADMIN.dirty = false; location.hash = link.getAttribute("href"); };
  bar.querySelector("#leave-stay").onclick = () => { bar.hidden = true; };
  bar.scrollIntoView({ block: "center" });
  bar.querySelector("#leave-stay").focus();
}, true);
window.addEventListener("beforeunload", e => { if (ADMIN.dirty && document.getElementById("form")) { e.preventDefault(); e.returnValue = ""; } });

const AREA_LABELS = { sleep: "Sleep", study: "Study", movement: "Movement", phone: "Phone use", general: "General" };
const SIM_LINE = "This is a simulated scenario, not a real participant's experience.";

const aEsc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const lines = s => String(s || "").split("\n").map(x => x.trim()).filter(Boolean);
const slug = s => String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 30) || "item";

function adminScreen() {
  return `<p class="badge">Team tool</p><div id="admin"><p>Loading content…</p></div>`;
}

function afterRender(path) {
  if (!path.startsWith("/admin")) return;
  const box = document.getElementById("admin");
  const go = () => adminDraw(path, box);
  if (ADMIN.content) return go();
  loadContent()
    .then(r => { ADMIN.content = r.content; ADMIN.source = r.source; go(); })
    .catch(() => {
      box.innerHTML = `<h1>Edit content</h1><section class="card form-errors"><p><strong>Could not read data/content.json.</strong></p>
        <p style="margin:0">Open the app through its link or a local server, not by double-clicking the file.</p></section>`;
    });
}

function adminDraw(path, box) {
  ADMIN.dirty = false;
  const parts = path.split("/").filter(Boolean);   // ["admin", "activity", "new"]
  const kind = parts[1] || "activities";
  if (kind === "activity" || kind === "practice") {
    box.innerHTML = kind === "activity" ? activityForm(parts[2]) : practiceForm(parts[2]);
    wireForm(kind, parts[2], box);
  } else {
    box.innerHTML = adminList(kind === "practices" ? "practices" : "activities");
    wireList(box);
  }
}

// ---------- List ----------
function adminList(tab) {
  const c = ADMIN.content;
  const items = tab === "activities" ? c.activities : c.practices;
  const flash = ADMIN.flash, flashLink = ADMIN.flashLink; ADMIN.flash = ""; ADMIN.flashLink = "";
  const card = tab === "activities"
    ? a => `<a class="menu-item" href="#/admin/activity/${encodeURIComponent(a.id)}">
        <span class="menu-title">${aEsc(a.title)}</span>
        ${a.journeyTitle ? `<span class="menu-desc">Example journey: ${aEsc(a.journeyTitle)}</span>` : ""}
        <span class="menu-desc">${aEsc(ACTIVITY_TYPES[a.type] || a.type)} · ${aEsc(AREA_LABELS[a.area] || a.area)} · ${aEsc(a.minutes)} min${a.simulated ? " · Simulated" : ""}</span>
        <span class="menu-desc">Practice: ${aEsc(a.matchingPracticeIds.map(id => (c.practices.find(p => p.id === id) || {}).name || id).join(", "))}</span></a>`
    : p => `<a class="menu-item practice" href="#/admin/practice/${encodeURIComponent(p.id)}">
        <span class="menu-title">${aEsc(p.name)}</span>
        <span class="menu-desc">Practice · ${aEsc(AREA_LABELS[p.area] || p.area)} · ${p.steps.length} steps</span>
        <span class="menu-desc">${aEsc(p.ifThen)}</span></a>`;
  return `
    <h1>Edit content</h1>
    <p class="lead">Add and edit the demo activities and practices participants see.</p>
    <p class="demo-scope">${DEMO_SCOPE} Use simulated examples and fictional names only. Do not enter real personal or sensitive data.</p>
    ${flash ? `<div class="flash" role="status"><p style="margin:0">${aEsc(flash)}</p>${flashLink ? `<a class="btn btn-secondary" style="margin-top:8px" href="${flashLink}">View as participant →</a>` : ""}</div>` : ""}
    <div class="seg" role="tablist" aria-label="Content type">
      <a href="#/admin/activities" role="tab" aria-selected="${tab === "activities"}">Activities (${c.activities.length})</a>
      <a href="#/admin/practices" role="tab" aria-selected="${tab === "practices"}">Practices (${c.practices.length})</a>
    </div>
    <a class="btn" href="#/admin/${tab === "activities" ? "activity" : "practice"}/new">+ Add ${tab === "activities" ? "activity" : "practice"}</a>
    <div class="menu" style="margin-top:16px">${items.map(card).join("") || `<p class="card empty">None yet.</p>`}</div>

    <section class="card">
      <h2 style="margin-top:0">Where changes are saved</h2>
      <p class="note" style="margin-top:0">${ADMIN.source === "saved"
        ? `Showing edits saved on this device (last saved ${aEsc(ADMIN.content.updatedAt)}).`
        : "Showing the original file, data/content.json. Nothing has been edited on this device yet."}
        Saving here is a demo store in this browser only. To share edits with the team, copy the content and paste it into data/content.json.</p>
      <button type="button" class="btn btn-secondary" id="copy-json">Copy content as JSON</button>
      <p class="note" id="copy-msg" role="status"></p>
      <textarea id="json-out" class="input" rows="6" readonly hidden aria-label="Content as JSON"></textarea>
      <button type="button" class="btn btn-secondary" id="reset">Reset to original file</button>
      <a class="btn btn-secondary" href="check.html">Open content check</a>
    </section>
    <a class="btn btn-secondary" href="#/">Back to the app</a>`;
}

function wireList(box) {
  box.querySelector("#copy-json").addEventListener("click", async () => {
    const text = JSON.stringify(ADMIN.content, null, 2);
    const out = box.querySelector("#json-out"), msg = box.querySelector("#copy-msg");
    try { await navigator.clipboard.writeText(text); msg.textContent = "Copied. Paste it into data/content.json."; }
    catch (e) { out.hidden = false; out.value = text; out.select(); msg.textContent = "Copy the text below."; }
  });
  const reset = box.querySelector("#reset");
  reset.addEventListener("click", () => {
    if (reset.dataset.sure !== "1") {
      reset.dataset.sure = "1"; reset.textContent = "Tap again to remove all edits on this device";
      setTimeout(() => { reset.dataset.sure = ""; reset.textContent = "Reset to original file"; }, 4000);
      return;
    }
    resetContent(); ADMIN.content = null; ADMIN.flash = "Edits removed. Showing the original file.";
    afterRender(location.hash.replace(/^#/, ""));
  });
}

// ---------- Shared form pieces ----------
const field = (id, label, input, hint = "", req = true) => `
  <div class="field" data-field="${id}">
    <label class="label" for="${id}">${label}${req ? "" : ' <span class="optional">(optional)</span>'}</label>
    ${hint ? `<p class="note hint">${hint}</p>` : ""}
    ${input}
    <p class="field-error" id="${id}-err"></p>
  </div>`;
const text = (id, v, max = 120) => `<input class="input" id="${id}" type="text" maxlength="${max}" value="${aEsc(v)}">`;
const area = (id, v, rows = 3) => `<textarea class="input" id="${id}" rows="${rows}">${aEsc(v)}</textarea>`;
const select = (id, v, opts) => `<select class="input" id="${id}">${Object.entries(opts).map(([k, l]) => `<option value="${k}"${k === v ? " selected" : ""}>${aEsc(l)}</option>`).join("")}</select>`;
const checks = (name, chosen, opts) => `<div class="checks" id="${name}">${opts.map(o =>
  `<label class="chk"><input type="checkbox" name="${name}" value="${aEsc(o.id)}"${chosen.includes(o.id) ? " checked" : ""}> ${aEsc(o.label)}</label>`).join("")}</div>`;
const checked = (root, name) => [...root.querySelectorAll(`input[name="${name}"]:checked`)].map(i => i.value);

function formTop(title, isNew) {
  return `
    <a class="back" href="#/admin/${title === "activity" ? "activities" : "practices"}">← All ${title === "activity" ? "activities" : "practices"}</a>
    <h1>${isNew ? "Add" : "Edit"} ${title}</h1>
    <p class="demo-scope">Demo content only. Use fictional names and simulated examples, not real personal or sensitive data. ${DEMO_SCOPE}</p>
    <div class="form-errors" id="form-errors" tabindex="-1" hidden></div>
    <div class="leave-bar" id="leave-bar" role="alertdialog" aria-label="Unsaved changes" hidden>
      <p style="margin:0 0 8px"><strong>You have unsaved changes.</strong> Leave without saving?</p>
      <button type="button" class="btn" id="leave-stay">Stay and keep editing</button>
      <button type="button" class="btn btn-secondary" id="leave-go">Leave without saving</button>
    </div>`;
}
function formBottom(isNew) {
  return `
    <button type="submit" class="btn">Save</button>
    <a class="btn btn-secondary" href="#/admin">Cancel</a>
    ${isNew ? "" : `<button type="button" class="btn btn-danger" id="delete">Delete</button>`}`;
}

// ---------- Activity form ----------
function blankActivity() {
  return { id: "", type: "story", title: "", simulated: true, area: "sleep", minutes: 10, summary: "", content: [],
    choicePoint: { prompt: "", options: [{ id: "a", text: "", feedback: "", outcomeTags: [] }, { id: "b", text: "", feedback: "", outcomeTags: [] }], reflectionQuestions: [] },
    questions: [], reflectionQuestions: [], outcomeTags: [], matchingPracticeIds: [] };
}

function activityForm(id, draft) {
  const c = ADMIN.content, isNew = id === "new";
  const a = draft || (isNew ? blankActivity() : c.activities.find(x => x.id === id));
  if (!a) return `<h1>Not found</h1><a class="btn btn-secondary" href="#/admin">Back to content</a>`;
  const cp = a.choicePoint || { prompt: "", options: [{ id: "a", text: "", feedback: "", outcomeTags: [] }, { id: "b", text: "", feedback: "", outcomeTags: [] }], reflectionQuestions: [] };
  const qs = a.questions.length ? a.questions : [{ question: "", options: [], answerIndex: 0, explanation: "" }];
  const isQuiz = a.type === "quiz";
  return `
  <form id="form" novalidate>
    ${formTop("activity", isNew)}
    <fieldset class="card"><legend>Basics</legend>
      ${field("a-type", "Activity type", select("a-type", a.type, ACTIVITY_TYPES))}
      ${field("a-title", "Title", text("a-title", a.title, 60))}
      ${field("a-journey", "Example journey title", text("a-journey", a.journeyTitle || "", 80), "For a featured simulated choice-based journey. Leave blank for ordinary activities.", false)}
      ${field("a-summary", "One-line summary", text("a-summary", a.summary, 160), "Shown before the activity starts.")}
      <div class="row2">
        ${field("a-area", "Area", select("a-area", a.area, AREA_LABELS))}
        ${field("a-minutes", "Minutes", `<input class="input" id="a-minutes" type="number" inputmode="numeric" min="1" max="60" value="${aEsc(a.minutes)}">`)}
      </div>
      <label class="chk"><input type="checkbox" id="a-sim"${a.simulated ? " checked" : ""}> This scenario was made up by the team (simulated)</label>
      <p class="note hint">If ticked, the app adds "${SIM_LINE}" to the content when it is missing.</p>
    </fieldset>

    <fieldset class="card"><legend>Instructions or content</legend>
      ${field("a-content", "Content", area("a-content", a.content.join("\n"), 6), "One paragraph per line. Keep it short.")}
    </fieldset>

    <fieldset class="card" id="cp-box"${isQuiz ? " hidden" : ""}><legend>Choice point</legend>
      ${field("cp-prompt", "Choice question", text("cp-prompt", cp.prompt, 160), "The moment of decision, e.g. \"It is 11:25. What does Meera do next?\"")}
      <div id="opts">${cp.options.map((o, i) => `
        <div class="sub" data-opt="${i}">
          <p class="sub-title">Option ${i + 1}${cp.options.length > 2 ? ` <button type="button" class="link-btn" data-remove-opt="${i}">Remove</button>` : ""}</p>
          ${field(`o${i}-text`, "Choice text", text(`o${i}-text`, o.text, 120))}
          ${field(`o${i}-out`, "Outcome name", text(`o${i}-out`, o.outcome || "", 60), "Short, e.g. \"Worry grows\". Shown after the choice.", false)}
          ${field(`o${i}-fb`, "Feedback after choosing", area(`o${i}-fb`, o.feedback, 2))}
          ${field(`o${i}-prac`, "Practice for this choice", select(`o${i}-prac`, o.practiceId || "", { "": "Use the activity's suggested practices", ...Object.fromEntries(c.practices.map(p => [p.id, p.name])) }), "Shown first, as \"Suggested for your choice\".", false)}
          ${field(`o${i}-reflect`, "Reflection right after this choice", area(`o${i}-reflect`, (o.reflectionQuestions || []).join("\n"), 2), "1–3 questions, one per line. Ask what influenced the choice and what could help next time.")}
          <p class="label">Outcomes this choice points to <span class="optional">(optional)</span></p>
          ${checks(`o${i}-tags`, o.outcomeTags, c.outcomeTags)}
        </div>`).join("")}</div>
      ${cp.options.length < 4 ? `<button type="button" class="btn btn-secondary" id="add-opt">+ Add option</button>` : ""}
      ${field("cp-reflect", "Shared reflection questions", area("cp-reflect", (cp.reflectionQuestions || []).join("\n"), 2), "Used only for a choice that has no questions of its own.", false)}
    </fieldset>

    <fieldset class="card" id="quiz-box"${isQuiz ? "" : " hidden"}><legend>Quiz questions</legend>
      <div id="qs">${qs.map((q, i) => `
        <div class="sub" data-q="${i}">
          <p class="sub-title">Question ${i + 1}${qs.length > 1 ? ` <button type="button" class="link-btn" data-remove-q="${i}">Remove</button>` : ""}</p>
          ${field(`q${i}-text`, "Question", text(`q${i}-text`, q.question, 160))}
          ${field(`q${i}-opts`, "Answers", area(`q${i}-opts`, q.options.join("\n"), 3), "One answer per line.")}
          ${field(`q${i}-ans`, "Number of the correct answer", `<input class="input" id="q${i}-ans" type="number" inputmode="numeric" min="1" value="${q.options.length ? q.answerIndex + 1 : ""}">`, "1 = the first line above.")}
          ${field(`q${i}-exp`, "Why it is correct", area(`q${i}-exp`, q.explanation, 2))}
        </div>`).join("")}</div>
      ${qs.length < 5 ? `<button type="button" class="btn btn-secondary" id="add-q">+ Add question</button>` : ""}
    </fieldset>

    <fieldset class="card"><legend>Ending</legend>
      ${field("a-reflect", "Closing reflection questions", area("a-reflect", a.reflectionQuestions.join("\n"), 2), "One per line.", false)}
      <div class="field" data-field="a-tags"><p class="label">Outcome tags</p>${checks("a-tags", a.outcomeTags, c.outcomeTags)}<p class="field-error" id="a-tags-err"></p></div>
      <div class="field" data-field="a-prac"><p class="label">Suggested matching practice</p>
        ${c.practices.length ? checks("a-prac", a.matchingPracticeIds, c.practices.map(p => ({ id: p.id, label: p.name }))) : `<p class="note">Add a practice first.</p>`}
        <p class="field-error" id="a-prac-err"></p></div>
    </fieldset>
    ${formBottom(isNew)}
  </form>`;
}

function readCP(root) {
  const v = sel => root.querySelector(sel).value.trim();
  return { prompt: v("#cp-prompt"), reflectionQuestions: lines(v("#cp-reflect")),
    options: [...root.querySelectorAll("[data-opt]")].map((el, i) => ({
      id: "abcd"[i], text: v(`#o${i}-text`), feedback: v(`#o${i}-fb`), outcomeTags: checked(root, `o${i}-tags`),
      ...(v(`#o${i}-out`) ? { outcome: v(`#o${i}-out`) } : {}),
      reflectionQuestions: lines(v(`#o${i}-reflect`)),
      ...(v(`#o${i}-prac`) ? { practiceId: v(`#o${i}-prac`) } : {}) })) };
}
function readQs(root) {
  const v = sel => root.querySelector(sel).value.trim();
  return [...root.querySelectorAll("[data-q]")].map((el, i) => {
    const n = parseInt(v(`#q${i}-ans`), 10);
    return { question: v(`#q${i}-text`), options: lines(v(`#q${i}-opts`)), answerIndex: Number.isInteger(n) ? n - 1 : -1, explanation: v(`#q${i}-exp`) };
  });
}
function readActivity(root, id, keepAll = false) {
  const v = sel => root.querySelector(sel).value.trim();
  const type = v("#a-type"), quiz = type === "quiz";
  return {
    id, type, title: v("#a-title"), ...(v("#a-journey") ? { journeyTitle: v("#a-journey") } : {}), simulated: root.querySelector("#a-sim").checked, area: v("#a-area"),
    minutes: parseInt(v("#a-minutes"), 10), summary: v("#a-summary"), content: lines(v("#a-content")),
    choicePoint: quiz && !keepAll ? undefined : readCP(root),
    questions: quiz || keepAll ? readQs(root) : [],
    reflectionQuestions: lines(v("#a-reflect")), outcomeTags: checked(root, "a-tags"), matchingPracticeIds: checked(root, "a-prac"),
  };
}

function checkActivity(a) {
  const e = [];
  const need = (ok, fid, msg) => { if (!ok) e.push([fid, msg]); };
  need(a.title, "a-title", "Add a title.");
  if (a.journeyTitle) {
    need(a.journeyTitle.length <= 80, "a-journey", "Keep the journey title to 80 characters.");
    need(a.simulated && a.type !== "quiz", "a-journey", "A featured journey must be a simulated choice-based activity. Clear the title for an ordinary activity.");
  }
  need(a.summary, "a-summary", "Add a one-line summary.");
  need(Number.isInteger(a.minutes) && a.minutes >= 1 && a.minutes <= 60, "a-minutes", "Enter minutes from 1 to 60.");
  need(a.content.length, "a-content", "Add at least one line of content.");
  if (a.type !== "quiz") {
    need(a.choicePoint.prompt, "cp-prompt", "Add the choice question.");
    a.choicePoint.options.forEach((o, i) => {
      need(o.text, `o${i}-text`, `Add the text for option ${i + 1}.`);
      need(o.feedback, `o${i}-fb`, `Add feedback for option ${i + 1}.`);
    });
    const shared = a.choicePoint.reflectionQuestions.length > 0;
    a.choicePoint.options.forEach((o, i) => {
      need(o.reflectionQuestions.length || shared, `o${i}-reflect`, `Add reflection questions for option ${i + 1}.`);
      need(o.reflectionQuestions.length <= 3, `o${i}-reflect`, `Keep option ${i + 1} to 3 questions or fewer.`);
      if (a.journeyTitle) {
        need(o.reflectionQuestions.length, `o${i}-reflect`, "A featured journey needs reflection specific to this choice.");
        need(o.practiceId, `o${i}-prac`, "Choose a matching practice for this journey choice.");
      }
    });
  } else {
    a.questions.forEach((q, i) => {
      need(q.question, `q${i}-text`, `Add question ${i + 1}.`);
      need(q.options.length >= 2, `q${i}-opts`, `Add at least 2 answers for question ${i + 1}.`);
      need(q.answerIndex >= 0 && q.answerIndex < q.options.length, `q${i}-ans`, `Pick a correct answer between 1 and ${Math.max(q.options.length, 1)} for question ${i + 1}.`);
      need(q.explanation, `q${i}-exp`, `Explain the answer to question ${i + 1}.`);
    });
  }
  need(a.matchingPracticeIds.length, "a-prac", "Pick at least one matching practice.");
  return e;
}

// ---------- Practice form ----------
function blankPractice() {
  return { id: "", name: "", area: "sleep", purpose: "", minutes: 3, finishMessage: "", forOutcomeTags: [], whenToUse: "", ifThen: "If ", steps: [],
    logPrompt: { question: "", options: ["Easy", "Okay", "Tricky"], followUp: "" } };
}

function practiceForm(id) {
  const c = ADMIN.content, isNew = id === "new";
  const p = isNew ? blankPractice() : c.practices.find(x => x.id === id);
  if (!p) return `<h1>Not found</h1><a class="btn btn-secondary" href="#/admin">Back to content</a>`;
  return `
  <form id="form" novalidate>
    ${formTop("practice", isNew)}
    <fieldset class="card"><legend>Basics</legend>
      ${field("p-name", "Practice name", text("p-name", p.name, 60))}
      ${field("p-purpose", "Purpose", text("p-purpose", p.purpose, 160), "One supportive line on what it is for. Don't promise results.")}
      <div class="row2">
        ${field("p-area", "Area", select("p-area", p.area, AREA_LABELS))}
        ${field("p-minutes", "Minutes", `<input class="input" id="p-minutes" type="number" inputmode="numeric" min="1" max="60" value="${aEsc(p.minutes)}">`)}
      </div>
      ${field("p-when", "When to use it", text("p-when", p.whenToUse, 160), "One line, e.g. \"When your phone keeps you up past bedtime.\"")}
    </fieldset>
    <fieldset class="card"><legend>The plan</legend>
      ${field("p-ifthen", "If-then plan", text("p-ifthen", p.ifThen, 200), "Write it as \"If …, then I …\". Use [brackets] for parts the participant fills in.")}
      ${field("p-steps", "Steps", area("p-steps", p.steps.join("\n"), 5), "One step per line, in order. Participants see them one at a time.")}
      ${field("p-finish", "Finish message", text("p-finish", p.finishMessage || "", 160), "Shown after the last step.", false)}
      <div class="field" data-field="p-tags"><p class="label">Helps with these outcomes</p>${checks("p-tags", p.forOutcomeTags, c.outcomeTags)}<p class="field-error" id="p-tags-err"></p></div>
    </fieldset>
    <fieldset class="card"><legend>Optional check-in when logging</legend>
      ${field("p-logq", "Check-in question", text("p-logq", p.logPrompt.question, 160), "Asked after practising, e.g. \"How was the pause?\" Participants can leave it blank.")}
      ${field("p-logopts", "Answer choices", area("p-logopts", p.logPrompt.options.join("\n"), 3), "One per line, at least 2. Keep them simple; no personal details.")}
      ${field("p-follow", "Follow-up question", text("p-follow", p.logPrompt.followUp || "", 160), "", false)}
    </fieldset>
    ${formBottom(isNew)}
  </form>`;
}

function readPractice(root, id) {
  const v = sel => root.querySelector(sel).value.trim();
  const p = { id, name: v("#p-name"), area: v("#p-area"), purpose: v("#p-purpose"), minutes: parseInt(v("#p-minutes"), 10), forOutcomeTags: checked(root, "p-tags"), whenToUse: v("#p-when"),
    ifThen: v("#p-ifthen"), steps: lines(v("#p-steps")), logPrompt: { question: v("#p-logq"), options: lines(v("#p-logopts")) } };
  if (v("#p-finish")) p.finishMessage = v("#p-finish");
  if (v("#p-follow")) p.logPrompt.followUp = v("#p-follow");
  return p;
}

function checkPractice(p) {
  const e = [];
  const need = (ok, fid, msg) => { if (!ok) e.push([fid, msg]); };
  need(p.name, "p-name", "Add a practice name.");
  need(p.purpose, "p-purpose", "Say what the practice is for.");
  need(Number.isInteger(p.minutes) && p.minutes >= 1 && p.minutes <= 60, "p-minutes", "Enter minutes from 1 to 60.");
  need(p.whenToUse, "p-when", "Say when to use it.");
  need(/^if\b.+\bthen\b.+/i.test(p.ifThen), "p-ifthen", "Write the plan as \"If …, then …\".");
  need(p.steps.length, "p-steps", "Add at least one step.");
  need(p.forOutcomeTags.length, "p-tags", "Pick at least one outcome it helps with.");
  need(p.logPrompt.question, "p-logq", "Add the check-in question.");
  need(p.logPrompt.options.length >= 2, "p-logopts", "Add at least 2 answer choices.");
  return e;
}

// ---------- Form behaviour ----------
function showErrors(box, errs, extra = [], heading = "") {
  box.querySelectorAll(".field-error").forEach(el => { el.textContent = ""; });
  box.querySelectorAll(".input.invalid").forEach(el => { el.classList.remove("invalid"); el.removeAttribute("aria-invalid"); el.removeAttribute("aria-describedby"); });
  const sum = box.querySelector("#form-errors");
  if (!errs.length && !extra.length) { sum.hidden = true; return; }
  errs.forEach(([fid, msg]) => {
    const m = box.querySelector(`#${fid}-err`); if (m) m.textContent = msg;
    const inp = box.querySelector(`#${fid}`); if (inp) { inp.classList.add("invalid"); inp.setAttribute("aria-invalid", "true"); inp.setAttribute("aria-describedby", `${fid}-err`); }
  });
  const n = errs.length + extra.length;
  sum.innerHTML = `<p><strong>${aEsc(heading || `Please fix ${n} thing${n > 1 ? "s" : ""} before saving:`)}</strong></p><ul class="steps">${
    errs.map(([fid, msg]) => `<li><button type="button" class="error-jump" data-jump="${fid}">${aEsc(msg)}</button></li>`).join("")}${extra.map(m => `<li>${aEsc(m)}</li>`).join("")}</ul>`;
  sum.hidden = false;
  sum.querySelectorAll("[data-jump]").forEach(a => a.addEventListener("click", ev => {
    ev.preventDefault();
    const target = box.querySelector(`#${a.dataset.jump}`);
    const t = target && target.matches("input, select, textarea") ? target : box.querySelector(`[data-field="${a.dataset.jump}"] input`);
    if (t) { t.scrollIntoView({ block: "center" }); t.focus({ preventScroll: true }); }
  }));
  sum.focus();
}

function wireForm(kind, id, box) {
  const form = box.querySelector("#form");
  if (!form) return;
  const isNew = id === "new";
  const c = ADMIN.content;
  const list = kind === "activity" ? c.activities : c.practices;
  form.addEventListener("input", () => { ADMIN.dirty = true; });
  form.addEventListener("change", () => { ADMIN.dirty = true; });

  if (kind === "activity") {
    form.querySelector("#a-type").addEventListener("change", e => {
      const quiz = e.target.value === "quiz";
      form.querySelector("#cp-box").hidden = quiz;
      form.querySelector("#quiz-box").hidden = !quiz;
      if (quiz && isNew) form.querySelector("#a-sim").checked = false;   // a quiz is rarely a made-up scenario
    });
    // Add/remove options or questions: rebuild the form from what is typed so far.
    const redraw = change => {
      const draft = readActivity(form, id, true);      // keep both sections while editing
      draft.questions.forEach(q => { if (q.answerIndex < 0) q.answerIndex = 0; });
      change(draft);
      box.innerHTML = activityForm(id, draft);
      wireForm(kind, id, box);
      ADMIN.dirty = true;
    };
    form.addEventListener("click", e => {
      const t = e.target;
      if (t.id === "add-opt") redraw(d => d.choicePoint.options.push({ id: "", text: "", feedback: "", outcomeTags: [] }));
      else if (t.id === "add-q") redraw(d => d.questions.push({ question: "", options: [], answerIndex: 0, explanation: "" }));
      else if (t.dataset.removeOpt) redraw(d => d.choicePoint.options.splice(+t.dataset.removeOpt, 1));
      else if (t.dataset.removeQ) redraw(d => d.questions.splice(+t.dataset.removeQ, 1));
    });
  }

  form.addEventListener("submit", ev => {
    ev.preventDefault();
    let itemId = id;
    if (isNew) {
      const base = (kind === "activity" ? "act-" : "prac-") + slug(form.querySelector(kind === "activity" ? "#a-title" : "#p-name").value);
      itemId = base; let n = 2;
      while ([...c.activities, ...c.practices].some(x => x.id === itemId)) itemId = `${base}-${n++}`;
    }
    const item = kind === "activity" ? readActivity(form, itemId) : readPractice(form, itemId);
    if (kind === "activity" && item.simulated && item.content.length && !item.content.some(p => /simulated|made-up/i.test(p))) {
      item.content.unshift(SIM_LINE);
    }
    const errs = kind === "activity" ? checkActivity(item) : checkPractice(item);
    if (errs.length) return showErrors(box, errs);

    // Check the whole file with the item in place, so links between items stay valid.
    const next = JSON.parse(JSON.stringify(c));
    const nl = kind === "activity" ? next.activities : next.practices;
    const i = nl.findIndex(x => x.id === itemId);
    if (i >= 0) nl[i] = item; else nl.push(item);
    const whole = validateContent(next);
    if (whole.length) return showErrors(box, [], whole);

    try { saveContent(next); }
    catch (e) { return showErrors(box, [], ["This browser blocked saving. Try a normal (not private) browser tab."]); }
    ADMIN.content = next; ADMIN.source = "saved"; ADMIN.dirty = false;
    ADMIN.flash = `Saved "${kind === "activity" ? item.title : item.name}".`;
    ADMIN.flashLink = `#/${kind}/${encodeURIComponent(itemId)}`;
    location.hash = `#/admin/${kind === "activity" ? "activities" : "practices"}`;
  });

  const del = form.querySelector("#delete");
  if (del) del.addEventListener("click", () => {
    if (kind === "practice") {
      const users = c.activities.filter(a => a.matchingPracticeIds.includes(id)
        || ((a.choicePoint && a.choicePoint.options) || []).some(o => o.practiceId === id)).map(a => a.title);
      if (users.length) return showErrors(box, [], [`This practice is the matching practice for: ${users.join(", ")}. Change those activities first.`], "Cannot delete this practice.");
    }
    if (del.dataset.sure !== "1") {
      del.dataset.sure = "1"; del.textContent = "Tap again to delete";
      setTimeout(() => { del.dataset.sure = ""; del.textContent = "Delete"; }, 4000);
      return;
    }
    const next = JSON.parse(JSON.stringify(c));
    const nl = kind === "activity" ? next.activities : next.practices;
    nl.splice(nl.findIndex(x => x.id === id), 1);
    try { saveContent(next); } catch (e) { return showErrors(box, [], ["This browser blocked the deletion."], "Could not delete this item."); }
    ADMIN.content = next; ADMIN.source = "saved"; ADMIN.dirty = false; ADMIN.flash = "Deleted.";
    location.hash = `#/admin/${kind === "activity" ? "activities" : "practices"}`;
  });
}
