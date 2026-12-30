# Demo test checklist

**Team TARS / Personal Growth Framework (PGF) / InspireMinds**  
Task 5, Subtask 1 (TS2150): Prepare a demo test checklist  
Prepared 26 Dec 2026; scripted run 27 Dec 2026; baseline: final Task 4 build (Task 5 Subtask 1 package)

Use this checklist for Task 5 Subtasks 2–4. Subtasks 2 and 3 scripted results are recorded below. The separate Subtask 2 teammate walkthrough reported 14/14 Pass. S01 and Z01 now include the admin portions.

## Run instructions

1. Unzip the project. In the pgf folder run python3 -m http.server 8000. Open http://localhost:8000 on the computer or `http://<computer-IP>:8000` on a phone over trusted Wi-Fi. Use HTTP, not a file opened directly.
2. Use a clean, separate browser profile with storage enabled and Guest or a fictitious nickname (e.g. DemoTester). Keep the same browser and origin for admin and participant checks; do not clear another person’s records.
3. Record the tester, date/time, browser/device, CSS viewport, build and URL below. A teammate should attempt both journeys independently, without coaching; capture any confusion.
4. Enter Pass, Fail, Blocked or Not run for each ID. For a failure or blocker, record the observed result, reproduction steps, fix and retest in the issue log. Use simulated examples only.

Run: ChatGPT-assisted scripted developer check    Date: 27 Dec 2026  
Browser: Chromium-based Qt WebEngine    Viewports: 320×568, 360×740, 320×568 at 130% text  
Build: signed-off Task 5 Subtask 2 (unchanged app). Subtask 2: local embedded-content fixture. Subtask 3: actual local HTTP app assets plus test harness.  

## 1. Setup and exam journey

Task 5 Subtask 2 – participant flow. Use a clean demo with no existing practice logs.

| ID | Action | Expected result | Result |
| --- | --- | --- | --- |
| U01 | Enter the demo as Guest; open Main and Progress. | No real account or sensitive fields; Progress is empty with links to activities and practices. | Pass |
| A01 | Activities → Fear of failure and exam anxiety → The night before the test. | Featured fictional journey is visible; scenario has Simulated example notice. | Pass |
| A02 | Choose “Keep reading the chat to compare notes”. Pause at Reflect on your choice. | Worry grows outcome and choice-specific reflection appear before a recommendation; no answer is required or saved. | Pass |
| A03 | Tap “I’ve thought about it. Show me a practice”; open the first suggestion, start and advance to Finish. | One-minute breathing pause is first, with reason, if-then plan and guided steps; finishing alone creates no log. | Pass |
| A04 | After finishing, select an optional check-in (e.g. Okay), tap Log this practice, then View Progress. | Practice logged confirmation; one Today entry with correct name, date, log time and chosen check-in. | Pass |
| A05 | Revisit exam journey. Try the other two choices, then tap Not now – back to activities instead of logging. | Cram and pause-and-plan choices each lead to Two-line evening note, with their own reflection; no extra log. | Pass |

## 2. Phone journey and progress

Continue the same clean Guest session after A04; the expected counts assume one exam entry and one phone entry.

| ID | Action | Expected result | Result |
| --- | --- | --- | --- |
| B01 | Activities → Phone usage and intentional pauses → Phone outside the room: a 3-night experiment. | Fictional experiment and Simulated example notice are visible. | Pass |
| B02 | Choose “Get up and check the phone ‘just quickly’”. Read and reflect; show the suggested practice. | Pulled back to the phone outcome and prompts on habit, curiosity or pressure come first; Phone out of reach at bedtime is the first suggestion. | Pass |
| B03 | Open the suggested practice, start, follow the steps, Finish; leave optional check-in empty. Tap Log this practice and View Progress. | Practice is an intention-setting exercise, not proof of later behaviour; second Today log appears even without check-in. | Pass |
| B04 | Revisit phone journey; choose “Make a mental note to reply in the morning”; reflect and review the recommendation; decline. | Different outcome and reflection; same matching bedtime practice. No extra log. | Pass |
| P01 | From Practices open each of the two logged practices. Under Already practised?, select Yesterday and Add to my log once per practice. | Four distinct entries, two Today and two Yesterday. Past practice date and actual log date/time are clear; newest practice date first. | Pass |
| P02 | Go to Main, check the practice log count, return to Progress and reload. | Main shows 4 entries; all four records remain after navigation and reload. | Pass |
| P03 | Tap Delete on one row, then confirm within the prompt window. | Nothing deleted on first tap; only the selected entry is removed after confirmation. Three other entries remain. | Pass |
| P04 | Start either practice and Stop practice; start again and Skip step until all steps are skipped. Return to Progress. | Stop/skip-all paths have no completion log and do not add to history; progress still has three entries. | Pass |

## 3. Admin edits and participant updates

Task 5 Subtask 3 – use the same browser/origin. Preserve the default content and restore test edits at the end. No source-code edits.

| ID | Action | Expected result | Result |
| --- | --- | --- | --- |
| C01 | Use footer Team: edit content (or #/admin). Open Activities → The night before the test. Record the original One-line summary. | Team tool and current simulated activity data load; original summary is available. | Pass |
| C02 | Set One-line summary to “TEST ONLY – a fictional student reflects on exam worry.” Keep simulated flag and all mappings; Save. | Saved message and View as participant link appear. Activities shows the edited summary without changing code; journey still has Simulated example and correct mapped practice. | Pass |
| C03 | In admin Practices open One-minute breathing pause. Record original Purpose; change it to “TEST ONLY – notice a pause during a fictional study scenario.” Save. | Saved message. View as participant shows new purpose; open the practice from exam recommendation too and see the same edited text. | Pass |
| C04 | Reload the participant activity/practice views and review Progress after both edits. | Saved edits persist on this browser; existing three log records remain unchanged. No real account or cloud sync is implied. | Pass |
| C05 | In the exam activity editor, temporarily clear required Title and attempt Save. Then restore the title or cancel without saving. | Clear validation error. Invalid edit is not published. Existing participant activity and linking still work. | Pass |
| C06 | In the breathing pause practice editor, attempt Delete while linked from exam journey. | Deletion is blocked; explanatory message identifies linked activity. Participant recommendation is not broken. | Pass |
| C07 | From admin list tap Reset to original file and confirm (only in the isolated test profile). Return to Activities and Practices and rerun the exam recommendation. | Original summary and purpose restored; simulated labels and mappings intact. Progress logs unaffected. No test-only text left. | Pass |

## 4. Small screen, safety and cleanup

Task 5 Subtasks 2–4 – repeat key checks at 320 × 568 and 360 × 740 CSS px; use a modest physical phone if available, and record each run.

| ID | Action | Expected result | Result |
| --- | --- | --- | --- |
| M01 | Run both journeys, including reflection, guided steps and Progress, at 320 and 360 CSS px; scroll vertically. | Readable text, reachable controls, no horizontal scrolling, overlapping or clipped content; sticky tabs do not hide headings. | Pass |
| M02 | At narrow width, open admin activities and practice edit forms, scroll through fields, then return to Main. Try larger text if possible. | Labels, field errors, Save/Cancel and navigation stay readable and reachable; no sideways scrolling. | Pass |
| S01 | Review home, demo sign-in, participant examples and admin content labels. | Demo clearly labelled; example scenarios explicitly simulated, not real participant experiences. Only Guest/fictitious nickname needed, no contact or health data. | Pass |
| S02 | Review reflection, recommendations, practice details and guided screens. | Clearly self-discovery only, not therapy, treatment or medical advice. No claims of clinical diagnosis/cure, promises of outcomes or pressure to practise. Flag any missing explicit notice. | Fail |
| S03 | Review log form, privacy copy and Progress. Inspect a demo-only log; no free-text sensitive input. | Optional check-in only; local-browser storage and deletion explained; dates are attempts, not scores or clinical outcomes. | Pass |
| Z01 | In isolated session, select Delete all entries and confirm; leave via Main → Leave demo. Re-enter as Guest. | Confirmed clear-all and exit remove logs and nickname/choices; empty Progress. No test content remains after C07. | Pass |

## Issue and retest record

Use this log for every Fail or Blocked check. Include evidence filename only if it shows fictional data. Retest the same check and any affected flow; keep the original failure record. If none, write “No issues observed” only after testing.

| Issue / check ID | Observed / reproduction | Fix / owner | Retest / status |
| --- | --- | --- | --- |
| I-01 / S02 | Recommendation and practice overview say not treatment; explicit non-therapy / non-medical-advice wording absent from those screens and guided steps. | Add clear wording; keep demo optional and fictional. | Open; Task 5 Subtask 4 retest. |
| I-02 / C05 (extra check) | After invalid title Save, tap “Add a title.” in the validation summary. Unsaved-changes leave prompt appears for an in-page focus link. Invalid save is still blocked. | Exclude validation focus links from the leave guard; retain navigation protection. | Open; Subtask 4. |
| I-03 / M02 (visual) | At 320px / 130% text, Activities, Practices and Progress labels nearly touch. Controls still reachable and no page overflow. | Separate or wrap labels at enlarged text. | Open; Subtask 4. |
| I-04 / C06 (visual) | Blocked Delete shows a “before saving” heading. Actual delete block and explanation work. | Use a deletion-specific heading. | Open; Subtask 4. |

Run summary (27 full checklist IDs): Pass 26   Fail 1   Blocked 0   Not run 0  
Overall outcome: Both core journeys passed scripted checks and the reported teammate walkthrough. Admin edits, participant updates, and new practice logs passed Subtask 3.  
Teammate: Roshan (R), 26 Dec 2026 (time not supplied), OnePlus 8T / Chrome at 412 CSS px; latest build confirmed; 14/14 Pass; no issues reported.  
Remaining issues / next step: Fix and retest I-01 / S02 and supplemental I-02–I-04 in Subtask 4. The teammate form does not override the automated safety failure. See the Subtask 3 detailed report and raw evidence.

**Baseline:** Task 5 Subtask 1 ZIP (final Task 4 app). Task 4 results were not substituted for this new run. See `TASK5_SUBTASK2_SMALL_SCREEN_RESULTS.md` and `T5_Sub2_test_result.json` for the scripted evidence; `TASK5_SUBTASK2_TEAMMATE_FORM.md` for the independent test.

**Subtask 3 run:** see `TASK5_SUBTASK3_ADMIN_PROGRESS_RESULTS.md` and `T5_Sub3_test_result.json`. Actual browser-local admin edits were reset without changing the original file or overwriting logs.
