// Task 5 Subtask 3 acceptance. Actual UI, local HTTP assets, fictional Guest data.
// No mutations to app source or JSON. Read-only storage inspection except isolation reset
// between test settings. Edits, practice logs, reset, and cleanup use the app controls.
window.addEventListener("DOMContentLoaded", async () => {
 const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const q=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
 const visible=e=>e&&e.getClientRects().length>0&&!e.closest("[hidden]");
 const text=e=>e?.textContent.replace(/\s+/g," ").trim()||"";
 const wait=async f=>{for(let n=0;n<250;n++){try{let v=f();if(v)return v;}catch(e){}await sleep(25);}throw Error("Timeout "+String(f));};
 const settings=[[320,568,100],[360,740,100],[320,568,130]];
 const state=JSON.parse(sessionStorage.getItem("t5-admin-test")||"null");
 let run=state?.run||0,cases=state?.cases||[],checks=state?.checks||[],layouts=state?.layouts||[],errors=state?.errors||[],observations=state?.observations||[],snapshots=state?.snapshots||[],setting="",current="setup",lastAction="",baselineLogs=state?.baselineLogs||null,afterLogs=state?.afterLogs||null,savedEdits=state?.savedEdits||null;
 const base=await fetch("data/content.json",{cache:"no-store"}).then(r=>r.json());
 const exam=base.activities.find(a=>a.id==="act-story-night-before"),phone=base.activities.find(a=>a.id==="act-exp-phone-outside");
 const breathing=base.practices.find(p=>p.id==="prac-breathing-pause"),bedtime=base.practices.find(p=>p.id==="prac-phone-out");
 const summary="TEST ONLY – a fictional student reflects on exam worry.";
 const purpose="TEST ONLY – notice a pause during a fictional study scenario.";
 const saved=()=>JSON.parse(localStorage.getItem(CONTENT_KEY)||"null");
 const logs=()=>practiceLog.all(),serial=x=>JSON.stringify(x),same=(a,b)=>serial(a)===serial(b);
 const canonical=x=>x&&typeof x==="object"?(Array.isArray(x)?x.map(canonical):Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])]))):x;
 const deep=(a,b)=>same(canonical(a),canonical(b));
 // Checkbox outcome tag order is display-only; compare sets while preserving
 // choice sequence, question order, practice mappings and all other fields.
 const tagNormalized=a=>({...a,outcomeTags:a.outcomeTags.slice().sort(),choicePoint:{...a.choicePoint,options:a.choicePoint.options.map(o=>({...o,outcomeTags:o.outcomeTags.slice().sort()}))}});
 const oldUnchanged=()=>baselineLogs.every((x,i)=>deep(x,logs()[i]));
 const date=()=>dayKey(new Date());
 const yesterday=()=>{let d=new Date();d.setDate(d.getDate()-1);return dayKey(d);};
 const ok=(name,b)=>{checks.push({setting,case:current,name,pass:!!b});if(!b)throw Error(name);};
 const soft=(name,b)=>{checks.push({setting,case:current,name,pass:!!b});return !!b;};
 const record=(id,status,detail)=>{cases.push({setting,id,status,detail});document.title="CASE|"+setting+"|"+id+"|"+status;};
 const note=(id,detail)=>observations.push({setting,id,detail});
 window.addEventListener("error",e=>errors.push({setting,case:current,message:String(e.message)}));
 window.addEventListener("unhandledrejection",e=>errors.push({setting,case:current,message:String(e.reason)}));
 const size=async()=>{let [w,h,z]=settings[run];setting=w+"×"+h+" at "+z+"%";document.title="SIZE|"+w+"|"+h;await sleep(500);document.documentElement.style.fontSize=z+"%";await sleep(100);current="viewport";ok("Viewport CSS width and height",innerWidth===w&&Math.abs(innerHeight-h)<=2);};
 const scroll=async e=>{e.scrollIntoView({block:"center"});await sleep(25);};
 const hit=e=>{const r=e.getBoundingClientRect(),h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return !!h&&(h===e||e.contains(h));};
 const reach=async(s,label=s)=>{lastAction=label;await sleep(40);const e=await wait(()=>visible(q(s))&&q(s));await scroll(e);await wait(()=>hit(e));ok(label+" reachable after vertical scroll",true);return e;};
 const click=async(s,label=s)=>{const e=await reach(s,label);e.click();await sleep(65);};
 const edit=async(s,v,label)=>{const e=await reach(s,label);e.focus({preventScroll:true});e.value=v;e.dispatchEvent(new Event("input",{bubbles:true}));e.dispatchEvent(new Event("change",{bubbles:true}));e.blur();ok(label+" field accepts value",e.value===v);};
 const nav=async(path,sel)=>{await click('#main-nav a[href="#'+path+'"]',"Navigate "+path);await wait(()=>visible(q(sel)));};
 const admin=async()=>{await click('.app-footer a[href="#/admin"]',"Team: edit content");await wait(()=>q("#admin .seg"));};
 const aform=async()=>{await admin();await click('#admin a[href="#/admin/activity/'+exam.id+'"]',"Edit exam activity");await wait(()=>q("#a-summary"));};
 const pform=async()=>{await admin();await click('#admin a[href="#/admin/practices"]',"Admin Practices");await wait(()=>q('#admin a[href="#/admin/practice/'+breathing.id+'"]'));await click('#admin a[href="#/admin/practice/'+breathing.id+'"]',"Edit breathing practice");await wait(()=>q("#p-purpose"));};
 const shot=async(name,sel)=>{if(sel){const e=await wait(()=>visible(q(sel))&&q(sel));window.scrollTo(0,scrollY+e.getBoundingClientRect().top-(q("#main-nav")?.offsetHeight||0)-8);}else window.scrollTo(0,0);await sleep(110);document.title="SHOT|TARS_T5_Sub4_A_"+name;await sleep(550);};
 const fit=async(name,scan=false)=>{
   const root=document.documentElement,w=root.clientWidth;
   let controls=all("#main-nav a,#main .btn,#main .menu-item,#main .back,#main .link-btn,#main .seg a,#main .input,#main .chk,#main .choice,#main .run-stop,#main summary,#main .error-jump").filter(visible);
   const txt=all("#main h1,#main h2,#main p,#main label,#main legend,#main a,#main button,#main .input,#main-nav a").filter(e=>visible(e)&&(text(e)||e.value));
   const rects=controls.map(e=>({el:e,r:e.getBoundingClientRect()}));
   const outside=rects.filter(({r})=>r.left< -1||r.right>w+1).map(({el})=>el.id||text(el));
   const clipping=all("#main .card,#main .field,#main .chk,#main .btn,#main .menu-item,#main-nav a,#main .sub,#main .form-errors").filter(e=>visible(e)&&e.scrollWidth>e.clientWidth+2).map(e=>(e.id||text(e)).slice(0,80));
   let unreachable=[];
   const tabs=all("#main-nav a").filter(visible), tabRects=tabs.map(e=>e.getBoundingClientRect());
   const navSpacing=tabRects.every((r,i)=>tabRects.slice(i+1).every(t=>t.top>=r.bottom+2||r.top>=t.bottom+2||t.left>=r.right+5||r.left>=t.right+5));
   const twoRows=new Set(tabRects.map(r=>Math.round(r.top))).size===2;
   const navFits=(!tabs.length)||(tabs.length===4&&navSpacing&&twoRows&&tabRects.every(r=>r.width>100&&r.height>=44));
   if(scan)for(const e of controls){await scroll(e);if(!hit(e))unreachable.push(e.id||text(e).slice(0,80));}
   const minText=Math.min(...txt.map(e=>parseFloat(getComputedStyle(e).fontSize)));
   const bigger=rects.filter(({el})=>!el.matches(".input, .link-btn")||el.matches("button"));
   const minHeight=Math.min(...bigger.map(({r})=>r.height));
   const r={setting,case:current,screen:name,innerWidth:innerWidth,clientWidth:w,scrollWidth:root.scrollWidth,controls:controls.length,scanned:scan?controls.length:0,minText:+minText.toFixed(2),minControlHeight:+minHeight.toFixed(2),outside,clipping,unreachable,navSpacing,twoRows,navFits,pass:navFits&&root.scrollWidth<=w+1&&!outside.length&&!clipping.length&&!unreachable.length&&minText>=13.99};
   layouts.push(r);return r;
 };
 const runCase=async(id,fn)=>{current=id;lastAction="";try{let d=await fn();record(id,"Pass",d||"Expected result observed.");}catch(e){record(id,"Fail",String(e)+"; last action: "+lastAction);try{await shot("FAIL_"+run+"_"+id);}catch(_){}throw e;}};
 const list=async()=>nav("/activities","#journey-list");
 const openActivity=async a=>{
   await list();const card=q('#journey-list a[href="#/activity/'+a.id+'"]');
   ok(a.id+" participant card present",!!card);
   if(a.id===exam.id&&saved())ok("Updated exam summary in participant Activities list",text(card).includes(summary)&&!text(card).includes(exam.summary));
   await click('#journey-list a[href="#/activity/'+a.id+'"]',a.journeyTitle);await wait(()=>q("#choice-step"));
   ok("Scenario name and simulated label",text(q("#pv h1"))===a.title&&text(q(".badge-sim"))==="Simulated example"&&/simulated/i.test(text(q("#pv .card"))));
   await fit(a.id+" discovery");
 };
 const routePractice=async(a,p,requirePurpose=false)=>{
   const o=a.choicePoint.options[0];
   await openActivity(a);
   await click('#choice-step [data-opt="'+o.id+'"]',o.text);await wait(()=>visible(q("#reflect")));
   ok("Correct outcome and choice-specific reflection before recommendation",text(q("#outcome-step")).includes(o.outcome)&&o.reflectionQuestions.every(x=>text(q("#reflect")).includes(x))&&!visible(q("#ending"))&&!q("#reflect input,#reflect textarea"));
   await fit(a.id+" reflection");
   await click("#to-practice","Continue from reflection");await wait(()=>visible(q("#main-practice a")));
   ok("Matching practice link and explanation",q("#main-practice a").getAttribute("href")==="#/practice/"+p.id&&text(q("#main-practice a")).includes(p.name)&&text(q("#ending")).includes(o.text));
   await fit(a.id+" recommendation");
   if(run===1&&requirePurpose)await shot(a===exam?"06_exam_matching_practice_360":"09_phone_matching_practice_360","#suggested-heading");
   await click("#main-practice a","Open matching practice");await wait(()=>q("#start-practice"));
   ok("Correct practice and exact purpose",text(q("#pv h1"))===p.name&&text(q("#pv .lead"))===(a===exam&&requirePurpose?purpose:p.purpose)&&text(q(".from-choice")).includes(o.text)&&text(q(".plan")).includes(p.ifThen));
   await fit(p.id+" overview");
   if(run===1&&requirePurpose&&a===exam)await shot("07_exam_edited_purpose_360","#pv h1");
 };
 const progress=async(n,p)=>{await wait(()=>q("#log-count"));ok("Progress count "+n,parseInt(text(q("#log-count")))===n&&all(".log-item").length===n&&logs().length===n);
   ok("Distinct log IDs",new Set(logs().map(e=>e.id)).size===n);
   if(p)ok("New practice correctly displayed in Progress",text(q("#log-view")).includes(p.name));
   ok("Only demo log fields",logs().every(e=>Object.keys(e).every(k=>["id","practiceId","name","day","at","checkIn"].includes(k))));
   await fit("Progress with "+n+" entries");
 };
 const finish=async(p,checkin,capture)=>{
   const old=logs();
   await click("#start-practice","Start guided practice");await wait(()=>q("#run-next"));
   for(let i=0;i<p.steps.length;i++){
     ok("Guided step "+(i+1),text(q(".run-count"))==="Step "+(i+1)+" of "+p.steps.length&&text(q(".run-step")).includes(p.steps[i]));
     if(i===0)await fit(p.id+" guided");
     await click("#run-next",i===p.steps.length-1?"Finish":"Next step");
   }
   await wait(()=>q("#log-box .log-save"));
   ok("Finish does not automatically log",text(q("#pv h1"))==="Practice finished"&&deep(logs(),old));
   if(p===bedtime)ok("Phone practice explicitly logs planning, not later behavior",text(q("#pv")).includes(p.finishMessage));
   if(checkin) await click('#log-box [data-v="'+checkin+'"]',"Optional check-in");
   else ok("Optional check-in left blank",!q('#log-box [data-group="check"] [aria-pressed="true"]'));
   await click("#log-box .log-save","Log this practice");await wait(()=>q(".log-done"));
   const entries=logs(),e=entries.slice(-1)[0];
   ok("Exactly one new log; all previous entries byte-equivalent",entries.length===old.length+1&&deep(old,entries.slice(0,-1)));
   ok("New record has correct practice ID/name/date/time and optional check-in",e.practiceId===p.id&&e.name===p.name&&e.day===date()&&Number.isFinite(Date.parse(e.at))&&(checkin?e.checkIn===checkin:!("checkIn" in e)));
   ok("Explicit logged confirmation",text(q(".log-done")).includes("Practice logged"));
   await fit(p.id+" logged");
   if(capture&&run===1)await shot(p===breathing?"08_exam_logged_360":"10_phone_logged_360","#log-box");
   await sleep(520);await click('#log-box a[href="#/progress"]',"View Progress");
   await progress(entries.length,p);
 };
 const seed=async()=>{
   for(const [p,d] of [[breathing,0],[bedtime,0],[breathing,1]]){
     await nav("/practices",'#pv a[href="#/practice/'+p.id+'"]');await click('#pv a[href="#/practice/'+p.id+'"]',"Open demo practice "+p.name);await wait(()=>q("#log-box .log-save"));
     if(d)await click('#log-box [data-group="day"] [data-v="1"]',"Select Yesterday");
     const prev=logs();await click("#log-box .log-save","Add to my log");await wait(()=>q(".log-done"));
     const e=logs().slice(-1)[0];ok("Synthetic baseline practice log added via UI",logs().length===prev.length+1&&deep(prev,logs().slice(0,-1))&&e.practiceId===p.id&&e.day===(d?yesterday():date()));
     await sleep(520);await click('#log-box a[href="#/progress"]',"View baseline Progress");
     await progress(prev.length+1,p);
   }
   baselineLogs=logs();snapshots.push({setting,stage:"before admin edits",entries:baselineLogs});
   if(run===1)await shot("01_progress_before_admin_360");
 };
 const resetAndStart=async()=>{
   // Each viewport is an isolated synthetic test run. Never access user demo data.
   localStorage.removeItem(CONTENT_KEY);localStorage.removeItem(LOG_KEY);session.end();ADMIN.content=null;
   location.hash="#/";await wait(()=>text(q("#main h1")).includes("Turn what"));
   await click("#main a.btn","Enter demo");await wait(()=>q("#guest"));ok("Only optional nickname input, no personal/health fields",all("#signin input").length===1&&text(q("#main")).includes("No email, phone number, password or health details"));
   await click("#guest","Continue as Guest");await wait(()=>q("#leave"));await nav("/progress","#log-view .empty");
   ok("Fresh demo Guest and empty Progress",session.nickname==="Guest"&&logs().length===0&&!saved());
 };
 const firstPhase=async()=>{
  await runCase("SETUP",async()=>{await resetAndStart();await seed();return "Guest and 3 synthetic baseline logs created using actual practice log controls, not pre-seeded.";});
  await runCase("C01",async()=>{
    await admin();ok("Team tool label and default source",text(q("#main")).includes("Team tool")&&text(q("#admin")).includes("Showing the original file, data/content.json"));
    ok("Both admin journey cards marked simulated",[exam,phone].every(a=>text(q('#admin a[href="#/admin/activity/'+a.id+'"]')).includes("Simulated")));
    await fit("Admin activity list",true);
    await click('#admin a[href="#/admin/activity/'+exam.id+'"]',"Open exam activity");await wait(()=>q("#a-summary"));
    ok("Original summary and simulated flag",q("#a-summary").value===exam.summary&&q("#a-sim").checked);
    if(run===1)await shot("02_activity_original_360","[data-field='a-summary']");
    await fit("Activity edit form",true);if(run===2)await shot("19_activity_form_large_text_320","[data-field='a-summary']");
    return "Team tool opened; original activity summary and simulated flag verified.";
  });
  await runCase("C02",async()=>{
    await edit("#a-summary",summary,"Edit one-line summary");if(run===1)await shot("03_activity_edit_360","[data-field='a-summary']");
    await click('#form button[type="submit"]',"Save activity");await wait(()=>q(".flash a"));
    const s=saved();ok("Save confirmation and correct participant link",text(q(".flash")).includes('Saved "'+exam.title+'"')&&q(".flash a").getAttribute("href")==="#/activity/"+exam.id);
    const savedActivity=s?.content.activities.find(x=>x.id===exam.id);
    if(savedActivity&&!deep(savedActivity,{...exam,summary}))note("V-03", "Saving through checkbox controls normalizes outcome tag order; old/new arrays: "+serial({before:exam.outcomeTags,after:savedActivity.outcomeTags,beforeChoices:exam.choicePoint.options.map(o=>o.outcomeTags),afterChoices:savedActivity.choicePoint.options.map(o=>o.outcomeTags)}));
    ok("Saved activity valid, summary updated, same tag sets, choices, mappings and other values",s&&s.basedOn===base.updatedAt&&deep(tagNormalized(savedActivity),tagNormalized({...exam,summary}))&&!validateContent(s.content).length);
    ok("Unaffected activities and practices retained",deep(s.content.activities.filter(a=>a.id!==exam.id),base.activities.filter(a=>a.id!==exam.id))&&deep(s.content.practices,base.practices));
    ok("Admin edit left baseline logs unchanged",deep(logs(),baselineLogs));
    if(run===1)await shot("04_activity_saved_360",".flash");
    await click(".flash a","View as participant");await wait(()=>q("#choice-step"));
    ok("Participant direct activity remains simulated",text(q("#pv h1"))===exam.title&&text(q(".badge-sim"))==="Simulated example");
    await list();ok("Updated summary appears in participant discovery card only",text(q('#journey-list a[href="#/activity/'+exam.id+'"]')).includes(summary)&&!text(q('#journey-list a[href="#/activity/'+exam.id+'"]')).includes(exam.summary));
    if(run===1)await shot("05_activity_participant_updated_360","#journey-list a");
    return "New summary visible in participant Activities card; simulated label, choices and mappings retained; old 3 records unchanged.";
  });
  await runCase("C03",async()=>{
    await pform();ok("Original purpose loaded",q("#p-purpose").value===breathing.purpose);
    await fit("Practice edit form",true);if(run===2)await shot("20_practice_form_large_text_320","[data-field='p-purpose']");
    await edit("#p-purpose",purpose,"Edit practice purpose");if(run===0)await shot("06_practice_edit_320","[data-field='p-purpose']");
    await click('#form button[type="submit"]',"Save practice");await wait(()=>q(".flash a"));
    const s=saved();
    ok("Practice save message/participant link",text(q(".flash")).includes('Saved "'+breathing.name+'"')&&q(".flash a").getAttribute("href")==="#/practice/"+breathing.id);
    ok("Saved practice purpose only changed; previous activity edit preserved; valid content",deep(s.content.practices.find(p=>p.id===breathing.id),{...breathing,purpose})&&s.content.activities.find(a=>a.id===exam.id).summary===summary&&!validateContent(s.content).length);
    ok("Practice edit left baseline logs unchanged",deep(logs(),baselineLogs));
    if(run===0)await shot("07_practice_saved_320",".flash");
    await click(".flash a","View edited practice as participant");await wait(()=>q("#start-practice"));ok("Edited purpose on direct participant practice overview",text(q("#pv .lead"))===purpose&&text(q("#pv h1"))===breathing.name);
    if(run===0)await shot("08_practice_participant_updated_320","#pv h1");
    await routePractice(exam,breathing,true);
    return "Practice purpose edit is visible directly and from exam journey recommendation; no other fields changed; prior records intact.";
  });
  await runCase("J-EXAM",async()=>{await finish(breathing,"Okay",true);ok("Fourth log appended while original 3 preserved",logs().length===4&&oldUnchanged());return "Exam journey attempted and explicitly logged after admin edit; Progress 3→4.";});
  await runCase("J-PHONE",async()=>{await routePractice(phone,bedtime,true);await finish(bedtime,"",true);ok("Fifth log appended while original 3 preserved",logs().length===5&&oldUnchanged());return "Phone journey completed and planning practice logged with blank optional check-in; Progress 4→5.";});
  current="C04";afterLogs=logs();savedEdits=saved();snapshots.push({setting,stage:"after 2 edited-flow practice logs",entries:afterLogs,contentSource:"saved",activitySummary:summary,practicePurpose:purpose});
  ok("3 original entries, 2 distinct new Today entries, two dates",oldUnchanged()&&afterLogs.length===5&&afterLogs[3].practiceId===breathing.id&&afterLogs[4].practiceId===bedtime.id&&new Set(afterLogs.map(e=>e.day)).size===2);
  if(run===1)await shot("11_progress_five_360");
  await nav("/profile","#leave");ok("Main reflects five entries",text(q(".facts")).includes("Practice log entries5")||text(q(".facts")).includes("Practice log entries 5"));
  await nav("/progress","#log-count");await progress(5);
  sessionStorage.setItem("t5-admin-test",JSON.stringify({run,cases,checks,layouts,errors,observations,snapshots,baselineLogs,afterLogs,savedEdits}));
  location.reload();
 };
 const secondPhase=async()=>{
  current="C04";await progress(5);ok("Exact 5 log records after full reload",deep(logs(),afterLogs)&&oldUnchanged());
  ok("Both saved edits and version association persisted after reload",deep(saved(),savedEdits));
  if(run===1)await shot("12_progress_reload_360");
  await routePractice(exam,breathing,true);
  ok("Edited activity and practice appear in participant flow after reload; no extra practice log",deep(logs(),afterLogs));
  record("C04","Pass","Both edits persisted through reload and participant navigation; 5 records retained exactly, including 3 prior records.");
  await runCase("C05",async()=>{
    await aform();const before=saved();
    await edit("#a-title","","Clear required title");await click('#form button[type="submit"]',"Attempt invalid Save");await wait(()=>visible(q("#form-errors")));
    ok("Clear field and summary validation",text(q("#form-errors")).includes("before saving")&&text(q("#form-errors")).includes("Add a title.")&&text(q("#a-title-err")).includes("Add a title.")&&q("#a-title").classList.contains("invalid"));
    ok("Invalid edit not published and log unchanged",deep(saved(),before)&&deep(logs(),afterLogs));
    if(run===0)await shot("13_required_title_error_320","#form-errors");
    // Check error-summary jump; it is an in-page focus target, not a route.
    await click('#form-errors [data-jump="a-title"]',"Jump to title error");
    ok("In-page error button focuses invalid Title, no leave prompt",!visible(q("#leave-bar"))&&document.activeElement===q("#a-title")&&location.hash==="#/admin/activity/"+exam.id&&ADMIN.dirty);
    if(run===0)await shot("14_validation_title_focused_320","#a-title");
    await edit("#a-title",exam.title,"Restore required title in unsaved form");
    await click('#form a.btn[href="#/admin"]',"Attempt route change with dirty form");
    await wait(()=>visible(q("#leave-bar")));
    ok("Actual route change still guarded",ADMIN.dirty&&visible(q("#leave-bar")));
    if(run===0)await shot("14_real_leave_guard_retained_320","#leave-bar");
    await click("#leave-stay","Stay and keep editing");ok("Stay retains current form and draft",q("#a-title").value===exam.title&&ADMIN.dirty&&!visible(q("#leave-bar")));
    await click('#form a.btn[href="#/admin"]',"Cancel invalid edit");await wait(()=>visible(q("#leave-bar")));await click("#leave-go","Leave without saving");await wait(()=>q("#admin .seg"));
    ok("Valid saved content preserved after cancel",deep(saved(),before)&&deep(logs(),afterLogs));
    await openActivity(exam);ok("Original valid title and simulated content remain",text(q("#pv h1"))===exam.title);
    return "Missing title blocked save with a clear error; cancellation retained valid content. Validation action focuses the invalid input without navigation; real leave guard, Stay and discard still work.";
  });
  await runCase("C06",async()=>{
    await pform();const before=saved();
    await click("#delete","Attempt to delete linked practice");await wait(()=>visible(q("#form-errors")));
    ok("Delete prevented, explanatory linked activity",text(q("#form-errors")).includes("Cannot delete this practice.")&&!text(q("#form-errors")).includes("before saving")&&text(q("#form-errors")).includes("This practice is the matching practice for:")&&text(q("#form-errors")).includes(exam.title)&&deep(saved(),before));
    ok("Practice and log not deleted",before.content.practices.some(p=>p.id===breathing.id)&&deep(logs(),afterLogs));
    if(run===1)await shot("15_linked_practice_delete_blocked_360","#form-errors");
    await click('#form a.btn[href="#/admin"]',"Return without deletion");await wait(()=>q("#admin .seg"));
    await routePractice(exam,breathing,true);ok("Linked practice still accessible after blocked deletion",deep(logs(),afterLogs));
    return "Deletion blocked with linked activity explanation; participant recommendation still works and logs are unchanged.";
  });
  await runCase("C07",async()=>{
    await admin();await click("#reset","First Reset tap");ok("Reset requires second tap and preserves data initially",!!saved()&&text(q("#reset")).includes("Tap again")&&deep(logs(),afterLogs));
    await click("#reset","Confirm reset to original file");await wait(()=>q(".flash")&&text(q(".flash")).includes("Edits removed"));
    ok("Content edits removed without clearing practice history",!saved()&&deep(logs(),afterLogs)&&text(q("#admin")).includes("Showing the original file, data/content.json"));
    if(run===1)await shot("16_admin_reset_360",".flash");
    await list();ok("Original summary restored to participant Activities card",text(q('#journey-list a[href="#/activity/'+exam.id+'"]')).includes(exam.summary)&&!text(q("#journey-list")).includes("TEST ONLY"));
    await routePractice(exam,breathing,false);ok("Original practice purpose restored; choices mapped; no test-only copy",text(q("#pv .lead"))===breathing.purpose&&!text(q("#pv")).includes("TEST ONLY"));
    await nav("/progress","#log-count");await progress(5);ok("Full history unchanged after reset",deep(logs(),afterLogs));
    snapshots.push({setting,stage:"after confirmed reset",entries:logs(),contentSource:"file"});
    if(run===1)await shot("17_progress_after_reset_360");
    return "Confirmed reset removed both temporary edits, participant original copy and mappings restored, 5 logs intact.";
  });
  await runCase("S01-ADMIN",async()=>{
    await admin();ok("Admin demo source/local-store label and simulated journey labels",text(q("#admin")).includes("demo store in this browser only")&&[exam,phone].every(a=>text(q('#admin a[href="#/admin/activity/'+a.id+'"]')).includes("Simulated"))&&text(q(".app-footer")).includes("Demo only. No real account"));
    await click('#admin a[href="#/admin/activity/'+exam.id+'"]',"Check simulation control");await wait(()=>q("#a-sim"));ok("Simulated checkbox checked and instructions clear",q("#a-sim").checked&&text(q("#form")).includes("This scenario was made up by the team (simulated)")&&text(q("#form .demo-scope")).includes("fictional names and simulated examples")&&text(q("#form .demo-scope")).includes("not therapy, treatment or medical advice"));
    await click('#form a.btn[href="#/admin"]',"Cancel unchanged form");await wait(()=>q("#admin .seg"));
    return "Admin simulated-content labels and local demo store confirmed; combines with prior participant S01 pass.";
  });
  current="M02";let forms=layouts.filter(x=>x.setting===setting&&["Admin activity list","Activity edit form","Practice edit form"].includes(x.screen));
  await nav("/profile","#leave");ok("Return to Main after admin screens",text(q("#main h1"))==="Hi, Guest");
  if(run===2)await shot("21_nav_large_text_320","#main-nav");
  const pass=forms.length===3&&forms.every(x=>x.pass);soft("Admin form layout and all scanned controls reachable",pass);
  record("M02",pass?"Pass":"Fail",JSON.stringify(forms.map(x=>({screen:x.screen,width:x.clientWidth,scrollWidth:x.scrollWidth,scanned:x.scanned,minText:x.minText,outside:x.outside,clipping:x.clipping,unreachable:x.unreachable}))));
  await runCase("Z01",async()=>{
    await nav("/progress","#log-clear");await click("#log-clear","First tap Delete all");ok("Clear all confirmation required",deep(logs(),afterLogs));await click("#log-clear","Confirm Delete all");await wait(()=>q("#log-view .empty"));ok("Logs empty and no test content after reset",logs().length===0&&!saved());
    await nav("/profile","#leave");await click("#leave","Leave demo");await wait(()=>location.hash==="#/"&&text(q("#main h1")).includes("Turn what"));
    ok("Demo nickname, choices, practice logs cleared",!sessionStorage.getItem("pgf-nickname")&&!sessionStorage.getItem("pgf-choices")&&logs().length===0&&!saved());
    await click("#main a.btn","Enter demo again");await wait(()=>q("#guest"));await click("#guest","Guest again");await wait(()=>q("#leave"));await nav("/progress","#log-view .empty");ok("Re-entry history empty and original source remains",logs().length===0&&!saved());
    if(run===1)await shot("18_cleanup_empty_progress_360");
    return "Both original-content reset and participant cleanup confirmed; new Guest sees empty Progress.";
  });
  // Leave the final isolated demo clean, and keep the test results apart from app storage.
  await nav("/profile","#leave");await click("#leave","Exit isolated test demo");await wait(()=>location.hash==="#/");
  sessionStorage.removeItem("t5-admin-test");
 };
 const emit=async(status,payload)=>{const b64=btoa(unescape(encodeURIComponent(JSON.stringify(payload))));const chunks=b64.match(/.{1,1900}/g)||[];for(let i=0;i<chunks.length;i++){document.title="DATA|"+i+"|"+chunks[i];await sleep(30);}document.title=status+"|"+chunks.length;};
 const result=()=>({settings,cases,checks,assertions:checks.filter(x=>x.pass).length,failedAssertions:checks.filter(x=>!x.pass).length,layouts,errors,observations,snapshots,method:"Actual Chromium-based Qt WebEngine rendering over local HTTP: final app HTML plus appended test script and fixture-only hidden scrollbars; final CSS, JS and content JSON served unchanged. Browser-local UI clicks/form events, real localStorage and full page reload. Synthetic Guest, no physical-phone/admin tester observation.",testedEdits:{activity:{id:exam.id,old:exam.summary,new:summary},practice:{id:breathing.id,old:breathing.purpose,new:purpose}}});
 try {
   await size();if(state){await secondPhase();if(run<settings.length-1){run++;baselineLogs=afterLogs=savedEdits=null;await size();await firstPhase();}else await emit("DONE",result());}
   else await firstPhase();
 }catch(e){sessionStorage.removeItem("t5-admin-test");await emit("FAIL",{...result(),message:String(e),case:current,lastAction,stack:e.stack});}
});
