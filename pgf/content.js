// Personal Growth Framework – content format (Task 2)
// All activities and practices live in data/content.json. Screens read
// content from here, never from hard-coded pages. validateContent() checks
// that a content file follows the format described in FORMAT.md.

const ACTIVITY_TYPES = {
  game:       "Game or challenge",
  story:      "Story or scenario",
  experiment: "Experiment or simulation",
  quiz:       "Quiz",
};
const AREAS = ["sleep", "study", "movement", "phone", "general"];

function validateContent(c) {
  const errors = [];
  const err = (where, msg) => errors.push(`${where}: ${msg}`);
  const isText = v => typeof v === "string" && v.trim() !== "";
  const isTextList = v => Array.isArray(v) && v.every(isText);

  if (!c || typeof c !== "object") return ["The file is not a JSON object."];
  if (c.formatVersion !== 1) err("file", "formatVersion must be 1");
  for (const k of ["outcomeTags", "activities", "practices"]) {
    if (!Array.isArray(c[k])) err("file", `${k} must be a list`);
  }
  if (errors.length) return errors;

  const tagIds = new Set();
  c.outcomeTags.forEach((t, i) => {
    if (!isText(t.id) || !isText(t.label)) err(`outcomeTags[${i}]`, "needs id and label");
    else if (tagIds.has(t.id)) err(`outcomeTags[${i}]`, `duplicate id "${t.id}"`);
    else tagIds.add(t.id);
  });
  const checkTags = (where, list) => {
    if (!Array.isArray(list)) return err(where, "must be a list");
    list.forEach(t => { if (!tagIds.has(t)) err(where, `unknown outcome tag "${t}"`); });
  };

  const ids = new Set();
  const uniqueId = (where, id) => {
    if (!isText(id)) return err(where, "needs an id");
    if (ids.has(id)) err(where, `duplicate id "${id}"`);
    ids.add(id);
  };

  const practiceIds = new Set(c.practices.map(p => p.id));

  c.activities.forEach((a, i) => {
    const w = `activity "${a.id || i}"`;
    uniqueId(w, a.id);
    if (!ACTIVITY_TYPES[a.type]) err(w, `type must be one of: ${Object.keys(ACTIVITY_TYPES).join(", ")}`);
    if (!isText(a.title)) err(w, "needs a title");
    if (a.journeyTitle !== undefined) {
      if (!isText(a.journeyTitle) || a.journeyTitle.length > 80) err(w, "journeyTitle must be 1–80 characters");
      if (!a.simulated || a.type === "quiz") err(w, "a featured journey must be a simulated choice-based activity");
    }
    if (typeof a.simulated !== "boolean") err(w, "simulated must be true or false");
    if (!AREAS.includes(a.area)) err(w, `area must be one of: ${AREAS.join(", ")}`);
    if (!Number.isInteger(a.minutes) || a.minutes < 1 || a.minutes > 60) err(w, "minutes must be 1–60");
    if (!isText(a.summary)) err(w, "needs a summary");
    if (!isTextList(a.content) || !a.content.length) err(w, "content must be a list of at least one paragraph");
    if (a.simulated && !a.content.some(p => /simulated|made-up/i.test(p))) {
      err(w, "simulated content must say so in its text");
    }

    const cp = a.choicePoint;
    if (a.type !== "quiz" || cp) {
      if (!cp || !isText(cp.prompt)) err(w, "needs choicePoint.prompt");
      else {
        if (!Array.isArray(cp.options) || cp.options.length < 2) err(w, "choicePoint needs at least 2 options");
        else cp.options.forEach((o, j) => {
          if (!isText(o.id) || !isText(o.text) || !isText(o.feedback)) err(`${w} option ${j + 1}`, "needs id, text and feedback");
          if (o.outcome !== undefined && !isText(o.outcome)) err(`${w} option ${j + 1}`, "outcome name, if given, must be text");
          if (o.practiceId !== undefined && !practiceIds.has(o.practiceId)) err(`${w} option ${j + 1}`, `practice "${o.practiceId}" does not exist`);
          checkTags(`${w} option ${j + 1} outcomeTags`, o.outcomeTags);
        });
        // Reflection: each option can have its own questions (shown right after
        // that choice). Shared questions are used for any option without its own.
        if (cp.reflectionQuestions !== undefined && !isTextList(cp.reflectionQuestions)) err(w, "choicePoint.reflectionQuestions must be a list");
        const shared = isTextList(cp.reflectionQuestions) && cp.reflectionQuestions.length > 0;
        (Array.isArray(cp.options) ? cp.options : []).forEach((o, j) => {
          if (o.reflectionQuestions !== undefined && !isTextList(o.reflectionQuestions)) err(`${w} option ${j + 1}`, "reflectionQuestions must be a list");
          const own = isTextList(o.reflectionQuestions) && o.reflectionQuestions.length > 0;
          if (!own && !shared) err(`${w} option ${j + 1}`, "needs reflection questions (its own, or shared ones for the choice point)");
          if (a.journeyTitle && (!own || o.reflectionQuestions.length > 3 || !practiceIds.has(o.practiceId))) err(`${w} option ${j + 1}`, "featured journey needs 1–3 choice-specific reflection questions and a matching practice");
        });
      }
    }

    if (!Array.isArray(a.questions)) err(w, "questions must be a list (empty unless type is quiz)");
    else {
      if (a.type === "quiz" && !a.questions.length) err(w, "a quiz needs at least one question");
      a.questions.forEach((q, j) => {
        const qw = `${w} question ${j + 1}`;
        if (!isText(q.question) || !isTextList(q.options) || q.options.length < 2) err(qw, "needs question and 2+ options");
        else if (!Number.isInteger(q.answerIndex) || q.answerIndex < 0 || q.answerIndex >= q.options.length) err(qw, "answerIndex must point to an option");
        if (!isText(q.explanation)) err(qw, "needs an explanation");
      });
    }

    if (!isTextList(a.reflectionQuestions)) err(w, "reflectionQuestions must be a list");
    checkTags(`${w} outcomeTags`, a.outcomeTags);
    if (!Array.isArray(a.matchingPracticeIds) || !a.matchingPracticeIds.length) err(w, "needs at least one matching practice");
    else a.matchingPracticeIds.forEach(id => { if (!practiceIds.has(id)) err(w, `matching practice "${id}" does not exist`); });
  });

  c.practices.forEach((p, i) => {
    const w = `practice "${p.id || i}"`;
    uniqueId(w, p.id);
    if (!isText(p.name)) err(w, "needs a name");
    if (!isText(p.purpose)) err(w, "needs a purpose");
    if (!Number.isInteger(p.minutes) || p.minutes < 1 || p.minutes > 60) err(w, "minutes must be 1–60");
    if (p.finishMessage !== undefined && !isText(p.finishMessage)) err(w, "finishMessage, if given, must be text");
    if (!AREAS.includes(p.area)) err(w, `area must be one of: ${AREAS.join(", ")}`);
    checkTags(`${w} forOutcomeTags`, p.forOutcomeTags);
    if (!isText(p.whenToUse)) err(w, "needs whenToUse");
    if (!isText(p.ifThen) || !/^if\b.*\bthen\b/i.test(p.ifThen)) err(w, "ifThen must read 'If …, then …'");
    if (!isTextList(p.steps) || !p.steps.length) err(w, "needs at least one step");
    const lp = p.logPrompt;
    if (!lp || !isText(lp.question) || !isTextList(lp.options) || lp.options.length < 2) err(w, "logPrompt needs a question and 2+ options");
  });

  return errors;
}

// Lets the same file be used by the browser and by a Node check script.
if (typeof module !== "undefined") module.exports = { validateContent, ACTIVITY_TYPES, AREAS };

// ---------- Content store (Task 2, Subtask 2) ----------
// data/content.json is the starting content. Edits made on the admin
// screen are saved in this browser (localStorage) as a temporary demo
// store, so no one has to edit source files. "Copy content as JSON" on the
// admin screen lets the team paste the edited version into data/content.json.
const CONTENT_KEY = "pgf-content-v1";

function localDate() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

// Saved edits remember which version of data/content.json they started from
// (`basedOn`). If the team ships a newer file, the newer file wins, so old
// edits on one phone never hide new content.
let CONTENT_BASE = null;

async function loadContent() {
  const r = await fetch("data/content.json", { cache: "no-store" });
  if (!r.ok) throw new Error("Could not read data/content.json");
  const file = await r.json();
  CONTENT_BASE = file.updatedAt;
  try {
    const saved = JSON.parse(localStorage.getItem(CONTENT_KEY) || "null");
    if (saved && saved.basedOn === file.updatedAt && !validateContent(saved.content).length) {
      return { content: saved.content, source: "saved" };
    }
  } catch (e) {}
  return { content: file, source: "file" };
}

function saveContent(c) {
  c.updatedAt = localDate();
  localStorage.setItem(CONTENT_KEY, JSON.stringify({ basedOn: CONTENT_BASE, content: c }));   // throws if storage is blocked
}

function resetContent() {
  try { localStorage.removeItem(CONTENT_KEY); } catch (e) {}
}
