# Personal Growth Framework – Implementation note

Team TARS · NGO InspireMinds · Milestone 2, Task 1

## Subtask 1: Set up the shell and mobile layout (done)

**Stack:** plain HTML, CSS and JavaScript. There are no frameworks and no build step, so anyone on the team can open, edit and run it.

**Files**
- `index.html`: the app entry point, with the header, the main screen area and the footer.
- `style.css`: a mobile-first layout. Content is at most 560px wide. Body text is 17px (16px on the narrowest phones). Buttons are full width and at least 48px tall.
- `app.js`: a small hash router (`#/`, `#/start`, …). Any route that isn't built yet shows a "Coming soon" screen with a "Back to home" button, so nobody gets stuck.

**How to run:** open `index.html` in a browser. To test on a phone on the same Wi-Fi, run `python3 -m http.server 8000` in this folder and open `http://<laptop-ip>:8000`.

**Home screen labels**, taken from Milestone 1:
- The headline comes from our problem statement (Task 1).
- The 5 steps are InspireMinds' Learn–Experience–Reflect–Apply–Grow method.
- The if-then example comes from Solution A (Task 4).
- The footer lists Tele-MANAS 14416, as promised in Task 4, hard question 4.

### Viewport sizes checked
Tested in Chromium in mobile mode with touch enabled.

| Width × height | Phone it represents | Sideways scroll? | Body text | Button height |
|---|---|---|---|---|
| 320 × 568 | Small, older Android / iPhone SE (1st gen) | None | 16px | 53px |
| 360 × 740 | Typical budget Android | None | 17px | 54px |
| 390 × 844 | Typical newer phone | None | 17px | 54px |

At every width, "Enter the demo" opened the placeholder screen, and "Back to home" returned to the home screen.

**Done when** (from the subtask): the app opens to a readable home screen at a narrow phone width, with no sideways scrolling. ✅

## Subtask 2: Add a minimal demo sign-in and profile (done)

**Screens added**
- `#/start` (Enter the demo): there is one nickname field, which is optional, plus a "Skip – continue as Guest" button. Nobody has to type anything to get in. Pressing "Enter" with the field empty shows a short message that points to the Guest button.
- `#/profile` (Demo profile): this screen greets the participant by nickname and lists: nickname, account type "Demo (not saved)", and if-then plans "None yet". A "Leave demo" button clears the nickname and returns to the home screen.
- Both screens carry a yellow **Demo** badge. The footer on every screen also says it is a demo.
- If someone opens `#/profile` without entering the demo first, they are sent to the sign-in screen.
- After entering, the home screen button changes to "Continue as <nickname>".

### What information is and is not collected

| Collected | Where it is kept | How long |
|---|---|---|
| A nickname (optional, up to 20 characters; "Guest" if skipped) | Only in this browser tab (`sessionStorage`) | Until the tab is closed or "Leave demo" is tapped |

**Not collected:** real name, email, phone number, password, college, roll number, age, gender, location, health or mental-health information, or any contact details.

- Nothing is sent to a server, and the app makes no network requests.
- The nickname field tells people not to use their real full name.
- The field has autocomplete turned off, so the phone doesn't suggest saved personal details.
- The nickname is escaped before it is shown, so typing code into it can't break the page.

### Phone checks for Subtask 2
These were tested at 320 × 568, 360 × 740 and 390 × 844.

| Check | Result |
|---|---|
| Sideways scrolling on sign-in or profile, including a very long nickname | None at any width |
| Enter with a nickname, then see the profile | Works |
| Continue as Guest without typing | Works |
| Empty nickname gives a helpful message | Works |
| Page refresh keeps you signed in for this tab | Works |
| Leave demo returns home and forgets the nickname | Works |
| Opening the profile without entering the demo goes to sign-in | Works |
| Input text is 16px or more, so iPhones don't zoom in when typing | Yes |

**Done when** (from the subtask): a participant can enter the demo and see a profile using only a nickname or a similarly minimal demo detail, and no contact or sensitive information is requested. ✅

## Subtask 3: Build navigation and placeholder sections (done)

**Main navigation.** After a participant enters the demo, a bar with four tabs appears under the header on every screen: **Main · Activities · Practices · Progress**.
- The bar stays at the top of the screen while the page scrolls.
- The current tab is underlined.
- Each tab is at least 48px tall, so it is easy to tap.

**Main screen** (`#/profile`). It has a "Where to go" menu with one large card for each section. Each card has a one-line description.

**The three sections.** Each one has the same layout: a "Placeholder" badge, its Learn–Experience–Reflect–Apply–Grow step, a heading, one line about its purpose, a "What will appear here" list, an honest empty state, and a **← Back to main menu** button. No activities, plans or progress results were invented.

| Route | Section | LERAG step | What will appear (placeholder text) |
|---|---|---|---|
| `#/activities` | Activities | Learn · Experience | Short activities adapted from InspireMinds' games, stories and reflection. Each ends with an if-then plan. |
| `#/practices` | Practices | Apply | Writing one if-then plan for sleep, study, movement or phone use, and seeing current plans. |
| `#/progress` | Progress | Reflect · Grow | Weekly check-in ("did it happen, what got in the way?"), a reflection prompt every 2 weeks, and a record of check-ins. |

The labels and descriptions come from Milestone 1: the four behaviour areas are from Task 1, and the weekly check-in and two-week reflection are from Task 4, Solution B.

**Ways back to the main screen from each section:** the "← Back to main menu" button, the "Main" tab, and the phone's own back button.

If someone opens a section without entering the demo first, they are sent to sign-in. Any unknown address shows "Coming soon" with a button back to the home screen.

### Route checks for Subtask 3
These were tested in the running app at 320 × 568, 360 × 740 and 390 × 844.

| Check | Activities | Practices | Progress |
|---|---|---|---|
| Opens from the main-screen card | ✅ | ✅ | ✅ |
| Opens from the top tab | ✅ | ✅ | ✅ |
| Correct tab is highlighted | ✅ | ✅ | ✅ |
| "← Back to main menu" returns to the main screen | ✅ | ✅ | ✅ |
| "Main" tab returns to the main screen | ✅ | ✅ | ✅ |
| Phone or browser back button works | ✅ | ✅ | ✅ |
| No sideways scrolling | ✅ | ✅ | ✅ |
| Opening it without entering the demo goes to sign-in | ✅ | ✅ | ✅ |

The menu bar stayed at the top after scrolling, all tabs were 48px tall or more, and the browser showed no script errors.

**Done when** (from the subtask): from the main navigation, a participant can open Activities, Practices and Progress, and can return to the main screen from each section. ✅

## Subtask 4: Test and fix the core phone flow

### Part A: Builder's pre-check (done before the teammate test)
Before handing the app over, the builder ran an automated check of every screen. It looked at all of these widths and settings:
- 320 × 568
- 360 × 740
- 320 × 568 with text enlarged to 130%, like a phone's "large font" setting

On each screen it checked for:
- tap targets under 44px
- text under 14px
- clipped labels
- anything past the screen edge
- sideways scrolling

**Problems found and fixed**

| # | Problem | Fix |
|---|---|---|
| 1 | The nickname field said "(optional)", but tapping Enter with it empty showed an error. That was a confusing label. | An empty nickname now simply enters as **Guest**. The main button is renamed "Enter the demo", and the intro line explains this. |
| 2 | The Tele-MANAS "14416" link was only 17px tall, which is hard to tap. | The link is now at least 44 × 44px. |
| 3 | The "Personal Growth Framework" header link was 28px tall. | It is now at least 44px tall. |
| 4 | At 320px, the menu tab text dropped to 13.6px. | It is now 14.4px, and the labels still fit without clipping. |
| 5 | Opening the sign-in page while already in the demo showed the form again. That was a confusing route. | It now goes straight to the main screen. |

After the fixes, the check found no problems on any screen at any of the three settings. All 24 route checks from Subtask 3 still pass.

### Part B-1: Scripted walkthrough of the 12 steps (done)
**Run by:** an automated script written by Claude, an AI assistant. It is **not** the teammate test, so it does not replace Part B below.
**Device:** Chromium in phone mode, 360 × 740, with touch taps. **Nickname used:** "TestUser". No real participant data was used.

| Step | Result |
|---|---|
| 1. Home screen readable, no sideways scroll | ✅ |
| 2. "Enter the demo" opens sign-in | ✅ |
| 3. Made-up nickname entered | ✅ |
| 4. Profile shows "Hi, TestUser" | ✅ |
| 5. Activities opens, "Back to main menu" returns | ✅ |
| 6. Practices opens, "Back to main menu" returns | ✅ |
| 7. Progress opens, "Back to main menu" returns | ✅ |
| 8. All four top tabs open the right screen | ✅ |
| 9. Phone or browser back button steps back correctly | ✅ |
| 10. "About this app" returns to the start | ✅ |
| 11. "Leave demo" forgets the nickname, and the profile then needs sign-in | ✅ |
| 12. No sideways scrolling on any of the 6 screens | ✅ |

There were no script errors, and no new fixes were needed.

### Part B: Teammate test (done)
A teammate who **did not build** the app tested it on a real phone, using a made-up nickname. No real participant information was used. They recorded the results with the team's test form.

**Device used:** OnePlus 8T (real phone)
**Screen width:** 412 px  **Tester (role only):** Teammate who did not build the app  **Date:** 11 Dec 2026

| Step | What to do | Worked? (Y/N) | Problem seen |
|---|---|---|---|
| 1 | Open the app. Is the home screen readable? | Y | None |
| 2 | Tap "Enter the demo" | Y | None |
| 3 | Type a made-up nickname and enter | Y | None |
| 4 | Check the profile shows the nickname | Y | None |
| 5 | Open **Activities**, then return to Main | Y | None |
| 6 | Open **Practices**, then return to Main | Y | None |
| 7 | Open **Progress**, then return to Main | Y | None |
| 8 | Use the top tabs to move between sections | Y | None |
| 9 | Use the phone's back button | Y | None |
| 10 | Tap "About this app" to return to the start | Y | None |
| 11 | Tap "Leave demo". Is the nickname gone? | Y | None |
| 12 | Scroll every screen. Does every page stay put, with no sideways movement? | Y | None |

**Overall problems seen:** none. There was no unreadable text, no hard-to-tap or blocked control, no sideways scrolling and no confusing label.

**Fixes made after the teammate test:** none needed. The five fixes from Part A were already in place.

**Still unfinished (recorded plainly):**
- Activities, Practices and Progress are placeholders only. Real content is planned for later tasks.
- The nickname is not kept after the tab is closed. This is on purpose for the demo.
- The real-phone test covered one Android phone at 412px. The 320px and 360px widths were checked only in a phone-sized browser (Parts A and B-1), not on real phones of those sizes.
- The app has not been tested offline, on an iPhone, or on a very old browser.

**Done when** (from the subtask): a teammate can complete sign-in, view the profile, visit all three sections and return, without unreadable text, blocked controls or sideways scrolling at a narrow phone width. ☑ **Met.**

## Task 1 summary
All four subtasks are done. A participant can enter the demo with only a nickname, see a simple profile, open Activities, Practices and Progress, and return to the main screen without getting stuck. The layout was checked at 320, 360 and 390px in a phone-sized browser and on a real 412px phone. The app collects no contact, health or other sensitive details.

---

# Task 2: Make editable activity and practice content

## Subtask 1: Define the activity and practice data format (done)

**Format chosen:** a single JSON file, `data/content.json`. The team already uses plain HTML and JavaScript, so JSON needs no database or new tools. It is easy to read, easy to extend, and the admin screen in Subtask 2 can edit it directly. The full field guide is in **`FORMAT.md`**.

**The format has three lists:**
- `outcomeTags`: a shared list of six reasons plans slip. These tags link activities to practices.
- `activities`: each has a type (game or challenge, story or scenario, experiment or simulation, or quiz), instructions or content, a choice point with options, feedback and reflection questions, outcome tags, and matching practices. Quizzes also have questions with answers.
- `practices`: each has a name, when to use it, an if-then plan, steps, the outcomes it helps with, and a simple completion log prompt.

**Tried in the format:** one short simulated activity and one practice.
- *Just one more video* (story, sleep, 10 min). This is a made-up student, Meera, labelled as simulated. The choice point is at 11:25 pm, it has two reflection questions, and it is tagged `phone-pull` and `late-night`.
- *Phone out of reach at bedtime* (practice). It has an if-then plan, 4 steps, and a log prompt: "Did you move your phone at your cue tonight? Yes / Partly / No".

**Checking the format.** `content.js` has `validateContent()`, which lists any mistakes in plain words. These are the test results:

| Test | Result |
|---|---|
| Sample file (1 story + 1 practice) | Passed |
| Drafts of all four types (game, story, experiment, quiz) in the same format | Passed. The fields cover all four types |
| Unknown activity type | Caught |
| Matching practice that doesn't exist | Caught |
| Outcome tag not on the shared list | Caught |
| Simulated story not labelled as simulated | Caught |
| Choice point with no reflection question | Caught |
| Practice not written as "If …, then …" | Caught |
| Practice with no completion log prompt | Caught |
| Quiz with no questions | Caught |
| File loads and passes the check in the browser (served over http) | Passed, with no script errors |

**Content check page (`check.html`).** This team tool loads `data/content.json`, runs the checker, and shows a ✓ or a list of problems. It also shows each activity and practice exactly as stored. Open it at `<app link>/check.html` after any content change.

**Note:** the app must now be opened through a local server or a hosted link (Netlify, GitHub Pages) because browsers block reading `data/content.json` from a file opened directly. Opening `index.html` by double-clicking will not load content.

**Done when** (from the subtask): the team has a working content format with fields for all four activity types, reflection, outcomes, practice matching and practice instructions. ✅

## Subtask 2: Build the admin add and edit screen (done)

**How to open it:** tap **"Team: edit content"** in the footer of any screen, or go to `#/admin`. It is a team tool, so it does not appear in the participant menu.

**What it does**
- Two tabs, **Activities** and **Practices**, keep the two content types clearly apart. Activity cards have a navy edge and practice cards have a green edge. Each card shows the type, area, minutes, whether it is simulated, and its matching practice.
- **+ Add activity** and **+ Add practice** open a form. Tapping any card opens the same form to edit that item.
- The **activity form** uses the agreed fields:
  - type, title, summary, area, minutes, and a "simulated" box;
  - content, with one paragraph per line;
  - a choice point with 2–4 options, each with feedback and outcome tags, plus reflection questions;
  - closing reflection;
  - outcome tags;
  - a matching practice.
  Choosing **Quiz** swaps the choice point for quiz questions, each with answers, the correct one and an explanation.
- The **practice form** has the name, area, when to use it, the if-then plan, steps, the outcomes it helps with, and a completion log (question, answer choices, optional follow-up).
- **Validation:** saving with a required field empty shows a red message under that field and a summary box at the top. Tapping an item in the summary jumps to the field. The whole file is then checked with `validateContent()`, so links between items, such as matching practices, always stay valid.
- **Safety rules built in:**
  - If "simulated" is ticked and the content doesn't say so, the label "This is a simulated scenario, not a real participant's experience." is added automatically. New quizzes start unticked.
  - A practice can't be deleted while an activity still uses it.
  - Delete and Reset need a second tap to confirm.
- **Where it saves:** edits are kept in this browser's local storage, as the brief allows for a temporary demo store. Nobody edits source files. **Copy content as JSON** gives the edited file to paste into `data/content.json` so the team can share it. **Reset to original file** removes local edits. The **content check** page (`check.html`) now checks the saved edits too.
- No participant data is asked for anywhere. Log answer choices are simple options such as Yes / Partly / No.

### Admin test (phone width 360 × 740, Chromium with touch)
| # | Check | Result |
|---|---|---|
| 1 | Admin opens from the footer link and lists the 1 starting activity | Pass |
| 2 | Saving an empty practice shows 6 field messages and a summary | Pass |
| 3 | New practice *Two-minute start* is saved and listed | Pass |
| 4 | "+ Add option" keeps everything already typed | Pass |
| 5 | Saving an activity without a matching practice is caught | Pass |
| 6 | New game activity *The 2-minute challenge* (3 options) is saved | Pass |
| 7 | Quiz type shows question fields and hides the choice point | Pass |
| 8 | Quiz with correct answer "3" of 2 answers is caught | Pass |
| 9 | Quiz *Which plan works?* is saved, not labelled simulated | Pass |
| 10 | Edit *Just one more video* (title and minutes) is saved | Pass |
| 11 | Changes still there after leaving to the home screen and returning | Pass |
| 12 | Changes still there after reloading the page | Pass |
| 13 | Changes still there in a new browser tab | Pass |
| 14 | Saved content passes the format check | Pass |
| 15 | Deleting a practice that is in use is blocked with a clear reason | Pass |
| 16 | Content check page reads the saved edits | Pass |
| 17 | No sideways scrolling on the list or forms | Pass |
| 18 | All buttons, fields and checkbox rows are at least 44px tall | Pass |
| 19 | No script errors | Pass |

**Done when** (from the subtask): a team member can add a new activity and practice, edit saved ones, and see the changes persist after leaving and returning to the screen. ✅

**Limit (recorded plainly):** saved edits live in one browser on one device until someone copies them into `data/content.json`. A shared online store would need a backend, which is outside this task.

## Subtask 3: Add sample activities and matching practices (done)

**Samples in `data/content.json`.** All four are simulated, and each says so in its first line and on a purple "Simulated example" badge. They use the team's two journeys: exam worry and phone use.

| Type | Activity | Choice point / questions | Suggested practice |
|---|---|---|---|
| Game or challenge | *The two-minute start* (study, 5 min) | Timer rings: keep going / stop / pick up phone | Start tracker |
| Story or scenario | *The night before the test* (exam worry, 8 min). Arjun, a made-up student, and a busy revision group chat | Keep reading the chat, or breathing pause + one topic for the morning | One-minute breathing pause, Two-line evening note |
| Experiment or simulation | *Phone outside the room: a 3-night experiment* (phone use, 5 min). Example notes are labelled made-up | Night 2: check a message, or leave it till morning | Phone out of reach at bedtime |
| Quiz | *Which plans stick?* (4 min, 3 questions, "no grades") | Vague vs if-then plan, a missed day, a useful cue | Two-line evening note |

Every activity has reflection questions that appear right after the choice (or after the quiz), closing reflection questions, and outcome tags. A new tag, "Worry before exams", was added for the exam journey.

**Practices (4).** All are written as optional self-discovery activities, not treatment, and each has an if-then plan, steps and a simple check-in.
- **One-minute breathing pause:** breathe in for 4, out for 6, for about a minute. This is the brief breathing exercise.
- **Two-line evening note:** what I planned, and one thing that helped or got in the way. This is the journalling practice; notes stay private and are not typed into the app.
- **Start tracker:** tick each day you did a two-minute start, and count starts, not misses. This is the habit-tracking prompt.
- **Phone out of reach at bedtime:** kept from Subtask 1.

**Participant view (content now comes from saved data, not placeholder pages)**
- **Activities** lists every saved activity. Tapping one shows the content, then the choice. After the choice it shows feedback, "Think about it" reflection questions and closing questions, then **Suggested practice** cards that link to the practice. Practices that share a tag with the chosen option are also shown ("Also linked to the choice you made").
- **Quiz** gives one try per question, with an explanation each time. When all questions are answered it shows a no-grades summary, reflection and the suggested practice.
- **Practices** lists every saved practice. Each practice page shows when to use it, the if-then plan, steps, the outcomes it helps with, and a quick check-in (answers are not saved in this demo). It also has a "not treatment" note with Tele-MANAS 14416 and links back to the activities that suggest it.
- Because these screens use `loadContent()`, edits made on the admin screen show up straight away with no code changes.
- **Fix:** saved admin edits now remember which version of `data/content.json` they were based on. When the team ships a newer file, the newer file is used, so old edits on one phone can't hide new samples.

### Subtask 3 test (360 × 740, Chromium with touch, served over http)
| Check | Result |
|---|---|
| Content file passes the format check (game, story, experiment, quiz; 4 practices) | Pass |
| Admin lists 4 activities (one of each type) and 4 practices | Pass |
| Participant Activities and Practices list all saved items | Pass |
| Story: Simulated badge; choice → feedback, reflection and both suggested practices | Pass |
| Story: extra practice linked to the chosen option's tags | Pass |
| Suggested practice card opens the practice page, and the Practices tab is highlighted | Pass |
| Practice check-in responds and says it is not saved; "not treatment" note and 14416 shown | Pass |
| Game → Start tracker; Experiment → Phone out of reach | Pass |
| Quiz: ending hidden until all answered; explanations, "2 of 3", suggested practice | Pass |
| Admin edit (title and choice question) shows in the participant view | Pass |
| New practice added in admin shows for participants | Pass |
| Old saved edits don't hide a newer content file | Pass |
| Activity pages need demo entry first | Pass |
| No sideways scrolling; no script errors | Pass |

28 of 28 checks passed.

**Done when** (from the subtask): the admin contains a short example of each required activity type and at least two practices, and saved examples render in the participant view and link to a suggested practice. ✅

**Still open:** the Progress section is still a placeholder, and practice check-ins are not stored yet. Both are planned for a later task.

## Subtask 4: Check content editing and fix usability issues

### Part A: Builder's pre-check and fixes
The builder checked every admin and participant content screen with an automated audit at three settings: 320 × 640, 360 × 640, and 320 × 640 with text enlarged to 130%. It looked for:
- tap targets under 44px;
- text under 14px;
- anything past the screen edge;
- sideways scrolling.

The builder also walked through the editing flow the way a new teammate would.

| # | Problem found | Fix |
|---|---|---|
| 1 | On a practice page, the "Suggested after" activity links were only 19px tall, which is hard to tap. | They are now full-size cards under the heading "Suggested after these activities". |
| 2 | After saving in admin, there was no quick way to check the result as a participant. | The "Saved" message now has a **View as participant →** button that opens the item just saved. |
| 3 | Opening a participant page before entering the demo went to sign-in, then dropped you on the main screen instead of where you were going. | After entering the demo, the app now returns you to the page you were trying to open. |
| 4 | Tapping a link (such as "← All activities") in a half-filled form lost everything with no warning. | An **unsaved-changes** prompt now asks "Stay and keep editing" or "Leave without saving". Reloading the page also warns. |
| 5 | A new quiz kept "simulated" ticked, so it got a "simulated scenario" label. | New quizzes start unticked (fixed during Subtask 2 testing). |
| 6 | Wrong quiz answers showed the same green box as right ones. | Wrong answers now show a neutral grey box (fixed during Subtask 3). |

After the fixes, the audit found no problems on any of the 11 content screens at any setting.

The approach stays data-driven: no example is hard-coded as a separate page. Every activity and practice page is drawn from saved content.

### Part B-1: Scripted walkthrough of the teammate steps (done)
**Run by:** an automated script written by Claude, an AI assistant. It is **not** the teammate test, so it does not replace Part B.
**Device:** Chromium in phone mode, **320 × 640** (the narrowest common phone), with touch taps. Demo content only.

| # | Step | Result |
|---|---|---|
| 1 | Save an empty activity, which shows clear messages ("Please fix 10 things") | ✅ |
| 2 | Invalid minutes (0) caught | ✅ |
| 3 | Leaving a half-filled form asks first | ✅ |
| 4 | "Stay" keeps everything typed | ✅ |
| 5 | New story *Group study or Netflix?*, with a reflection prompt, outcome tag and linked practice, saved and listed | ✅ |
| 6 | Simulated label added automatically | ✅ |
| 7 | Activity edited (title + a second reflection question) and saved | ✅ |
| 8 | "View as participant" before entering the demo goes to sign-in | ✅ |
| 9 | After sign-in, returns straight to the new activity | ✅ |
| 10 | Participant sees the edited reflection and the linked practice | ✅ |
| 11 | No sideways scrolling | ✅ |
| 12 | Practice not written as "If …, then …" caught | ✅ |
| 13 | New practice *Plan-keeper reply* saved and listed | ✅ |
| 14 | Practice edited (a step) and the participant sees the change | ✅ |
| 15 | New practice linked from the new activity and shown to participants | ✅ |
| 16 | All four activity types (game, story, experiment, quiz) present and editable | ✅ |
| 17 | Quiz with 1 answer and a blank correct-answer number caught | ✅ |
| 18 | Deleting a practice still in use is blocked with a clear reason | ✅ |
| 19 | No script errors | ✅ |

19 of 19 passed. The 28 Subtask 3 checks were re-run after the fixes and all still pass.

### Part B: Teammate test (done)
A teammate who did not build the admin screen tested it on a real phone, and recorded the results with the team's test form (*Teammate test form: content editing*). Demo content only.

**Device used:** Oppo Reno 6 Pro (real phone)
**Screen width:** 360 px  **Tester:** Sourabh  **Date:** 17 Dec 2026
**How the app was opened:** through an online link to the app, on the phone

| Step | What to do | Worked? | Problem seen |
|---|---|---|---|
| 1 | Open the app, tap "Team: edit content". Does the admin screen open? | Y | None |
| 2 | "+ Add activity", Save with everything empty. Are the messages clear? | Y | None |
| 3 | Fill in a short made-up activity (type, title, summary, content, choice question, two options with feedback) | Y | None |
| 4 | Add a reflection question at the choice point | Y | None |
| 5 | Tick an outcome tag, link a matching practice, Save. Is it in the list? | Y | None |
| 6 | Open it again, change the title or a line, Save | Y | None |
| 7 | "View as participant". Are the edited activity and its suggested practice shown? | Y | None |
| 8 | "+ Add practice" with if-then plan, steps, outcome and log question, Save | Y | None |
| 9 | Open the practice again, change a step, Save, view as participant | Y | None |
| 10 | Switch a new form between Game, Experiment and Quiz. Do all four types make sense? | Y | None |
| 11 | Try a wrong value (minutes 0, or a plan without "If … then"). Is it caught clearly? | Y | None |
| 12 | At phone width: readable, tappable, no sideways scrolling | Y | None |

**Overall problems seen:** none.

**Fixes made after the teammate test:** none needed. The four Part A fixes were already in place.

**Remaining limitations (recorded plainly):**
- Admin edits are saved only in the browser on that device. To share them, use "Copy content as JSON" and paste the result into `data/content.json`. A shared online store would need a backend.
- The admin screen has no login (demo only), so anyone with the link can open it.
- Practice check-in answers are not saved yet, and Progress is still a placeholder.
- Saved edits give way to a newer `data/content.json`, which is on purpose so old edits can't hide new content. Copy edits out before the team ships a new file.

**Done when** (from the subtask): a teammate who did not build the admin screen can add and edit one activity and one practice, the participant view shows the saved changes, and the team records and fixes any blocking issues. ✅ Sourabh completed all 12 steps on a real phone with no blocking issues. The fixes found by the builder's checks are recorded in Part A.

## Task 2 summary
All four subtasks are done. Activities and practices live in one data file (`data/content.json`). An admin screen lets a team member add and edit them, with clear validation and no code changes. Four simulated examples, one of each type (game, story, experiment and quiz), are linked to practices, and the participant view shows whatever is saved. A teammate who did not build the admin screen tested it on a real phone.

---

# Task 3: Connect activity choices to reflection and practices

## Subtask 1: Sketch the choice-to-practice flow (done)

**Sketch:** `docs/TARS_T3_Sub1_flow_sketch.png`. The source is `docs/flow-sketch.html`, so it can be edited and re-exported.

**Focused scenario:** exam worry the night before a test (simulated). It builds on the Task 2 story *The night before the test* and the team's exam-anxiety journey. A second path for the phone-use journey uses the same pattern.

**Flow:**
1. Activities list
2. Short scenario of 3 lines, with a "simulated" label
3. Choice point with 3 buttons
4. Outcome feedback
5. **Reflection questions straight after the choice**, written for that choice
6. The mapped practice
7. A "Try it" practice page, then "Try another choice" or "Back to activities"

**Outcome to practice map:**

| Choice | Outcome | Reflect now (shown right after the choice) | Practice |
|---|---|---|---|
| A. Keep reading the group chat | Worry grows (exam worry, phone pull) | What pulled you to keep reading? What might help you stop next time? | One-minute breathing pause (calming breath) |
| B. Cram one more chapter past midnight | Late-night push (exam worry, staying up late) | What made one more chapter feel needed? What would tell you "ready enough" next time? | Two-line evening note |
| C. Pause, note one topic, sleep | Settled for the night (plan kept) | What helped Arjun choose this? What could help you do the same next time? | Phone out of reach at bedtime |
| Phone path: watch one more video | Phone pull, late night | What made the next tap easy? | Phone out of reach at bedtime |
| Phone path: put the phone across the room | Plan kept | What helped you move it? | Start tracker |

**Design decisions for the build (Subtasks 2–4)**
- Reflection questions belong to each **option**, not just the activity, so they match the participant's own choice. This needs one new field per option in `data/content.json`, editable in admin.
- Each option names its own practice. The links live in the content file, not in screen code.
- Reflection answers are optional tap-or-think prompts and are not saved. No personal details are collected.
- The wording stays short, non-judgemental and self-discovery only, not therapy or medical advice.

**Done when** (from the subtask): the team has a flow sketch showing a participant choice, an immediate reflection step, and a mapped practice. ✅

## Subtask 2: Build a choice-based discovery activity (done)

**Activity:** *The night before the test*, a story or scenario, simulated. It follows the sketch: a 3-line scenario, then the choice "Arjun feels uneasy. What does he do next?", with three tappable options.

| Option | Outcome shown |
|---|---|
| A. Keep reading the chat to compare notes | Worry grows |
| B. Cram one more chapter past midnight | Late-night push |
| C. Pause, note one topic for the morning, and sleep | Settled for the night |

**The flow is now three steps, and none ends in a dead end:**
1. **Choose.** Big, full-width buttons.
2. **What happened.** "You chose: …", the outcome name, feedback, the outcome tags, and questions to think about. Then **Continue to a practice →** or **Try another choice**.
3. **Try a practice.** Suggested practice cards with "Because you chose '…'", plus **Try another choice** or **Back to activities**.

**How the choice is recorded and carried forward**
- Each pick is recorded for this visit only (`sessionStorage`, key `pgf-choices`). The record holds just the activity id and option id. It holds no personal details or free text.
- The choice is carried into the next step ("You chose: …"), into the suggested practice ("Because you chose …"), and onto the practice page ("Suggested because you chose '…' in *The night before the test*", with a link back).
- Coming back to the activity shows "Last time you chose '…'", and that option is marked with a dashed outline.
- "Leave demo" or closing the tab clears it. The footer now says choices are kept in the tab.

**Content and format**
- Options can now have an optional **outcome name** (`outcome`). It is editable in admin as "Outcome name" and checked by `validateContent()`. FORMAT.md has been updated.
- `updatedAt` is now `2026-12-17 (v2)`, so older saved admin copies on test phones give way to the new content.
- The other choice activities (the game and the 3-night experiment) use the same 3-step flow. The quiz is unchanged.

### Subtask 2 test (360 × 740, Chromium with touch, served over http)
| Check | Result |
|---|---|
| All 8 choice paths (3 story, 3 game, 2 experiment) lead to their outcome, then a practice, with no dead ends | 8/8 pass |
| The choice is carried to the practice page ("Suggested because you chose …") | Pass |
| Returning to the activity shows and marks the last choice | Pass |
| "Try another choice" goes back to step 1 | Pass |
| The record holds only activity and option ids | Pass |
| Quiz flow unchanged | Pass |
| Outcome names show in admin, and an admin edit shows to participants | Pass |
| "Leave demo" clears the recorded choices | Pass |
| No sideways scrolling, tap targets of 44px or more, text of 14px or more (audit at 320, 360 and 130%) | Pass |
| No script errors | Pass |

17 of 17 checks passed.

**Done when** (from the subtask): a participant can make at least one meaningful choice in the activity, and the prototype records or carries that choice into the next step. ✅

**Next (Subtasks 3–4):** the reflection questions are still shared by all options. Subtask 3 makes them specific to each choice. Subtask 4 gives each choice its own mapped practice, as in the sketch: A leads to the breathing pause, B to the evening note, and C to phone out of reach.

## Subtask 3: Add reflection at the moment of choice (done)

**What changed:** every choice now has its **own** reflection questions. They appear in a purple "Reflect on your choice" box straight after the choice and its outcome, and **before** any practice is suggested. The practice appears only after the participant taps **"I've thought about it. Show me a practice →"**.

Each choice gets two questions: what influenced it, and what could help next time. They are specific to the scenario, short and non-judgemental.

| Activity | Choice | Reflection shown right after |
|---|---|---|
| The night before the test | A. Keep reading the chat | What made keeping up with the chat feel important in that moment? · What might help you put the phone down next time worry shows up? |
| | B. Cram one more chapter | What made one more chapter feel needed? · What would tell you that you're "ready enough" next time? |
| | C. Pause, note one topic, sleep | What do you think helped Arjun stop for the night? · What could help you do the same before your next test? |
| The two-minute start | Keep going | What made it easier to keep going once you'd started? · How could you set up your next start the same way? |
| | Stop for now | What made stopping feel right at that point? · What might make the next two minutes a little easier? |
| | Pick up my phone | What pulled you toward your phone just then? · Where could your phone be the next time you start? |
| Phone outside the room (experiment) | Check the phone | What made that message feel urgent at night? · What could you do with that thought instead, next time? |
| | Leave it till morning | What helped you leave it till morning? · What could make that easier on night 3? |

The quiz is unchanged. Its reflection comes after the last question.

**Content and admin (no hard-coding)**
- The questions live in `data/content.json` on each option (`reflectionQuestions`). FORMAT.md has been updated.
- Admin has a new field for each choice, **"Reflection right after this choice"**, which takes 1–3 questions.
- The old shared field is now optional ("Shared reflection questions"). It is used only for a choice with no questions of its own.
- `validateContent()` and the admin form both block a choice that has no reflection at all. The admin form also blocks more than 3 questions.
- Nothing typed or thought is saved. The box says "There are no right answers, and nothing you think here is saved."

### Subtask 3 test (360 × 740, Chromium with touch)
| Check | Result |
|---|---|
| All 8 choice paths show **their own** questions and **none from the other choices** | 8/8 pass |
| On every path, the reflection appears before the practice button, and no practice is shown until the participant continues | 8/8 pass |
| After continuing, a practice is suggested (no dead end) | 8/8 pass |
| Admin shows each choice's questions; an edit shows to the participant | Pass |
| Admin blocks a choice with no questions, or with more than 3 | Pass |
| Subtask 2 checks re-run (17/17) and the phone audit (320, 360, 130% text) are still clean | Pass |
| No script errors | Pass |

**Done when** (from the subtask): after each activity choice, the participant sees reflection questions connected to that choice before receiving a practice suggestion. ✅

## Subtask 4: Map outcomes to practices and test the phone flow

### The outcome → practice map
Every choice now names its own practice in `data/content.json` (`practiceId` on each option). The map is easy to change in two ways:
- the **"Practice for this choice"** dropdown on the admin screen;
- the content file itself.

The content check page (`check.html`) shows the full map as a table. No mapping is in the screen code.

| Activity | Choice | Outcome | Practice |
|---|---|---|---|
| The night before the test | A. Keep reading the chat | Worry grows | **One-minute breathing pause** (calming breath; the exam worry example from the brief) |
| | B. Cram one more chapter | Late-night push | **Two-line evening note** |
| | C. Pause, note one topic, sleep | Settled for the night | **Phone out of reach at bedtime** |
| The two-minute start | Keep going | Momentum | **Start tracker** |
| | Stop for now | A small start still counts | **Start tracker** |
| | Pick up my phone | Phone escape | **Phone away while I start** (new) |
| Phone outside the room (3 nights) | Check the phone | Pulled back to the phone | **Phone out of reach at bedtime** |
| | Leave it till morning | Experiment kept going | **Phone out of reach at bedtime** |

**What the participant sees:** after the reflection, the mapped practice comes first, under **"Suggested for your choice"**, with "Because you chose '…' (outcome)". The activity's other practices are folded under "More practices to explore". The practice page repeats the reason. Every list says practices are "optional self-discovery activities, not treatment".

### Part A: Builder's checks and fixes
| # | Problem found | Fix |
|---|---|---|
| 1 | Every practice from the activity was shown equally, so the one that fit the choice wasn't clear. | The mapped practice is shown first and highlighted. The others are folded away. |
| 2 | **Mismatch:** in the study challenge, "Pick up my phone" led to *Phone out of reach **at bedtime***, which doesn't fit a study moment. | Added a short practice, **"Phone away while I start"** (study, phone pull), and mapped that choice to it. |
| 3 | The game and experiment choices had no outcome names, so "what happened" was less clear. | Added outcome names (e.g. "Phone escape", "Experiment kept going"). |
| 4 | A practice used only by a choice mapping could be deleted, which would break that path. | The delete guard now checks choice mappings too. |

### Part B-1: Scripted path test (done)
**Run by:** an automated script written by Claude, an AI assistant. It is **not** the teammate test, so it does not replace Part B.
**Device:** Chromium in phone mode at **320 × 640** and **360 × 740**, with touch taps.

| Check | Result |
|---|---|
| All 8 choices, at both widths: reflection shown first, then the mapped practice listed first | 16/16 pass |
| The mapped practice opens and repeats "Suggested because you chose …" | 16/16 pass |
| Each mapped practice shares an outcome tag with its choice, or with the activity when the plan was kept, so it is relevant | 8/8 pass |
| Check page shows the 8-row map | Pass |
| Changing a mapping in admin changes what the participant sees, with no code edit | Pass |
| A practice used by a mapping can't be deleted | Pass |
| Subtask 2 (17/17) and Subtask 3 (13/13) checks re-run | Pass |
| Phone audit (320, 360, 130% text): no sideways scroll, taps ≥44px, text ≥14px; no script errors | Pass |

*Note:* an older Task 2 test expected practices to appear right after the choice. That behaviour was replaced on purpose by the reflect-first flow in Subtask 3, and the new tests above cover it.

### Part B: Teammate test (done)
The tester used the app on a real phone with no directions, and an observer recorded the results with the team's test form.

**Device used:** OnePlus 8T (real phone)
**Screen width:** 417 px  **Tester:** Roshan S  **Date:** 20 Dec 2026
**How the app was opened:** served from the laptop the team is working on

| Step | What to do | Worked? | Problem seen |
|---|---|---|---|
| 1 | Open the app and enter the demo, without help | Y | None |
| 2 | Find "The night before the test" without being told where | Y | None |
| 3 | Pick choice A (keep reading the chat). Do the reflection questions fit? | Y | None |
| 4 | Continue. Does "One-minute breathing pause" make sense for "Worry grows"? | Y | None |
| 5 | Open the practice. Is it clear how to try it? | Y | None |
| 6 | "Try another choice", then B (cram one more chapter). Do the reflection and the evening note fit? | Y | None |
| 7 | Pick C (pause and sleep). Do the reflection and "Phone out of reach" fit? | Y | None |
| 8 | All 3 choices in "The two-minute start". Does each practice fit? | Y | None |
| 9 | Both choices in the 3-night phone experiment. Does each practice fit? | Y | None |
| 10 | Find the way back to activities, or try again, without getting stuck | Y | None |
| 11 | Readable, easy to tap, no sideways scrolling | Y | None |
| 12 | Explain the flow back (choose → reflect → practice) | Y | None |

**Overall problems seen:** none.

**Tester's explanation of the flow, in his words:** "It was easy to operate and quite understandable. All the steps were easy and worked well on my device. I faced no problems so far."

**Fixes made after the teammate test:** none needed. The Part A fixes were already in place.

**Additional testers:** notes from Sourabh and Sneha are added as comments on the submission portal.

**Remaining limitations (recorded plainly):**
- Reflection answers and practice check-ins are not saved. This is on purpose for the demo.
- The quiz has no per-choice practice. It suggests the activity's practice.
- Progress is still a placeholder.

**Done when** (from the subtask): every implemented outcome leads to a relevant practice, and a teammate can complete and explain the flow on a phone-sized screen. ✅ All 8 outcomes lead to a tested, relevant practice (Part B-1), and a teammate completed every path on a real phone with no problems (Part B).

## Task 3 summary
All four subtasks are done. A participant reads a short simulated scenario, makes a choice, sees what happened, reflects on questions written for that choice, and is guided to the practice mapped to it. All outcomes, reflections and mappings live in `data/content.json` and can be edited on the admin screen. The flow was tested on every path at 320 and 360px, and on a real phone at 417px.

---

# Task 4: Add practice logging and two example journeys

## Subtask 1: Add clear instructions for repeatable practices (done)

**What changed:** all five practices now open as a short guided exercise, with a clear start, one step at a time, and a clear finish. They use one shared flow that reads `data/content.json`. No practice has its own hard-coded page.

**The flow**
1. **Overview:** purpose, time needed, number of steps, when to use it, the if-then plan and the full list of steps. **Start practice** is near the top.
2. **Steps:** one step per screen in large text, with "Step 2 of 5". The buttons are **Next step**, **Back**, **Skip step** and **Stop practice**.
3. **Finish:** "Practice finished", a short closing line, and an optional question to think about. There is nothing to type. **Do it again** restarts the practice.
4. **If stopped:** "That's okay. You can stop any time", with a way back to the same step.

| Practice | Purpose | Time | Steps | Optional follow-up |
|---|---|---|---|---|
| One-minute breathing pause | Take a short break when worry builds, and notice how you feel before you carry on | 2 min | 5 | What did you notice during the pause, if anything? |
| Two-line evening note (journalling) | Look back at one plan from today, without judging it | 3 min | 4 | Is there one small thing you'd like to try tomorrow? |
| Start tracker | Practise starting a task, and notice each start | 3 min | 3 | What made starting easier or harder? |
| Phone out of reach at bedtime (phone use) | Decide ahead of time where your phone will go at bedtime | 3 min | 4 | What might get in the way tonight? |
| Phone away while I start (phone use) | Give yourself a few minutes to start studying without your phone nearby | 12 min | 3 | What made it easier or harder? |

**Content structure:** reused from Task 2, with three new practice fields: `purpose`, `minutes` and an optional `finishMessage`. All three can be edited on the admin screen, and FORMAT.md is updated.

**Wording fixes**
- The breathing pause used to say "put your phone face down", but the steps are on the phone. It now says to keep the phone in view or read the steps first. It also says to breathe normally or stop if counting feels uncomfortable.
- The evening note now says the note stays in the participant's own notebook or notes app, not in this app.
- "Helps with" is now "Linked to" on practice pages, so the app doesn't promise a result.

### Subtask 1 test (scripted, in a phone-sized browser)
Tested at 320 × 568, 360 × 740, and 320 × 568 with text at 130%.

| Check | Result |
|---|---|
| All 5 practices: overview, every step in order, finish and follow-up | Pass at all 3 settings |
| All 5 practices: repeat, stop, resume, back, skip one step, skip every step | Pass at all 3 settings |
| No sideways scrolling, taps of 44px or more, text of 14px or more, on every screen of the flow | Pass |
| Admin catches an empty purpose or minutes | Pass |
| A new practice added in admin gets the same guided flow, with no code edit | Pass |
| Content check passes; no script errors | Pass |

39 of 39 checks passed. The Task 3 checks were re-run and still pass (22/22, 13/13 and 17/17). This was an automated check, not a teammate or real-phone test.

**Still open:** finishing a practice and the "Quick check-in" are not saved yet. That is Subtask 2.

**Done when** (from the subtask): at least two brief practices have readable instructions, a clear start and finish, and a skip or stop option. ✅ All five do.

## Subtask 2: Implement repeatable practice logging (done)

**What changed:** after finishing a practice, a participant can tap **Log this practice**. Each log is a new entry in **Progress**, which now shows a real list instead of a placeholder.

**Two ways to log**
1. **After finishing a guided practice:** "Log this practice". Finishing alone logs nothing; the participant decides.
2. **From the practice page:** "Already practised?", with a choice of Today or Yesterday. This suits practices done away from the phone, such as moving the phone at bedtime.

Both offer an optional check-in: "How was the pause? Easy / Okay / Tricky". It can be left blank, and tapping an answer again clears it.

**What is stored**

| Stored | Not stored |
|---|---|
| Practice name and id, the day practised, the time it was logged, an entry id, and the check-in answer if one is picked | Nickname, journal text, reflection answers, health details, contact details |

- **Where:** this browser's local storage (`pgf-practice-log-v1`, in the new file `log.js`). Nothing is sent anywhere.
- **How long:** until the entry is deleted, "Delete all entries" is used, or "Leave demo" is tapped. Closing the tab does not remove it.
- Deleting an entry, deleting all, and leaving the demo with entries each need a second tap.
- The sign-in page and footer now say what is kept.

**Progress list:** entries are grouped by day, newest first, with the time and any check-in. It says "a record of what you tried, not a score".

**Changes and fixes**
- The old check-in asked "Did you do it? Yes / No". In a log, "No" would have recorded a practice that didn't happen, so it is now an optional "How did it go?" question. It can still be edited in admin.
- Screens could open slightly scrolled, with the heading hidden behind the menu bar. Fixed for every screen.
- A fast double tap on "Log this practice" could also hit the "See my log" button that replaced it. Extra taps are now ignored for half a second.

### Two-entry test (scripted, in a phone-sized browser)
Tested at 320 × 568, 360 × 740, and 320 × 568 with text at 130%.

| Check | Result |
|---|---|
| Log the breathing pause twice: 2 entries, and the first is unchanged | Pass at all 3 settings |
| Both entries show in Progress | Pass at all 3 settings |
| Both are still there after leaving, reloading, and closing and reopening the tab | Pass at all 3 settings |
| A double tap saves one entry; a check-in is not required | Pass at all 3 settings |
| Logging from two open tabs keeps every entry | Pass at all 3 settings |
| Deleting removes only the chosen entry, after a second tap | Pass at all 3 settings |
| No log is offered after stopping or skipping every step | Pass at all 3 settings |
| If the browser blocks saving, a clear message shows instead of "Logged" | Pass |
| No sideways scrolling, taps of 44px or more, text of 14px or more, no script errors | Pass at all 3 settings |

43 of 43 checks passed. All earlier Task 3 and Task 4 checks were re-run and still pass. This was an automated check, not a teammate or real-phone test.

**Limits:** the log stays on one phone and one browser. Anyone using the same browser can see it until it is cleared. Clearing browser data removes it.

**Done when** (from the subtask): a participant can log the same practice more than once, and each entry is still visible after leaving and returning to the progress view. ✅

## Subtask 3: Connect the two simulated journeys

**What changed:** the Activities page now gives the two example journeys their own clear section, using the existing activity cards and screens. Both are explicitly marked as made-up examples, not real participant experiences. See `docs/TASK4_SUBTASK3_FLOW.md` for the short flow note.

| Example path | Discovery activity | Moment-of-choice reflection | Practice and tracking |
|---|---|---|---|
| Fear of failure and exam anxiety | The night before the test | Arjun worries about failing; each of the three choices asks what influenced it and what could help next time. | Compare notes → one-minute breathing pause; cram or pause and plan → two-line evening note. Choose whether to start, finish, and log the practice in Progress. |
| Phone usage and intentional pauses | Phone outside the room: a 3-night experiment | A simulated late-night message prompts the choice. Reflect on habit, curiosity, pressure, or what helps the participant leave the phone alone. | Both choices map to Phone out of reach at bedtime: a practical pause and intention-setting exercise, followed by optional logging. |

**Implementation details**
- Reused all four existing activities and all five practices; no separate journey pages or new storage keys.
- Added optional `journeyTitle` to the activity data and admin form. The participant view automatically features activities with this title. The validation requires a featured journey to be a simulated non-quiz activity with 1–3 choice-specific reflection questions and a valid practice mapping for every option.
- The exam story explicitly addresses the fear of failure. Choice C now maps to the two-line evening note, rather than the bedtime-phone practice, so **all three exam choices** lead to calming or journalling practices. The phone practice remains available as an alternate suggestion in that story. This is a deliberate update to Task 3's historical mapping table above.
- The phone exercise includes a small pause, picking a safe location, and setting a practical bedtime intention. It makes clear that logging the exercise does not claim that the future behaviour has already happened.
- The participant sees reflection before the recommendation. The mapped practice is first with the reason it was suggested. “Not now – back to activities” makes declining explicit. No practice is logged unless the participant chooses to log it.
- Adjusted scroll positioning so the outcome and recommendation headings are visible below the sticky navigation menu. Updated the content check page to show the featured title, actual option-specific reflection and practice mapping.

**Run the prototype:** unzip the project; serve the `pgf` folder over HTTP (e.g. run `python3 -m http.server 8000` in that folder; open `http://localhost:8000`). To test from a phone on the same Wi-Fi, use the computer's local IP address instead. No build step. Previous local admin edits can be superseded by the new dated default content; copy any needed custom content to JSON before updating.

### Subtask 3 testing

**Run by:** ChatGPT-assisted scripted interaction with the actual app JavaScript and native browser localStorage in an offscreen Chromium-based Qt WebEngine rendering fixture at 320, 360 and 390 CSS-pixel widths. The fixture embeds the unchanged content JSON (instead of fetching it over HTTP) and the app's CSS/scripts. It uses genuine activity links/buttons and DOM rendering; screenshots are 360 × 841 pixels from a 360-pixel-wide browser surface. The eight screenshots show simulated scripted actions, **not real participant data or a teammate/physical phone test**. A fresh live HTTP-browser and real-phone test is still recommended.

| Check | Result |
|---|---|
| Both featured journeys visible alongside the two other activities | Pass |
| Every featured choice has its own reflection before the practice appears | 5/5 paths pass at 320 and 390px; both example paths also pass at 360px |
| Every featured choice leads to its mapped practice | 5/5 paths pass at 320 and 390px; both example paths also pass at 360px |
| The three two-minute-start choices still recommend their mapped practices | 3/3 at both 320 and 390px |
| Both example paths: guided start, finish, explicit log, and Progress record | 2/2 pass at 360px |
| No automatic log; decline, stop and skip-all paths save nothing | Pass |
| Both entries remain after navigating and reloading | Pass (browser localStorage) |
| Quiz still shows a matching practice | Pass |
| Featured title edits in admin appear in the participant view and reset restores defaults | Pass |
| Screen-width fit and 44px+ tap targets on tested routes/steps | Pass at 320, 360 and 390px |
| Content and journey validation including rejected missing mappings/reflections | Pass (13 static assertions; all JS files pass syntax checks) |

**239 scripted assertions passed** (including viewport and tap-target assertions) in the final browser run. These are automated checks, not a substitute for teammate testing. The normal HTTP delivery route was not independently exercised in this environment.

**Done when:** both journeys have a working path from discovery activity and reflection to a matching practice, with a way to start tracking it. ✅ Met in the scripted prototype walkthrough; real-phone verification remains for the team.

## Subtask 4: Build the progress view and check the phone flow

**What changed:** Progress now works as a readable, date-grouped history of tried practices with a clear empty state, summary counts, individual log times, and direct links back to the example journeys and practice library.

- Each attempt retains its own entry, even when the practice is repeated. Practice dates are sorted newest first, labelled Today/Yesterday when appropriate, with a full date and the number of entries for each date.
- A backdated attempt shows both the date the participant selected and the actual date/time it was recorded, rather than implying that it was logged earlier. Optional check-ins are displayed only when supplied.
- Labels make repeating a practice, logging another attempt, reviewing Progress, and confirmed deletion clear. The skip-to-content link now focuses the main content rather than disrupting hash navigation.
- Responsive spacing, flexible cards, and dynamic sticky-navigation offsets keep controls and text accessible at narrow widths and with larger text. Unreadable local storage is reported rather than silently overwritten.
- This remains demo-only; no real participant records, new account, server-side storage, or analytics. Logs remain local to the browser and exit/deletion clears them.

### Automated phone-width walkthrough

Run in a Chromium-based Qt WebEngine fixture using the actual app CSS/JavaScript, native browser localStorage, and unchanged content JSON embedded in the fixture instead of fetched over HTTP. The screenshots are genuine captures of this browser-rendered app, with synthetic choices and dates, not photos of a physical phone or evidence of real participant outcomes.

| Check | Result |
|---|---|
| Empty Progress view and routes back to activities/practices | Pass |
| Exam journey: choice, reflection, breathing pause, explicit logging | Pass |
| Phone journey: choice, reflection, bedtime intention, explicit logging | Pass |
| Repeat each practice using Yesterday | Pass — four separate entries across two practice dates |
| Full practice dates, actual log times, date ordering and optional check-in | Pass |
| Return to Progress after navigation and reload | Pass — four entries retained |
| Clear labels, reachable controls and skip-to-content navigation | Pass |
| Text at least 14px and targets at least 44px in checked screens; no horizontal overflow or clipped control/card text | Pass |
| Confirm individual deletion; retain other entries; confirm clear-all and leave demo | Pass |
| Unreadable/corrupt storage does not silently overwrite old entries | Pass |

**775 scripted assertions passed**, including repeated layout, control reachability and navigation assertions at 320 × 568, 360 × 740, and 320 × 568 with text at 130%. See `docs/T4_Sub4_test_result.json` for the run summary. The scripted demonstration uses a synthetic exam scenario and a synthetic phone-usage scenario; logging the intention-setting exercise is not a claim of future behaviour or improved wellbeing.

**Screenshot evidence:** ten numbered PNGs in the separate screenshot package: empty Progress, both reflections and initial log confirmations, repeat-date form and confirmation, Today and Yesterday groups at 320px, and persisted history after reload at 360px.

### Team member phone walkthrough (reported by the project team)

| Field | Reported result |
|---|---|
| Tester | Roshan (initials R) |
| Date and time | 26 Dec 2026, shortly before the test report; exact time not recorded |
| Device / browser | OnePlus 8T / Chrome |
| Viewport | 412 CSS px |
| Access | Local HTTP URL (address masked in the supplied record) |
| Build | Final Subtask 4 revision (confirmed by project team) |
| Results | 11/11 Pass |
| Issues / fixes needed | None reported |

The completed checklist is in `docs/TASK4_SUBTASK4_PHONE_TEST.md`. The team reported successful completion of both journeys, Today/Yesterday repeats, four retained entries after reload, narrow-screen navigation and text readability, confirmed deletion, and demo exit. These are team-provided results, not independently observed by the automated developer check.

**Remaining limitations:** logs are local to a single browser/origin; no cross-device sync is provided. No further fixes were reported as necessary by the team member.

**Done-when status:** implementation, scripted browser acceptance, and the reported physical-phone walkthrough of the final build all passed. Ready for submission.

**HTTP asset check:** local HTTP serving returned the exact source bytes for HTML, CSS, JavaScript and content JSON. The developer interactive walkthrough itself used the embedded-content browser fixture; the separate team HTTP walkthrough is reported above.

## Task 5: Check the complete demo and fix problems

### Subtask 1: Prepare a demo test checklist (TS2150)

**Prepared:** 26 Dec 2026. **Assigned to:** Srikanth K.

**Baseline:** Task 4 final project, including Roshan’s reported phone walkthrough. The test plan is in `docs/TASK5_SUBTASK1_DEMO_TEST_CHECKLIST.md` (plain text for the team) and `docs/TASK5_SUBTASK1_DEMO_TEST_CHECKLIST.docx` (editable Word version for shared review). Both versions contain the same 27 uniquely identified test cases, with expected results and an editable result column.

| Coverage | Case IDs | What to verify |
|---|---|---|
| Demo entry and exam journey | U01, A01–A05 | Guest entry; discovery, choice, reflection before suggestion; guided breathing practice, explicit log; both alternate mappings and decline path. |
| Phone journey | B01–B04 | Discovery, choice, reflection, bedtime intention practice, explicit log and alternate choice. |
| Progress | P01–P04 | Repeat logs across dates, log times, counts after reload, confirmation of single-entry deletion, stop/skip-all without logging. |
| Admin and participant | C01–C07 | Activity and practice edits through the admin UI; participant updates and reload; invalid edit and linked-practice removal blocked; reset test changes. |
| Mobile and safety | M01–M02, S01–S03, Z01 | Narrow widths, larger text, layout and navigation, demo-only/simulated content, no therapy/medical-advice claims, privacy, cleanup. |

The run instructions use an isolated browser profile, a Guest or fictional nickname and local HTTP. The checklist includes tester/device/date/build fields, an issue-and-fix record and a retest outcome. A teammate should try the two complete paths without coaching. Results start as **Not run**; earlier Task 4 results are not treated as the new Task 5 validation. Subsequent subtasks should record actual observations, fix blockers and retest.

**Preparation verification:** both document versions were checked for all 27 unique IDs and matching expected results; the five featured choices were checked against the unchanged content JSON mappings and reflection questions. The Word file was rendered for readability. No application code or content data changed in Subtask 1; interactive Task 5 testing is still to be conducted in the remaining subtasks.

**Done when:** both journeys, admin content edits, progress updates, small-screen layout, simulated-content notices and non-therapy notices are covered by the checklist. ✅ The checklist is ready to use.

### Subtask 2: Run both journeys on a small screen (TS2151)

**Run date:** 27 Dec 2026. **Baseline:** Task 5 Subtask 1, unchanged application code and content.

Both simulated participant journeys were completed in a Chromium-based Qt WebEngine browser fixture at 320 × 568 and 360 × 740 CSS px and 320 × 568 at 130% text. The app scripts/styles and content JSON were embedded unchanged (fixture-only scrollbar hiding; intercepted content fetch). Real browser-local storage and full reload were used. The run is scripted, not an independent teammate/physical phone test.

- Full exam and phone paths (discovery, choice, reflection, matching practice, guided practice, explicit log and Progress) passed at all 3 settings. Alternate choices, decline/stop/skip-all paths, repeat logs across two dates, reload persistence and individual deletion passed.
- 54 case executions passed, 3 failed across 3 settings (including two participant-only checks); 624 passing scripted assertions. Across the cumulative 27-ID checklist: 16 Pass, 1 Fail, 10 Not run (including S01/Z01 whose participant portions passed but admin portions are pending).
- 168 recorded layout measurements passed, with no horizontal overflow or clipped checked containers, readable measured text and reachable checked controls. See detailed report for settings and measurements.
- **I-01 / S02 (open):** the recommendation/practice overview says self-discovery, not treatment, but the interface lacks an explicit “not therapy or medical advice” notice, including guided steps. Log for Task 5 Subtask 4. No blocking core-journey defect observed. A minor back-arrow replacement glyph was observed in the offscreen render; verify in the target browser.
- **Teammate walkthrough completed (reported by the project team):** Roshan (R), 26 Dec 2026 (exact time not supplied), OnePlus 8T / Chrome at 412 CSS px, confirmed latest build. All 14 checks passed, including both complete journeys, practice logs, Progress, text readability, navigation without horizontal scrolling, simulated labels and no real personal/sensitive data requests. No issues or failed steps reported. The supplied form is recorded in `docs/TASK5_SUBTASK2_TEAMMATE_FORM.md`; these are teammate-reported, not independently observed developer results. No new phone screenshot was provided.

**Files:** the cumulative checklist in Markdown and Word has been updated; `docs/TASK5_SUBTASK2_SMALL_SCREEN_RESULTS.md` records outcomes and issue/retest details; `docs/T5_Sub2_test_result.json` contains the actual browser test results; `docs/T5_Sub2_test-journeys.js` is the scripted test logic. Screenshots separately packaged.

**Done when:** both journeys passed scripted acceptance and the teammate-reported physical-phone walkthrough. Subtask 2 acceptance criterion is met on the supplied evidence. Retain I-01 / S02 for the final fixes and retest; admin edits are still pending for Subtask 3.

### Subtask 3: Check admin edits and progress updates (TS2152)

**Run date:** 27 Dec 2026. Baseline: signed-off Task 5 Subtask 2 package; no application code or default JSON modified.

- Real local HTTP app assets, Chromium-based Qt WebEngine browser, 320×568 and 360×740 CSS px and 320×568 at 130% text. Harness adds only test script and hidden scrollbars to a separate copy of the HTML; uses actual demo controls, browser-local storage and full reload.
- Temporarily edited exam activity One-line summary to “TEST ONLY – a fictional student reflects on exam worry.” and breathing practice Purpose to “TEST ONLY – notice a pause during a fictional study scenario.” using the admin forms. Participant discovery card and practice overview displayed the changes, including the journey recommendation link. Simulated labels, choice/reflection and mappings preserved.
- Three baseline logs through the demo UI remained unchanged after the saves. Completed and explicitly logged both journeys, giving 3→4→5 records, across two practice dates. Exact five entries and edits persisted after reload. Reset restored original content and kept logs; confirmed clear-all, exit and re-entry left an empty demo.
- Missing title validation blocked invalid edit; deleting a linked practice was prevented. 39 case executions passed, 0 failed; 705 passing assertions. Cumulative 27 IDs: Pass 26   Fail 1   Blocked 0   Not run 0. See the detailed results for all measurements.
- **I-01 / S02 remains open** (non-therapy/medical-advice notice gap). **I-02 / C05 supplemental:** validation error summary link opens a confusing leave confirmation for an in-page focus jump; save protection still works. Fix and repeat in Subtask 4. Visual review also logged **I-03 / M02:** crowded nav labels at 320px / 130% text, and **I-04 / C06:** misleading “before saving” heading when Delete is blocked. These are non-blocking polish/clarity issues, not failed core checks. No blocking failure in the required admin-edit and progress flow.
- Admin edits are same-origin/browser-local and visible on navigation or reload; no cloud or simultaneous multi-admin sync is certified. Outcome-tag membership preserved; order normalized to checkbox order. No new human admin or physical-phone test claimed; the earlier teammate sign-off remains recorded separately.

**Evidence:** `docs/TASK5_SUBTASK3_ADMIN_PROGRESS_RESULTS.md`, raw `docs/T5_Sub3_test_result.json`, scripted test and HTTP harness under docs. 23 browser-rendered screenshots in the separate evidence ZIP.

**Done-when:** admin edits appeared in the participant flow and both logged practices updated Progress as expected. Subtask 3 acceptance met. Proceed to final fixes and retest.

### Subtask 4: Fix blockers and repeat failed checks (TS2153)

**Final regression date:** 27 Dec 2026. **Baseline:** Task 5 Subtask 3.

Implemented the four recorded fixes: explicit self-discovery / non-therapy / non-medical-advice scope (I-01), validation focus button that does not activate the real unsaved-change guard (I-02), separated two-row tabs on narrow screens (I-03), deletion-specific heading (I-04). Added clear fictional-name / example notices and a Simulated entry label to the log form, confirmation and every Progress row. The demo does not measure clinical outcomes. Default journey content and mappings remain byte-identical; existing browser-storage schema and progress history are preserved.

- Fresh final developer regression in Qt WebEngine over local HTTP at 320×568, 360×740 and 320×568 at 130% text. Actual UI, synthetic Guest attempts only, full reloads, no real participant data.
- **27/27 checklist IDs Pass; 96/96 case executions; 1,476 passing assertions; 291/291 layout measurements; 336 admin control hit-tests; no captured app JS errors or measured horizontal overflow.**
- Both journeys (including alternatives, decline, guided completion, stop, all-skipped), repeat logs, single and clear-all deletion confirmations, persistence and demo exit passed. Admin edits visible in participant flow, and Progress 3→4→5 with earlier records intact. Invalid save / linked deletion blocked, fixed error jump, real leave guard, and content reset passed. All four issues closed.
- Team-reported physical-phone walkthrough from Subtask 2: 14/14 Pass, preserved; no new physical-phone test of final revision claimed. Remaining limits: browser-local demo, not secured admin / real accounts, no cross-device sync, validation on Save, outcome tag order may normalize on admin save without changing memberships. Qt responsive tests not comprehensive device/accessibility certification.

**Final evidence:** `docs/TASK5_SUBTASK4_FIX_AND_RETEST_RESULTS.md`, final updated checklist Markdown/Word, raw final participant and admin results and verification JSON; 42 screenshots in separate ZIP. `README.md` includes run and demo instructions. Temporary fictional edits and practice logs were removed via demo controls in regression. No TEST ONLY text in shipped runtime files.

**Done when:** technical fixes complete and relevant checks passed again. All four Task 5 subtasks now have documented evidence. Final prototype ready for team review and demo.
