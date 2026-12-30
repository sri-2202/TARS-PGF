# Task 5, Subtask 3 (TS2152) — Admin edits and progress updates

**Team TARS / Personal Growth Framework (PGF) / InspireMinds**  
**Run date:** 27 Dec 2026 (Asia/Kolkata)  
**Baseline:** Signed-off Task 5 Subtask 2 project, application unchanged.  
**Outcome:** Core acceptance passed. The updated content appears in participant views, both journeys can be completed and logged, and Progress adds the new records without overwriting old history. Issues are retained for Subtask 4.

## Test method and scope

The original project CSS, JavaScript and content JSON were served unchanged over local HTTP to a Chromium-based Qt WebEngine browser at 320×568, 360×740 and 320×568 with root text at 130%. The test harness used a copy of index.html with a separate appended test script and fixture-only hidden scrollbars; the app fetched its original JSON via HTTP. It clicked the existing UI controls with center hit-testing after vertical scrolling, entered values into the actual admin form fields using DOM input/change events, inspected browser-local storage, and used real full page reloads. No direct writes to content data or log records were used to arrange the demonstration. Between runs only the isolated, synthetic browser state was reset. The test is browser-scripted, not a physical-phone or independent human admin test. Roshan's earlier reported Subtask 2 walkthrough is retained, not substituted for this test.

## Temporary admin edits

| Field | Original | Changed through admin UI |
|---|---|---|
| The night before the test — One-line summary | Explore a choice when fear of failing makes it hard to stop studying. | TEST ONLY – a fictional student reflects on exam worry. |
| One-minute breathing pause — Purpose | Take a short break when worry builds, and notice how you feel before you carry on. | TEST ONLY – notice a pause during a fictional study scenario. |

Both test-only edits were visible in the correct places: the exam discovery card on Activities and the breathing practice overview (both direct admin preview and the exam journey's recommendation link). The original practice name, IDs, mappings, choices and reflection questions were retained. The phone journey retained its original fictional scenario and mapped bedtime practice. Default file content and all application source bytes remain unchanged; edits were saved only in the isolated browser, then removed through the Reset to original file control.

## Results against the existing checklist

39 passing case executions, 0 failing executions across the 3 settings, including setup and two complete journey runs per setting. 705 passing assertions, 0 failed assertions. Cumulative 27-ID checklist: **Pass 26   Fail 1   Blocked 0   Not run 0**. The open S02 failure from Subtask 2 has not been retested in this run.

| Check | 320×568 at 100% | 360×740 at 100% | 320×568 at 130% | Observed |
|---|---|---|---|---|
| SETUP | Pass | Pass | Pass | Fresh Guest; 3 synthetic baseline entries created via the existing practice log UI, across Today and Yesterday. |
| C01 | Pass | Pass | Pass | Team tool, original summary, simulated label and flag verified. |
| C02 | Pass | Pass | Pass | Edited summary visible in the exam discovery card; saved validation passed; mappings and tag memberships retained. |
| C03 | Pass | Pass | Pass | Edited purpose visible in direct participant preview and exam recommendation link. Prior logs intact. |
| J-EXAM | Pass | Pass | Pass | Completed guided breathing practice; Finish alone does not log. Explicit Log action adds fourth entry and optional Okay check-in. |
| J-PHONE | Pass | Pass | Pass | Completed guided phone intention practice and explicitly logged with blank check-in. Adds fifth entry; records intention planning, not later phone behaviour. |
| C04 | Pass | Pass | Pass | Both changes persist after full reload and participant navigation; all 5 exact records retained. |
| C05 | Pass | Pass | Pass | Blank required title gives clear error, invalid edit not saved, cancellation leaves good content intact. Supplemental validation jump issue I-02. |
| C06 | Pass | Pass | Pass | Linked practice deletion blocked with linked-activity explanation; recommendation and logs remain intact. |
| C07 | Pass | Pass | Pass | Two-tap reset restores original summary and purpose, keeps mapping and all five logs. |
| S01-ADMIN | Pass | Pass | Pass | Team tool and simulated content label/checkbox, local demo storage copy verified; completes S01 with Subtask 2 participant checks. |
| M02 | Pass | Pass | Pass | Admin list and both edit forms measured and all scanned controls center hit-tested after vertical scrolling; see measurements. |
| Z01 | Pass | Pass | Pass | Reset removed test content; confirmed clear-all, leave and re-entry left empty Guest history. |

## Progress update evidence

| Stage | Entries | Result |
|---|---:|---|
| Baseline logs through existing UI | 3 | Two Today, one Yesterday |
| After both admin edits, before new practice attempts | 3 | No old record changed or disappeared |
| After exam journey and explicit log | 4 | New breathing-pause Today record; optional check-in |
| After phone journey and explicit log | 5 | New bedtime-planning Today record; no forced check-in |
| After full reload | 5 | Exact IDs, names, dates, times and check-ins retained |
| After confirmed content reset | 5 | Original text restored; history unchanged |
| After confirmed clear-all and demo exit/re-entry | 0 | Empty Guest session; no test-only content left |

Each setting demonstrated the same 3→4→5 sequence. The final five logs comprised four Today and one Yesterday across two practice dates. Changes to admin content did not generate practice logs. Only the participant's explicit log action does that. No cloud sync, accounts or clinical outcomes are implied.

## Small-screen measurements

| Setting | Admin screens | Scanned controls | Max horizontal overflow | Smallest measured text | Failing screens |
|---|---:|---:|---:|---:|---:|
| 320×568 at 100% | 3 | 112 | 0 px | 14 px | 0 |
| 360×740 at 100% | 3 | 112 | 0 px | 14 px | 0 |
| 320×568 at 130% | 3 | 112 | 0 px | 18.2 px | 0 |

Across the run, 108 screen layout measurements were recorded (admin forms and participant screens). 0 did not meet the measurement criteria. The admin forms use long single-line inputs that can scroll within the input; the participant cards wrap the full edited copy. Browser-layout measurements do not replace a human readability test. Visual review found crowded navigation labels at 320px / 130% text (I-03), despite passing measurement and reachability checks.

## Issue and follow-up record

| ID | Observation | Status / next action |
|---|---|---|
| I-01 / S02 | Previous explicit “not therapy or medical advice” notice gap. | Open; fix and retest Subtask 4. |
| I-02 / C05 supplemental | At 3/3 settings, clear Title in the exam activity form, Save, then tap the “Add a title.” validation summary link. The in-page focus jump unexpectedly opens an Unsaved changes leave confirmation. Validation itself correctly blocks saving, title is focused and Stay returns to editing. This is confusing but does not prevent valid edits. | Open; exclude validation jump links from the route-leave guard, verify focus and actual Cancel confirmation after fix. Evidence: TARS_T5_Sub3_14_validation_jump_leave_prompt_320.png. |
| I-03 / M02 visual observation | At 320px with 130% text, screenshot review shows the Activities, Practices and Progress tab labels nearly touching. All controls were hit-testable; no page overflow. | Improve tab separation or wrapping without sacrificing target size. Retest enlarged text (TARS_T5_Sub3_19_activity_form_large_text_320.png). |
| I-04 / C06 visual observation | A blocked linked-practice deletion displays the heading “Please fix 1 thing before saving”, although the action is Delete. The explanatory text correctly prevents deletion. | Give the blocked action a deletion-specific heading. Retest linked-practice protection (TARS_T5_Sub3_15_linked_practice_delete_blocked_360.png). |

### Observations and supported limitations

- Outcome tags are reordered into the editor's checkbox order when saving an activity; memberships, choice sequence, reflection and practice mappings are preserved. This is a display-order normalization, not lost content or a broken journey.
- Existing already-open participant content screens do not subscribe to content changes; this demo requires navigation or reload to read newly saved edits. Same-browser, same-origin edits were verified. Cross-device, cloud synchronization and simultaneous multi-admin editing are not supported or certified.
- The app remains a browser-local demo team tool, not a production authentication or publishing system.
- The offscreen browser still displays some arrow glyphs as replacement boxes. Text links remain reachable; the earlier teammate reported no navigation problems on Chrome, but did not specifically check the glyph. No claim is made about every browser.
- Early harness-only runs failed because the offscreen platform initially lacked its configured plugin, and a test helper used unsupported Array.at; a strict outcome-tag order comparison also failed before set-membership comparison was used. Reruns used the same application bytes. These setup/checker issues are not application defects.

## Evidence

The screenshot package contains genuine rendered browser captures, including the before/after content fields and participant views, success messages, practice logging, five-entry Progress before and after reload/reset, validation issue, blocked deletion and cleanup. No teammate photo or real participant data is included.

Raw: `T5_Sub3_test_result.json`. Script: `T5_Sub3_test-admin.js`. HTTP test runner: `T5_Sub3_http_harness.py`, `T5_Sub3_serve_http.py` and `T5_Sub3_run-test.sh`. The test script is documentation/evidence, not loaded by index.html.

**Done when:** a demo admin edit appears in participant flow and completing/logging a practice updates Progress as expected. Both were demonstrated for the signed-off build; the two journeys, reload and reset passed. **Subtask 3 acceptance met; final demo approval deferred to Subtask 4 fixes and repeat checks.**

### Re-run the scripted evidence (developer environment)

The runner uses 3D Slicer's Qt WebEngine widget in offscreen software rendering. It is optional test tooling, not a requirement for running the demo. In the workspace, place the extracted pgf folder and the three harness files (renamed test-admin.js, run-http-browser.py, serve-http.py) under work-t5-sub3; also create delivery-t5-sub3. Start serve-http.py as a local Python process, then use Slicer with its Python script option for run-http-browser.py, with the local HTTP port written by the server. Configure the Qt offscreen software backend for the environment. To manually reproduce the acceptance, use the normal index.html over HTTP, the exact values in the table above, and checklist C01–C07; no harness is needed.
