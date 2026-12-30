# Final fix and retest record
**Team TARS / Personal Growth Framework (PGF) / InspireMinds**  
Task 5, Subtask 4 (TS2153): Fix blockers and repeat failed checks  
Final regression: 27 Dec 2026 | Baseline: Task 5 Subtask 3 | Final build: Task 5 Subtask 4

## Outcome

**Pass — 27/27 checklist IDs; all four recorded issues fixed and retested.** Both featured journeys work from discovery to reflection, matching optional guided practice, explicit simulated log and Progress. Admin content changes are reflected in the participant flow and persist on reload without replacing earlier logs. No unresolved blocker was observed in these test settings. The demo now explicitly states its self-discovery, simulated-content and non-therapy scope.

This is fresh scripted developer evidence, not a claim that a teammate physically tested the final revision. The earlier team-provided 14/14 walkthrough (Roshan, 26 Dec 2026, OnePlus 8T / Chrome, 412 CSS px) is preserved in the Subtask 2 form. The final app is still a browser-local prototype.

## 1. Fix / retest log

Priority: I-01 is the failed safety requirement; I-02 to I-04 are the previously documented supplemental clarity issues. Core journeys, existing logs and admin edit integrity were the regression priority. The original issue observations are retained in the Subtask 2–3 reports.

| Issue | Before / reproduction | Implemented fix | Final observed outcome |
| --- | --- | --- | --- |
| I-01 / S02 — required safety scope | Recommendation / practice said not treatment; missing explicit not therapy or medical advice including guided steps. | Shared scope: “Self-discovery demo only — not therapy, treatment or medical advice.” Home, sign-in, reflection, recommendation, practice overview, guided / finish / stop views, admin and footer. Fictional names and simulated attempts only, no real personal or sensitive data. | **Closed / Pass** at all three settings. Both journeys' reflection, recommendation, practice detail and guidance showed the scope; prior optional practice and stop paths retained. |
| I-02 / C05 — error action | In exam admin editor, clear Title, Save, tap Add a title. In-page focus action brought up an unnecessary unsaved-changes prompt. | Real button for validation jump (type=button), focuses invalid input after vertical scroll. Actual route changes remain protected; invalid fields get aria-invalid. | **Closed / Pass** at all three settings. Invalid Save blocked; error button focused Title without leave dialog. Real Cancel still prompted; Stay retained draft; Leave without saving kept existing valid content and all logs. |
| I-03 / M02 — crowded nav | At 320 CSS px / 130% text, four tabs nearly touched. | Two-row, two-column tabs at narrow widths, separated by visible space and current-tab highlight; retained dynamic sticky offset. | **Closed / Pass** at all three settings. Four tabs separated; all scanned admin controls reachable, no page overflow or measured clipping. Earlier tight layout and final enlarged-text screenshots document the change. |
| I-04 / C06 — deletion wording | Delete linked breathing practice; warning says “before saving” even though deleting. | “Cannot delete this practice.” with linked activity explanation; separate deletion storage-error wording. | **Closed / Pass** at all three settings. Linked deletion prevented, practice recommendation and logs remained accessible and unchanged. |

Additional requirement: existing demo logs previously lacked an explicit label on each row. The final log form, confirmation, and every displayed Progress row now say **Simulated entry**. The form asks for imaginary attempts / check-ins; Progress explains that records are not scores, health records, or proof of real behaviour. Existing date/time fields, IDs and local schema were preserved. Home plan is labelled simulated, scenario cards retain Simulated example and the names are identified as fictional.

## 2. Final regression method and results

Ran the real final CSS, JavaScript and data JSON over local HTTP using Chromium-based Qt WebEngine, with a separate test-only HTML copy that appended the automation script and hid offscreen-renderer scrollbars. The harness exercised rendered controls with centre hit-testing and vertical scrolling, form input/change events, browser-local storage and full reloads. It did not synthesize success results or pre-seed journey logs. All attempts, edited text, timestamps and check-ins were synthetic; the only session identity was Guest. Each screen setting used an isolated demo session. Text enlargement is root-font sizing, not a physical device setting.

| Screen setting | Participant case executions | Admin case executions | Assertions passed | Layout measurements passed |
| --- | ---: | ---: | ---: | ---: |
| 320×568 at 100% | 19/19 | 13/13 | 492 | 97 |
| 360×740 at 100% | 19/19 | 13/13 | 492 | 97 |
| 320×568 at 130% | 19/19 | 13/13 | 492 | 97 |
| **Total** | **57/57** | **39/39** | **1,476** | **291** |

**96/96 case executions passed; 0 failed final assertions; 0 captured application JavaScript errors.** The 96 executions include checklist split portions and extra admin setup / end-to-end logging cases, across 3 settings; these are not 96 different checklist IDs. All 27 unique checklist IDs passed in each setting (S01 and Z01 have participant and admin portions). 336 control hit-tests were recorded in admin scans in addition to participant action hit-tests. All measured document widths fitted the viewport; no measured horizontal overflow or clipping. Minimum measured text: 14 CSS px at normal text, 18.2 CSS px at 130%. This is not a comprehensive accessibility audit.

Initial automation attempt: U01 passed but A01 assertion still expected the exact old Activity-list text (“Made-up scenarios, not real participants”). The final list adds “and fictional names”; the stale literal in the test was corrected and both full final suites rerun. No app change was made to force this assertion to pass. Initial raw harness result retained separately, not counted as final regression.

### Checklist coverage (actual observed)

| Checklist ID(s) | Final tested behaviour | Result |
| --- | --- | --- |
| U01, A01–A05 | Guest only, empty Progress, exam scenario label, choice-specific reflection precedes practice. Breathing pause logged only when explicitly selected; two alternative choices lead to Two-line evening note; decline does not log. | Pass ×3 |
| B01–B04 | Phone scenario, both choices and reflection, matching bedtime planning practice, optional blank check-in, second log; decline does not log. | Pass ×3 |
| P01–P04 | Today + Yesterday repeat logs yield four distinct entries; sorted by practice date and actual log time; four retained on full reload. Deleting one requires confirmation and leaves three. Stop and skip-all paths do not log. | Pass ×3 |
| C01–C04 | Two actual UI edits to exam summary and breathing purpose, seen in participant list, direct overview and guided route; three baseline logs intact, then new logs appended 3→4→5. Exact five entries / edits preserved on reload. | Pass ×3 |
| C05–C07 | Missing Title blocked; fixed jump focuses field, real leave guard still works; linked practice deletion blocked with correct heading; confirmed reset restores original content and mappings without changing log history. | Pass ×3 |
| M01–M02 | Both participant journeys, Progress and admin forms tested across responsive settings; sticky offset, readability and control access verified, including separated tabs at 130% text. | Pass ×3 |
| S01–S03 | Guest / fictional names and scenarios; explicit non-therapy scope; visible simulated-entry labels; optional discrete check-in only, no reflection text saved. Demo history is not a score. Admin uses fictional content and browser-local store. | Pass ×3 |
| Z01 | Reset content restored original data; confirmed delete-all then Leave demo cleared nickname, choices and practice logs. Re-entry showed empty history. | Pass ×3 |

## 3. Remaining known limitations (not hidden or claimed as implemented)

- The browser-only prototype provides no real account, secured admin identity, server database, production access control, data synchronization across devices, or clinical assessment. Admin changes appear on navigation / reload in the same browser and origin. No simultaneous multi-admin edit guarantees.
- For an already-saved admin form, checkbox outcome-tag order can normalize on Save; the tested tags' membership, choice order, reflection content and mappings were preserved. Reset restored the original bundled content. Validation summary is recomputed on Save rather than on each keystroke.
- Measurements are simulated phone layouts in Qt WebEngine with hidden fixture scrollbars; not a claim of universal mobile browser/device compatibility. Earlier offscreen back-arrow glyph rendering can differ from target phone Chrome. A fresh physical-phone/team retest of this final code revision is not independently observed; the earlier teammate walkthrough remains recorded. Use the final checklist on the team's phone if a fresh human sign-off is required.
- Storage must be enabled; no offline file:// mode. No personal/sensitive inputs should be used. Demo can be opened through local HTTP as described in README.md.

No open blocking defect was found in this final scripted run.

## 4. Evidence and reproducibility

Saved raw results and reproduction scripts under docs: `T5_Sub4_participant_result.json`, `T5_Sub4_admin_result.json`, `T5_Sub4_initial_harness_result.json`, `T5_Sub4_test-participant.js`, `T5_Sub4_test-admin.js`, `T5_Sub4_run-test.sh`, `T5_Sub4_http_harness.py`, `T5_Sub4_serve_http.py` and `T5_Sub4_verification.json`. The runner is configured for the developer's Slicer/Qt environment, not a dependency of the prototype; use the manual checklist on other machines.

The original content JSON, validator and content checker are byte-identical to Subtask 3. Changed only index.html, style.css, app.js, admin.js, participant.js and log.js for notices, narrow navigation and admin behaviour; no default journey data or practice mapping was replaced. Test-only admin edits were restored with the normal Reset control and all synthetic records cleared by the app. Historical Task 4 / Task 5 reports and raw results remain in the ZIP. All runtime JavaScript files passed syntax checking; content validator reported 0 errors.

**42 genuine browser screenshots:** separate evidence ZIP, named by participant (P) or admin (A) test and viewport. Before-fix originals are in the previous Subtask 2 and 3 evidence ZIPs.

| Evidence group | Key final screenshots |
| --- | --- |
| Scope and demo identity | P_00_home_scope_360, P_00_signin_scope_360, P_01_exam_simulated_320, P_05_phone_simulated_360 |
| Reflection / recommendation / guide | P_02_exam_reflection_320, P_03_exam_guided_320, P_06_phone_reflection_320, P_07_phone_guided_320, P_12_safety_notice_fixed_360, P_13_practice_scope_360 |
| Progress and simulated entries | P_04_exam_logged_360, P_08_phone_logged_360, P_09_progress_320_today, P_10_progress_320_yesterday, P_11_progress_reload_360 |
| Activity / practice save and propagation | A_03_activity_edit_360, A_04_activity_saved_360, A_05_activity_participant_updated_360, A_07_practice_saved_320, A_08_practice_participant_updated_320, A_11_progress_five_360, A_12_progress_reload_360 |
| Fixed validation and deletion headings | A_13_required_title_error_320, A_14_validation_title_focused_320, A_14_real_leave_guard_retained_320, A_15_linked_practice_delete_blocked_360 |
| Reset and enlarged text | A_16_admin_reset_360, A_17_progress_after_reset_360, A_18_cleanup_empty_progress_360, A_19_activity_form_large_text_320, A_20_practice_form_large_text_320, A_21_nav_large_text_320 |

Files have full prefix TARS_T5_Sub4_ and .png extension. All are from final passing runs.

**Conclusion:** Subtask 4 technical done-when is met by the documented final regression: earlier issues fixed, both complete journeys and admin edits retested, logs reflected correctly, and demo labels explicit. The team's reported earlier physical-phone test is distinct from this automated evidence. Task 5's shared checklist and concise issue-and-fix record are ready to use with the working prototype.
