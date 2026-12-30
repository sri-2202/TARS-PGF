// Scripted participant acceptance test, mapped to Task 5 checklist IDs.
// Every interaction uses existing app controls; synthetic guest data only.
window.addEventListener("DOMContentLoaded", async () => {
 const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const q=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
 const visible=e=>e&&e.getClientRects().length>0&&!e.closest("[hidden]");
 const text=e=>e?.textContent.replace(/\s+/g," ").trim()||"";
 const wait=async f=>{for(let n=0;n<210;n++){try{const v=f();if(v)return v;}catch(e){}await sleep(25);}throw Error("Timeout "+String(f));};
 const settings=[[320,568,100],[360,740,100],[320,568,130]];
 const resume=JSON.parse(sessionStorage.getItem("t5-run-state")||"null");
 let run=resume?.run||0, cases=resume?.cases||[], assertions=resume?.assertions||0, layouts=resume?.layouts||[], checks=resume?.checks||[], errors=resume?.errors||[], current="setup", setting="";
 let lastAction="", currentChecks=[];
 const ok=(name,b)=>{checks.push({setting,case:current,name,pass:!!b});if(!b)throw Error(name);assertions++;currentChecks.push(name);};
 const record=(id,status,detail)=>{const item={setting,id,status,detail,assertions:currentChecks.length};cases.push(item);document.title="CASE|"+setting+"|"+id+"|"+status;};
 window.addEventListener("error",e=>errors.push({setting,case:current,message:String(e.message)}));
 window.addEventListener("unhandledrejection",e=>errors.push({setting,case:current,message:String(e.reason)}));
 const fit=name=>{
   const root=document.documentElement,w=root.clientWidth;
   const controls=all("#main-nav a,#main button,#main a.btn,#main a.menu-item,#main .back,#main .from-choice a,#main summary").filter(visible);
   const bounds=controls.map(e=>({e,r:e.getBoundingClientRect()}));
   const content=all("#main .card,#main .menu-item,#main .log-item,#main .log-detail,#main .choice,#main .btn,#main-nav a").filter(visible);
   const txt=all("#main h1,#main h2,#main h3,#main p,#main a,#main button,#main .menu-desc,#main time,#main-nav a").filter(e=>visible(e)&&text(e));
   const minText=Math.min(...txt.map(e=>parseFloat(getComputedStyle(e).fontSize)));
   const minTarget=Math.min(...bounds.map(({r})=>Math.min(r.width,r.height)));
   const outside=bounds.filter(({r})=>r.left< -1||r.right>w+1).map(({e})=>text(e));
   const clipping=content.filter(e=>e.scrollWidth>e.clientWidth+2).map(e=>text(e).slice(0,75));
   const outcome={setting,case:current,screen:name,width:w,scrollWidth:root.scrollWidth,minText:Number(minText.toFixed(2)),minTarget:Number(minTarget.toFixed(2)),outside,clipping,pass:root.scrollWidth<=w+1&&outside.length===0&&clipping.length===0&&minTarget>=43.5&&minText>=13.99};
   layouts.push(outcome);
 };
 const click=async(s,label=s)=>{
   lastAction=label;
   await sleep(90);const e=await wait(()=>visible(q(s))&&q(s));e.scrollIntoView({block:"center"});
   await sleep(40);
   let hit=await wait(()=>{const r=e.getBoundingClientRect(),h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return h&&(h===e||e.contains(h));});
   ok(label+" reachable after vertical scroll",!!hit);e.click();await sleep(65);
 };
 const nav=async(path,sel)=>{await click('#main-nav a[href="#'+path+'"]',"Navigate "+path);await wait(()=>visible(q(sel)));};
 const shot=async(name,sel)=>{if(sel){const e=await wait(()=>visible(q(sel))&&q(sel));window.scrollTo(0,scrollY+e.getBoundingClientRect().top-(q("#main-nav")?.offsetHeight||0)-8);}else window.scrollTo(0,0);await sleep(130);document.title="SHOT|TARS_T5_Sub4_P_"+name;await sleep(700);};
 const size=async(w,h,zoom)=>{setting=w+"×"+h+" at "+zoom+"%";document.title="SIZE|"+w+"|"+h;await sleep(500);document.documentElement.style.fontSize=zoom+"%";await sleep(100);ok("Viewport width and height",innerWidth===w&&Math.abs(innerHeight-h)<=2);};
 const ids=()=>practiceLog.all().map(e=>e.id), unchanged=old=>JSON.stringify(ids())===JSON.stringify(old);
 const scope=s=>/self-discovery demo only/i.test(s)&&/not therapy, treatment or medical advice/i.test(s);
 const fixtureContent=await fetch("data/content.json",{cache:"no-store"}).then(r=>r.json());
 const byId=id=>fixtureContent.practices.find(p=>p.id===id);
 const exam=fixtureContent.activities.find(a=>a.id==="act-story-night-before");
 const phone=fixtureContent.activities.find(a=>a.id==="act-exp-phone-outside");
 const logCount=()=>parseInt(text(q("#log-count")))||0;
 const thisDate=()=>dayKey(new Date());const yesterday=()=>{const d=new Date();d.setDate(d.getDate()-1);return dayKey(d);};
 const caseRun=async(id,fn)=>{
   current=id;currentChecks=[];lastAction="";
   try {const detail=await fn();record(id,"Pass",detail||"Expected result observed.");}
   catch(e){record(id,"Fail",String(e)+"; last action: "+lastAction);try{await shot("FAIL_"+run+"_"+id);}catch(_){}throw e;}
 };
 const open=async(a)=>{
   await nav("/activities","#journey-list");
   ok("Both featured example journey cards",all("#journey-list .menu-item").length===2&&text(q("#journey-list")).includes(exam.journeyTitle)&&text(q("#journey-list")).includes(phone.journeyTitle));
   ok("Example list says made-up scenarios",document.querySelector("#journey-heading").parentElement.textContent.includes("Made-up scenarios and fictional names, not real participants"));
   fit("Activities");
   await click('#journey-list a[href="#/activity/'+a.id+'"]',a.journeyTitle);
   await wait(()=>q("#choice-step"));
   ok("Correct scenario heading",text(q("#pv h1"))===a.title);
   ok("Simulated badge and fictional scenario",text(q(".badge-sim"))==="Simulated example"&&/simulated/i.test(text(q("#pv .card"))));
   fit(a.journeyTitle+" discovery");
 };
 const choose=async(a,o)=>{
   await click('#choice-step [data-opt="'+o.id+'"]',o.text);await wait(()=>visible(q("#reflect")));
   ok("Chosen option and outcome",text(q("#outcome-step")).includes(o.text)&&text(q("#outcome-step")).includes(o.outcome));
   ok("Choice-specific reflection",o.reflectionQuestions.every(t=>text(q("#reflect")).includes(t)));
   ok("Reflect before suggestion",!visible(q("#ending"))&&text(q("#reflect")).includes("nothing you think here is saved")&&scope(text(q("#reflect")))&&!q("#reflect input,#reflect textarea"));
   fit(a.journeyTitle+" reflection "+o.id);
 };
 const recommend=async(a,o)=>{
   await click("#to-practice","Continue after reflection");await wait(()=>visible(q("#main-practice a")));
   ok("Correct matching practice",q("#main-practice a").getAttribute("href")==="#/practice/"+o.practiceId&&text(q("#main-practice a")).includes(byId(o.practiceId).name));
   ok("Reason for recommendation",text(q("#ending")).includes(o.text)&&scope(text(q("#ending"))));
   fit(a.journeyTitle+" recommendation "+o.id);
 };
 const openPractice=async(a,o)=>{
   await click("#main-practice a","Open matching practice");await wait(()=>q("#start-practice"));
   ok("Correct practice, why recommended and if-then plan",text(q("#pv h1"))===byId(o.practiceId).name&&text(q(".from-choice")).includes(o.text)&&text(q(".plan")).includes(byId(o.practiceId).ifThen));
   ok("Optional practice not treatment",text(q("#pv")).includes("Optional, stop any time")&&scope(text(q("#pv"))));
   fit(a.journeyTitle+" practice overview");
 };
 const finishPractice=async(a,o,capture)=>{
   const old=ids();await click("#start-practice","Start practice");await wait(()=>q("#run-next"));
   for(let i=0;i<byId(o.practiceId).steps.length;i++){
     ok("Guided step "+(i+1),text(q(".run-count"))==="Step "+(i+1)+" of "+byId(o.practiceId).steps.length&&text(q(".run-step")).includes(byId(o.practiceId).steps[i]));
     ok("Explicit non-therapy scope on guided step",scope(text(q("#run .demo-scope"))));
     fit(a.journeyTitle+" guided step "+(i+1));
     if(capture&&i===0) await shot(capture);
     await click("#run-next",i===byId(o.practiceId).steps.length-1?"Finish":"Next step");
   }
   await wait(()=>q("#log-box .log-save"));ok("Finish does not auto-log",unchanged(old)&&text(q("#pv h1"))==="Practice finished");
   ok("Scope after finishing",scope(text(q("#run .demo-scope"))));
   fit(a.journeyTitle+" finished");
 };
 const log=async(a,o,answer)=>{
   const old=ids();if(answer)await click('#log-box [data-v="'+answer+'"]',"Optional check-in "+answer);
   else ok("Check-in is optional and blank",!q('#log-box [data-group="check"] [aria-pressed="true"]'));
   ok("Log box privacy",text(q("#log-box")).includes("Only in this browser")&&text(q("#log-box")).includes("Simulated entry")&&text(q("#log-box")).includes("imaginary practice attempts")&&!q("#log-box input,#log-box textarea"));
   await click("#log-box .log-save","Log this practice");await wait(()=>q(".log-done"));
   const e=practiceLog.all().slice(-1)[0];
   ok("Confirmation and one new log",text(q(".log-done")).includes("Practice logged")&&text(q(".log-done")).includes("Simulated entry")&&ids().length===old.length+1&&old.every(id=>ids().includes(id)));
   ok("Practice ID, name, date/time and optional check-in",e.practiceId===o.practiceId&&e.name===byId(o.practiceId).name&&e.day===thisDate()&&Number.isFinite(Date.parse(e.at))&&(answer?e.checkIn===answer:!( "checkIn" in e)));
   fit(a.journeyTitle+" logged");
   if(run===1)await shot(a===exam?"04_exam_logged_360":"08_phone_logged_360","#log-box");
   await click("#log-box a[href='#/progress']","View Progress");await wait(()=>q("#log-count"));
   ok("Progress shows correct row and count",logCount()===old.length+1&&all(".log-item").length===old.length+1&&text(q("#log-view")).includes(e.name)&&text(q("#log-view")).includes("Today"));
   ok("Every displayed record explicitly simulated",all(".log-item").every(r=>text(r.querySelector(".entry-label"))==="Simulated entry"));
   fit(a.journeyTitle+" Progress");
 };
 const decline=async(a,o)=>{
   const old=ids();await open(a);await choose(a,o);await recommend(a,o);
   await click('#ending a[href="#/activities"]',"Not now – back to activities");
   await wait(()=>q("#journey-list"));ok("Declining does not log",unchanged(old));
 };
 const repeat=async(id)=>{
   const old=ids();await nav("/practices",'#pv a[href="#/practice/'+id+'"]');
   await click('#pv a[href="#/practice/'+id+'"]',"Open practice "+byId(id).name);await wait(()=>q("#log-box .log-save"));
   await click('#log-box [data-group="day"] [data-v="1"]',"Yesterday");
   ok("Yesterday chosen",q('#log-box [data-v="1"]').getAttribute("aria-pressed")==="true");fit("Yesterday log form");
   await click("#log-box .log-save","Add to my log");await wait(()=>q(".log-done"));
   const e=practiceLog.all().slice(-1)[0];
   ok("New distinct entry, earlier practice day, today log instant",ids().length===old.length+1&&old.every(x=>ids().includes(x))&&e.day===yesterday()&&dayKey(new Date(e.at))===thisDate());
   await click("#log-box a[href='#/progress']","View repeat Progress");await wait(()=>q("#log-count"));
 };
 const four=()=>{
   ok("Four distinct practice entries",ids().length===4&&new Set(ids()).size===4&&all(".log-item").length===4&&logCount()===4);
   ok("Two Today and two Yesterday, sorted",all(".log-day h2 time").map(x=>x.dateTime).join(",")===[thisDate(),yesterday()].join(",")&&all(".log-day").every(x=>x.querySelectorAll(".log-item").length===2));
   ok("Second date shows actual log date/time",text(all(".log-day")[1]).includes("Logged "+new Date().toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})+" at"));
   ok("Two practice dates in summary",text(q("#log-days"))==="2 practice dates");
   fit("Four-entry Progress");
 };
 const fresh=async()=>{
   // New synthetic profile for each viewport, not the user's browser.
   localStorage.removeItem(LOG_KEY);localStorage.removeItem("pgf-content-v1");session.end();
   location.hash="#/";await sleep(150);await wait(()=>text(q("#main h1")).includes("Turn what you know"));
   ok("Home includes scope and simulated plan",scope(text(q("#main .demo-scope")))&&text(q("#main")).includes("A simulated if-then plan"));
   if(run===1)await shot("00_home_scope_360","#main h1");
   fit("Home");
   await caseRun("U01",async()=>{
     await click("#main a.btn","Enter demo");await wait(()=>q("#guest"));
     ok("Only optional nickname input; demo sign-in",all("#signin input").length===1&&q("#nick").getAttribute("autocomplete")==="off"&&text(q("#main")).includes("No email, phone number, password or health details"));
     ok("Demo entry requires fictional names, no sensitive data, explicit scope",scope(text(q("#main .demo-scope")))&&text(q("#nick-help")).includes("Fictional names only")&&text(q("#nick-help")).includes("Do not enter real personal or sensitive information"));
     if(run===1)await shot("00_signin_scope_360","#main h1");
     fit("Demo sign-in");
     await click("#guest","Continue as Guest");await wait(()=>q("#leave"));
     ok("Demo account only",text(q("#main")).includes("Hi, Guest")&&text(q("#main")).includes("Demo (no real account)"));
     fit("Main");
     await nav("/progress","#log-view .empty");
     ok("Empty history and recovery links",ids().length===0&&text(q("#log-view")).includes("No practices logged yet")&&q('#log-view a[href="#/activities"]')&&q('#log-view a[href="#/practices"]'));
     fit("Empty Progress");return "Guest demo; no contact/health fields, empty Progress and both navigation links.";
   });
 };
 const firstPhase=async()=>{
   await fresh();
   await caseRun("A01",async()=>{await open(exam);if(run===0)await shot("01_exam_simulated_320");return "Exam journey and its simulated badge/fictional scenario visible."});
   await caseRun("A02",async()=>{await choose(exam,exam.choicePoint.options[0]);if(run===0)await shot("02_exam_reflection_320","#reflect");return "Worry grows feedback and two choice-specific questions appear before suggestion; no text entry."});
   await caseRun("A03",async()=>{await recommend(exam,exam.choicePoint.options[0]);if(run===1)await shot("03_exam_suggestion_360","#suggested-heading");await openPractice(exam,exam.choicePoint.options[0]);await finishPractice(exam,exam.choicePoint.options[0],run===0?"03_exam_guided_320":null);return "Correct mapped breathing pause, guided steps and voluntary completion; no automatic entry."});
   await caseRun("A04",async()=>{await log(exam,exam.choicePoint.options[0],"Okay");return "One Today breathing-pause entry with actual log time and Okay check-in."});
   await caseRun("A05",async()=>{for(const o of exam.choicePoint.options.slice(1))await decline(exam,o);return "Both alternate exam choices map to Two-line evening note; specific reflection; declining creates no entry."});
   await caseRun("B01",async()=>{await open(phone);if(run===1)await shot("05_phone_simulated_360");return "Phone experiment and simulated badge shown."});
   await caseRun("B02",async()=>{await choose(phone,phone.choicePoint.options[0]);if(run===0)await shot("06_phone_reflection_320","#reflect");await recommend(phone,phone.choicePoint.options[0]);if(run===1)await shot("07_phone_suggestion_360","#suggested-heading");return "Pulled back to the phone outcome, two reflection prompts, mapped bedtime practice."});
   await caseRun("B03",async()=>{await openPractice(phone,phone.choicePoint.options[0]);ok("Phone purpose is an intention exercise",/intention/i.test(text(q("#pv"))));await finishPractice(phone,phone.choicePoint.options[0],run===0?"07_phone_guided_320":null);await log(phone,phone.choicePoint.options[0],"");return "Completed synthetic intention-setting steps; second Today entry, no required check-in."});
   await caseRun("B04",async()=>{await decline(phone,phone.choicePoint.options[1]);return "Morning reply branch has different feedback/reflection; same matching practice; no log when declined."});
   await caseRun("P01",async()=>{await repeat(exam.choicePoint.options[0].practiceId);await repeat(phone.choicePoint.options[0].practiceId);four();if(run===0)await shot("09_progress_320_today");if(run===0)await shot("10_progress_320_yesterday",".log-day:last-of-type");return "Four records grouped by Today/Yesterday; two each; actual log time and no overwrites."});
   current="P02";currentChecks=[];let previous=ids();await nav("/profile","#leave");
   ok("Main count is four",text(q(".facts")).includes("Practice log entries4")||text(q(".facts")).includes("Practice log entries 4"));fit("Main with four logs");
   await nav("/progress","#log-count");four();ok("Four same IDs after navigating",unchanged(previous));
   sessionStorage.setItem("t5-run-state",JSON.stringify({run,cases,assertions,layouts,checks,errors,previous,p02Checks:currentChecks}));
   location.reload();
 };
 const secondPhase=async()=>{
   current="P02";currentChecks=resume.p02Checks||[];await wait(()=>q("#log-count"));
   four();ok("Same four IDs after full reload",unchanged(resume.previous));
   record("P02","Pass","Main count 4; all four exact entry IDs retained after navigating and full browser reload.");
   if(run===1)await shot("11_progress_reload_360");
   await caseRun("P03",async()=>{
     const old=ids(),selected=q(".log-item [data-del]").dataset.del;
     await click(".log-item [data-del]","First Delete tap");ok("First tap prompts for confirmation",unchanged(old)&&text(q(".log-item [data-del]"))==="Confirm delete");
     await click(".log-item [data-del]","Confirm delete");await wait(()=>logCount()===3);
     ok("Only selected entry removed",ids().length===3&&!ids().includes(selected)&&old.filter(x=>x!==selected).every(x=>ids().includes(x)));fit("After individual confirmed delete");
     return "Confirmation required; only intended row removed and count updated to 3.";
   });
   await caseRun("P04",async()=>{
     const old=ids(),id=exam.choicePoint.options[0].practiceId;
     await nav("/practices",'#pv a[href="#/practice/'+id+'"]');await click('#pv a[href="#/practice/'+id+'"]',"Open practice");
     await click("#start-practice","Start");await click("#run-stop","Stop practice");
     ok("Stop view no completion log",text(q("#pv h1"))==="That's okay"&&!q("#log-box")&&unchanged(old));fit("Stopped practice");
     await click("#run-overview","See the practice again");await click("#start-practice","Restart");
     for(let i=0;i<byId(id).steps.length;i++)await click("#run-skip","Skip step "+(i+1));
     ok("Skip-all view has no log form",text(q("#pv h1"))==="You've reached the end"&&!q("#log-box")&&unchanged(old));fit("All practice steps skipped");
     await nav("/progress","#log-count");ok("Progress still three",logCount()===3&&unchanged(old));return "Stopping and skipping every step leave the three existing entries unchanged.";
   });
   await caseRun("S03",async()=>{
    const entries=practiceLog.all();ok("Only demo log fields",entries.every(e=>Object.keys(e).every(k=>["id","practiceId","name","day","at","checkIn"].includes(k))));
    ok("Privacy and non-score",text(q("#log-view")).includes("no account or server is used")&&text(q("#log-view")).includes("not a score")&&all(".log-item").every(r=>text(r.querySelector(".entry-label"))==="Simulated entry"));
    ok("Clearing controls present",!!q("#log-clear"));return "Progress is local-only, a record not a score; synthetic log schema has no real personal data.";
   });
   await caseRun("S01-PART",async()=>{
     ok("App demo label",text(q(".app-header")).includes("Demo")&&text(q(".app-footer")).includes("Demo only. No real account"));
     ok("Guest identity and both scenarios simulated",session.nickname==="Guest"&&exam.simulated&&phone.simulated);
     return "Participant scope passed via U01/A01/B01 and footer checks. Admin labels deferred to Subtask 3.";
   });
   await caseRun("S02",async()=>{
     for(const a of [exam,phone]){
       await open(a);await choose(a,a.choicePoint.options[0]);
       ok("Reflection self-discovery / non-therapy scope",scope(text(q("#reflect .demo-scope"))));
       await recommend(a,a.choicePoint.options[0]);
       ok("Recommendation scope",scope(text(q("#ending"))));
       if(run===1&&a===exam)await shot("12_safety_notice_fixed_360","#suggested-heading");
       await openPractice(a,a.choicePoint.options[0]);
       ok("Practice overview scope",scope(text(q("#pv .demo-scope"))));
       if(run===1&&a===exam)await shot("13_practice_scope_360","#pv h1");
       await click("#start-practice","Start practice for safety review");
       ok("Guided scope present",scope(text(q("#run .demo-scope"))));
       await click("#run-stop","Stop practice");
       ok("Stopped scope present and no log",scope(text(q("#run .demo-scope")))&&!q("#log-box"));
     }
     return "Explicit self-discovery, not therapy, treatment or medical advice, on both journeys' reflection, recommendation, details, guided and stopped screens; practices voluntary. Home/sign-in/footer and simulated log checks also passed.";
   });
   await nav("/progress","#log-count");
   await caseRun("Z01-PART",async()=>{
    const old=ids();await click("#log-clear","Delete all entries first tap");ok("Clear-all confirms",unchanged(old));await click("#log-clear","Confirm clear all");
    await wait(()=>q("#log-view .empty"));ok("Clear-all emptied log",ids().length===0);
    await nav("/profile","#leave");await click("#leave","Leave demo");await wait(()=>location.hash==="#/"&&text(q("#main h1")).includes("Turn what"));
    ok("Guest and choices removed on leaving",!session.nickname&&!sessionStorage.getItem("pgf-choices")&&ids().length===0);
    await click("#main a.btn","Enter demo again");await wait(()=>q("#guest"));await click("#guest","Guest again");await wait(()=>q("#leave"));
    await nav("/progress","#log-view .empty");ok("Empty on re-entry",ids().length===0);fit("Empty after re-entry");
    return "Participant cleanup passed: confirmed clear-all, exit clears nickname/choice/log, fresh Guest empty. Admin reset deferred.";
   });
   current="M01";currentChecks=[];
   const records=layouts.filter(x=>x.setting===setting);const fail=records.filter(x=>!x.pass);
   if(fail.length)record("M01","Fail",fail.map(x=>x.screen+" "+JSON.stringify(x)).join("; "));
   else {ok("All recorded screen layout checks passed",records.length>0&&fail.length===0);record("M01","Pass",records.length+" screen measurements: no horizontal overflow, off-screen controls, clipped text; text ≥14 CSS px and controls ≥44 CSS px (within rounding). Clicks checked for reachability.");}
   sessionStorage.removeItem("t5-run-state");
 };
 const emit=async (status,payload)=>{const b64=btoa(unescape(encodeURIComponent(JSON.stringify(payload))));const parts=b64.match(/.{1,2000}/g)||[];for(let i=0;i<parts.length;i++){document.title="DATA|"+i+"|"+parts[i];await sleep(35);}document.title=status+"|"+parts.length;};
 const done=()=>emit("DONE",{settings,cases,assertions,layouts,checks,errors,method:"Qt WebEngine over actual local HTTP app assets. Test-only HTML copy adds the script and hides scrollbars. Scripted UI actions, center hit-testing, real storage and full reload. Synthetic Guest only; not a physical-phone test."});
 try{
   current="viewport";currentChecks=[];await size(...settings[run]);
   if(resume){await secondPhase();if(run<settings.length-1){run++;await size(...settings[run]);await firstPhase();}else await done();}
   else await firstPhase();
 }catch(e){
   sessionStorage.removeItem("t5-run-state");
   await emit("FAIL",{settings,cases,assertions,layouts,checks,errors,message:String(e),case:current,lastAction,stack:e.stack});
 }
});
