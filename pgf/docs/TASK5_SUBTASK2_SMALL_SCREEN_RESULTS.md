# Task 5, Subtask 2 — Small-screen journey test results

**Project:** Team TARS / Personal Growth Framework (PGF) / InspireMinds  
**Date:** 27 Dec 2026 (local browser timezone Asia/Kolkata)  
**Status:** Scripted participant testing and reported teammate walkthrough completed.

## Method and scope

The unchanged Task 5 Subtask 1 application was rendered in a Chromium-based Qt WebEngine browser fixture at 320 × 568 and 360 × 740 CSS px, plus 320 × 568 with root text at 130%. The fixture embedded the unchanged HTML, JavaScript, CSS and content JSON (with scrollbars visually hidden in the fixture and content fetch intercepted to serve the identical JSON). It used actual browser-local storage, scripted clicks on the existing UI, and verified each click's target using browser hit-testing after vertical scrolling. Reloads were actual browser reloads; no practice logs were pre-seeded. This is not a live HTTP-browser or physical-device usability test. Only Guest and fictional example choices were used. The screenshots are browser-rendered evidence of this test, not photos of a teammate's device.

The app code and default content were not modified. Task 4 testing remains historical evidence. This is a fresh Task 5 run. The admin-edit cases C01–C07 and M02, and the admin portions of S01 and Z01, remain for the next subtask.

## Results

54 passing case executions and 3 failing executions across three settings (19 checks per setting including two participant-only partial checks). **624 passed scripted assertions**, excluding the separate failed explicit safety check at each setting. The cumulative 27-ID checklist is **16 Pass, 1 Fail, 0 Blocked, 10 Not run**; S01/Z01 partially checked, not yet fully passed.

| Checklist ID | 320 × 568 | 360 × 740 | 320 × 568, 130% text | Observation |
|---|---|---|---|---|
| U01 | Pass | Pass | Pass | Guest demo; no contact/health fields, empty Progress and both navigation links. |
| A01 | Pass | Pass | Pass | Exam journey and its simulated badge/fictional scenario visible. |
| A02 | Pass | Pass | Pass | Worry grows feedback and two choice-specific questions appear before suggestion; no text entry. |
| A03 | Pass | Pass | Pass | Correct mapped breathing pause, guided steps and voluntary completion; no automatic entry. |
| A04 | Pass | Pass | Pass | One Today breathing-pause entry with actual log time and Okay check-in. |
| A05 | Pass | Pass | Pass | Both alternate exam choices map to Two-line evening note; specific reflection; declining creates no entry. |
| B01 | Pass | Pass | Pass | Phone experiment and simulated badge shown. |
| B02 | Pass | Pass | Pass | Pulled back to the phone outcome, two reflection prompts, mapped bedtime practice. |
| B03 | Pass | Pass | Pass | Completed synthetic intention-setting steps; second Today entry, no required check-in. |
| B04 | Pass | Pass | Pass | Morning reply branch has different feedback/reflection; same matching practice; no log when declined. |
| P01 | Pass | Pass | Pass | Four records grouped by Today/Yesterday; two each; actual log time and no overwrites. |
| P02 | Pass | Pass | Pass | Main count 4; all four exact entry IDs retained after navigating and full browser reload. |
| P03 | Pass | Pass | Pass | Confirmation required; only intended row removed and count updated to 3. |
| P04 | Pass | Pass | Pass | Stopping and skipping every step leave the three existing entries unchanged. |
| C01 | Not run | Not run | Not run | Not run; deferred to remaining subtasks. |
| C02 | Not run | Not run | Not run | Not run; deferred to remaining subtasks. |
| C03 | Not run | Not run | Not run | Not run; deferred to remaining subtasks. |
| C04 | Not run | Not run | Not run | Not run; deferred to remaining subtasks. |
| C05 | Not run | Not run | Not run | Not run; deferred to remaining subtasks. |
| C06 | Not run | Not run | Not run | Not run; deferred to remaining subtasks. |
| C07 | Not run | Not run | Not run | Not run; deferred to remaining subtasks. |
| M01 | Pass | Pass | Pass | All layout snapshots passed at all 3 settings (see metrics below); hit-tested controls after vertical scrolling. |
| M02 | Not run | Not run | Not run | Not run; deferred to remaining subtasks. |
| S01 | Partial pass | Partial pass | Partial pass | Participant checks passed at all 3 settings; admin portion not run. Status remains Not run until full check. |
| S02 | Fail | Fail | Fail | Recommendation and practice overview say optional self-discovery, not treatment; no explicit 'not therapy or medical advice' notice on those screens or guided steps. Non-blocking safety wording gap, carry to Subtask 4. |
| S03 | Pass | Pass | Pass | Progress is local-only, a record not a score; synthetic log schema has no real personal data. |
| Z01 | Partial pass | Partial pass | Partial pass | Participant clear-all/exit/re-entry passed at all 3 settings; admin reset portion not run. Status remains Not run. |

## Small-screen measurements

| Setting | Screen measurements | Maximum horizontal overflow | Smallest tested text | Smallest tested target | Violations |
|---|---:|---:|---:|---:|---:|
| 320×568 at 100% | 56 | 0 px | 14 px | 44 px | 0 |
| 360×740 at 100% | 56 | 0 px | 14 px | 44 px | 0 |
| 320×568 at 130% | 56 | 0 px | 18.2 px | 44 px | 0 |

Text size, control bounds and clipping were measured on the checked screens. The targets of scripted interactions were verified after vertical scrolling. Visual evidence is captured at each main stage; the reported physical-phone walkthrough below provides separate human observations of clarity and device-specific behaviour.

## Issues and follow-up

| ID | Severity / status | Screen and reproduction | Observed vs expected | Next step |
|---|---|---|---|---|
| I-01 / S02 | Safety copy gap; open, not a navigation blocker | Guest → Activities → exam journey → first choice → reflect → show matching practice → open practice → Start practice; repeat at all three settings. | Recommendation and overview say “optional self-discovery ... not treatment”; guided screen does not explicitly state not therapy or medical advice, nor does the footer. The required clear non-therapy/non-medical-advice language is not fully met. | Add explicit self-discovery-only, not therapy or medical advice wording in the relevant interface; repeat S02 and both journeys in Subtask 4. Screenshot: TARS_T5_Sub2_12_safety_notice_gap_360.png. |
| Observation V-01 | Minor renderer observation; not a confirmed application defect | Activity scenario back link in offscreen Qt render. | Back-arrow glyph appears as a replacement box; “All activities” remains legible and usable. | No navigation issues reported by the teammate on Chrome; the specific glyph was not individually checked. Verify it in the target browser if needed. |

No blocking failure was observed in either core journey. The safety wording issue is intentionally left open for the fix-and-retest subtask; the app is not claimed to be final-demo ready. One initial test-harness timeout was resolved by waiting for hash navigation to settle; this was a scripted harness race, not a confirmed app failure. The first run also reached every case but hit a browser-title length limit exporting the detailed results; the final run uses chunked result export.

## Team member acceptance

**Completed — Pass (reported by the project team).**

| Field | Reported result |
|---|---|
| Tester | Roshan (initials R) |
| Date | 26 Dec 2026; exact time not provided |
| Device / browser | OnePlus 8T / Chrome |
| Viewport | 412 CSS px |
| Latest project build tested | Yes |
| Checks | 14/14 Pass |
| Issues or confusion | None reported |
| Screen or steps causing failure | None reported |

Both journeys, matching practice completion and logging, Progress, readable text, navigation without horizontal scrolling, clear next steps, simulated labels and no real personal or sensitive data requests were reported as passing. Full results are recorded in `TASK5_SUBTASK2_TEAMMATE_FORM.md`. Date and build confirmation are retained as provided; no exact time or access URL was supplied. The application code is unchanged from the preceding build. This is team-supplied evidence; no physical-device screen capture or independent observation was supplied to the developer.

**Done-when assessment:** both complete journeys and progress updates passed scripted narrow-layout checks and the reported teammate walkthrough. Checklist records all findings and the open safety copy issue. Subtask 2's acceptance criterion is met on the supplied evidence. S02 remains failed in the cumulative checklist; admin checks and final fix/retest remain to be completed.
