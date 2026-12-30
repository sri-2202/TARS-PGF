# Task 4 · Subtask 4 — Phone walkthrough and review

**Project:** Team TARS / Personal Growth Framework (PGF) / InspireMinds  
**Assignee:** Srikar K M  
**Task:** Build the progress view and check the phone flow

## Part A — Automated developer check

See the Subtask 4 section of `NOTES.md` and `T4_Sub4_test_result.json` for the automated check. The automated demonstration uses the app's real JavaScript, controls and browser-local storage; the activity scenarios and practice log attempts are synthetic. It is not a real participant or physical-phone test.

## Part B — Team member test (completed)

**Status:** Completed by team member (reported by the project team on 26 Dec 2026). Final Subtask 4 build confirmed by the team.

Tester: Roshan  
Date and time: 26 Dec 2026, shortly before the test report (exact time not recorded)  
Device/browser: OnePlus 8T / Chrome  
Screen width (if known): 412 CSS px  
How opened (local HTTP URL or deployed prototype): Local HTTP URL (`http://192.168.1.X:8000`)

### Before testing
1. Unzip the project. From the `pgf` folder run `python3 -m http.server 8000`. Open `http://localhost:8000` on the same computer. On a phone connected to the same trusted Wi-Fi, use the computer's local IP instead of localhost, e.g. `http://192.168.1.10:8000` (replace with the real IP; allow the port on the local firewall if needed). A hosted copy is also fine.
2. Use a fresh demo session or a private test browser profile with storage enabled. Select **Skip – continue as Guest**. Use only imaginary example attempts; do not enter real personal or health data.
3. If using desktop device mode, set the viewport to about 320 × 568 or 360 × 740 CSS px. Prefer a physical narrow phone for the team member test.
4. If the test is in a browser where someone has already logged practices, do **not** erase them; use a separate test profile/browser.

| Step | What to do | Expected result | Actual result (Pass/Fail) |
|---|---|---|---|
| 1 | Open **Progress** before logging. | Empty state with links to journeys and practices. | Pass |
| 2 | Open **Fear of failure and exam anxiety** from Activities; choose “Keep reading the chat to compare notes.” | Corresponding outcome and reflection appear before a practice is suggested. | Pass |
| 3 | Continue to **One-minute breathing pause**, start the practice, advance through the steps, and finish. | No entry yet; Log this practice is available with an optional check-in. | Pass |
| 4 | Tap Log this practice, then **View Progress**. | One entry for the breathing pause, dated Today, with log time. | Pass |
| 5 | Open **Phone usage and intentional pauses**; choose “Get up and check the phone ‘just quickly’.” | Outcome and reflection appear before the phone-intention practice. | Pass |
| 6 | Continue, start **Phone out of reach at bedtime**, advance, finish and choose Log this practice. Review Progress. | Two entries for the two practices. Phone entry records the planning exercise, not proof of later behaviour. | Pass |
| 7 | Browse Practices, open the breathing pause, scroll to Already practised?, select Yesterday and Add to my log. Repeat for the phone practice. | Four separate entries; two for Today, two for Yesterday. No earlier log is overwritten. Yesterday's rows show the actual later log date/time. | Pass |
| 8 | Open Main, return to Progress, reload the page. | All four entries are still present, newest practice date first. | Pass |
| 9 | Scroll through both journeys and Progress. Check text, buttons and navigation at narrow width; try increased text size if possible. | Readable text, reachable controls, no horizontal scrolling or overlapping controls. | Pass |
| 10 | Tap one row's Delete once, then confirm. | No removal on first tap; only the chosen entry is removed on confirmation. | Pass |
| 11 | In the test session only, use Delete all entries and confirm; leave the demo. | Empty history and demo session cleared. | Pass |

**Issues observed:**  
None.

**Fix or follow-up needed:**  
None.

**Overall result (reported):** Pass — 11/11  
**Tester initials:** R

If any step fails, record the device, browser, action, expected and observed result. Retest after a fix. The team member results above were supplied by the project team. The accompanying screenshots are from the separate automated demonstration; they are not photos of Roshan’s device.
