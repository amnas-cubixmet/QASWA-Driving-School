"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import type { Pair, Sign } from "./signs";
import type { PublicQuestion } from "./questions";

export type ArtSign = Sign & {svg:string};
type Labels = Record<string,Pair>;
type Grade = {id:string;answer:number|null;correct:number;ok:boolean;explanation:Pair;source:string};
type Result = {score:number;total:number;results:Grade[]};
type Session = {id:string;mode:"topic"|"random"|"mock"|"strict"|"revision";ids:string[];answers:Record<string,number>;index:number;deadline:number|null;questionDeadline?:number;result?:Result};
type Attempt = {id:string;date:string;score:number;total:number;mode:Session["mode"]};
type Progress = {topic:string;session:Session|null;history:Attempt[];missed:string[]};
const emptyProgress:Progress={topic:"all",session:null,history:[],missed:[]};
const signDefaults={category:"all",query:"",flash:false,index:0,revealed:false};
const fallbackStore=new Map<string,string>();
const eventName="qaswa-learning-storage";
function readStore(key:string,initial:string){
 if(typeof window==="undefined")return initial;
 try{return window.localStorage.getItem(key)??fallbackStore.get(key)??initial;}catch{return fallbackStore.get(key)??initial;}
}
function writeStore<T>(key:string,value:T){
 const raw=JSON.stringify(value);
 fallbackStore.set(key,raw);
 try{window.localStorage.setItem(key,raw);}catch{/* memory-only fallback */}
 window.dispatchEvent(new Event(eventName));
}
function useStore<T>(key:string,initial:T){
 const initialRaw=JSON.stringify(initial);
 const subscribe=useCallback((notify:()=>void)=>{
  window.addEventListener("storage",notify);window.addEventListener(eventName,notify);
  return()=>{window.removeEventListener("storage",notify);window.removeEventListener(eventName,notify);};
 },[]);
 const snapshot=useCallback(()=>readStore(key,initialRaw),[key,initialRaw]);
 const serverSnapshot=useCallback(()=>initialRaw,[initialRaw]);
 const raw=useSyncExternalStore(subscribe,snapshot,serverSnapshot);
 const value=useMemo(()=>{try{return {...initial,...JSON.parse(raw)} as T;}catch{return initial;}},[raw,initial]);
 return [value,(next:T)=>writeStore(key,next)] as const;
}
const tr=(m:number,en:string,ml:string)=>m?ml:en;
function randomSample<T>(all:T[],count:number){
 const list=[...all];
 for(let i=list.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]];}
 return list.slice(0,count);
}
function Illustration({sign,label}:{sign?:ArtSign;label:string}){
 if(!sign)return null;
 return <span className="lp-art" role="img" aria-label={label} dangerouslySetInnerHTML={{__html:sign.svg}}/>;
}
export function SignLibrary({m,signs,categories}:{m:number;signs:ArtSign[];categories:Labels}){
 const [settings,save]=useStore("qaswa.signs.v1",signDefaults);
 const t=(en:string,ml:string)=>tr(m,en,ml);
 const query=typeof settings.query==="string"?settings.query.toLowerCase().trim():"";
 const filtered=signs.filter(s=>(settings.category==="all"||s.category===settings.category)&&(!query||[...s.name,...s.action,...categories[s.category]].some(x=>x.toLowerCase().includes(query))));
 const i=Number.isInteger(settings.index)?Math.max(0,Math.min(settings.index,filtered.length-1)):0;
 const active=filtered[i];
 return <>
  <div className="lp-controls">
   <label>{t("Search signs","ചിഹ്നങ്ങൾ തിരയുക")}<input value={settings.query} maxLength={100} onChange={e=>save({...settings,query:e.target.value,index:0,revealed:false})} placeholder={t("Search in English or Malayalam","ഇംഗ്ലീഷിലോ മലയാളത്തിലോ തിരയുക")}/></label>
   <label>{t("Category","വിഭാഗം")}<select value={settings.category} onChange={e=>save({...settings,category:e.target.value,index:0,revealed:false})}><option value="all">{t("All categories","എല്ലാ വിഭാഗങ്ങളും")}</option>{Object.entries(categories).map(([k,v])=><option key={k} value={k}>{v[m]}</option>)}</select></label>
  </div>
  <div className="lp-toolbar"><strong aria-live="polite">{filtered.length} {t("illustrations","ചിത്രങ്ങൾ")}</strong><button type="button" className="lp-secondary" aria-pressed={settings.flash} onClick={()=>save({...settings,flash:!settings.flash,revealed:false})}>{settings.flash?t("Card library","ചിത്രങ്ങളുടെ ശേഖരം"):t("Flashcards","ഓർമപരിശീലനം")}</button></div>
  {!filtered.length?<div className="lp-card"><p>{t("No matching signs. Try another search.","ചിഹ്നങ്ങളൊന്നും കണ്ടെത്തിയില്ല. മറ്റൊരു വാക്ക് തിരയുക.")}</p><button className="lp-primary" onClick={()=>save(signDefaults)}>{t("Reset filters","തിരച്ചിൽ പുനഃക്രമീകരിക്കുക")}</button></div>:settings.flash&&active?
   <div className="lp-card lp-flash">
    <small>{i+1} / {filtered.length}</small><Illustration sign={active} label={t("Road sign to identify","തിരിച്ചറിയേണ്ട റോഡ് ചിഹ്നം")}/>
    {settings.revealed?<div aria-live="polite"><h2>{active.name[m]}</h2><p>{active.action[m]}</p><a className="lp-reference" href={active.source}>{t("Reference","അവലംബം")}</a></div>:<p>{t("Can you identify this sign and the correct action?","ഈ ചിഹ്നവും പാലിക്കേണ്ട നിർദ്ദേശവും തിരിച്ചറിയാമോ?")}</p>}
    <button className="lp-primary" onClick={()=>save({...settings,revealed:!settings.revealed})}>{settings.revealed?t("Hide answer","ഉത്തരം മറയ്ക്കുക"):t("Reveal answer","ഉത്തരം കാണുക")}</button>
    <div className="lp-toolbar"><button className="lp-secondary" disabled={i===0} onClick={()=>save({...settings,index:i-1,revealed:false})}>{t("Previous","മുമ്പത്തെത്")}</button><button className="lp-secondary" disabled={i===filtered.length-1} onClick={()=>save({...settings,index:i+1,revealed:false})}>{t("Next","അടുത്തത്")}</button></div>
   </div>:
   <div className="lp-sign-grid">{filtered.map(s=><article className="lp-card lp-sign" key={s.id}><Illustration sign={s} label={s.name[m]}/><small>{categories[s.category][m]}</small><h2>{s.name[m]}</h2><p><strong>{t("Driver action","പാലിക്കേണ്ട നിർദ്ദേശം")}</strong><br/>{s.action[m]}</p><a className="lp-reference" href={s.source}>{t("Reference","അവലംബം")}</a></article>)}</div>}
 </>;
}
export function Practice({m,questions,signs,topics}:{m:number;questions:PublicQuestion[];signs:ArtSign[];topics:Labels}){
 const t=(en:string,ml:string)=>tr(m,en,ml);
 const [progress,save]=useStore("qaswa.practice.v1",emptyProgress);
 const byId=useMemo(()=>new Map(questions.map(q=>[q.id,q])),[questions]);
 const art=useMemo(()=>new Map(signs.map(s=>[s.id,s])),[signs]);
 const session=progress.session;
 const valid=!!session&&Array.isArray(session.ids)&&session.ids.length>0&&session.ids.every(id=>byId.has(id))&&Number.isInteger(session.index)&&session.index>=0&&session.index<session.ids.length;
 const current=valid&&session?byId.get(session.ids[session.index]):undefined;
 const [now,setNow]=useState(0);
 const [submitting,setSubmitting]=useState(false);
 const [error,setError]=useState(false);
 const inFlight=useRef(false);
 const strict=session?.mode==="strict";
 const deadline=session?.deadline;
 const questionDeadline=strict?session?.questionDeadline:undefined;
 const activeDeadline=questionDeadline?Math.min(questionDeadline,deadline??questionDeadline):deadline;
 const remaining=activeDeadline?Math.max(0,Math.ceil((activeDeadline-(now||activeDeadline-(strict?30000:900000)))/1000)):null;
 const submit=useCallback(async()=>{
  if(!valid||!session||session.result||inFlight.current)return;
  inFlight.current=true;setSubmitting(true);setError(false);
  try{
   const response=await fetch("/api/practice",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({items:session.ids.map(id=>({id,answer:session.answers[id]??null}))})});
   if(!response.ok)throw Error("grade");
   const result:Result=await response.json();
   if(!Array.isArray(result.results)||result.total!==session.ids.length)throw Error("grade");
   const latest=JSON.parse(readStore("qaswa.practice.v1",JSON.stringify(emptyProgress))) as Progress;
   if(latest.session?.id!==session.id)return;
   const missed=new Set(latest.missed);
   for(const row of result.results){if(row.ok)missed.delete(row.id);else missed.add(row.id);}
   const history=[{id:session.id,date:new Date().toISOString(),score:result.score,total:result.total,mode:session.mode},...latest.history.filter(h=>h.id!==session.id)].slice(0,50);
   writeStore("qaswa.practice.v1",{...latest,session:{...session,result},history,missed:[...missed]});
  }catch{setError(true);}finally{inFlight.current=false;setSubmitting(false);}
 },[valid,session]);
 useEffect(()=>{
  if(!session?.deadline||session.result)return;
  const tick=()=>{const time=Date.now();setNow(time);};
  const timer=window.setInterval(tick,500);const first=window.setTimeout(tick,0);
  return()=>{window.clearInterval(timer);window.clearTimeout(first);};
 },[session?.deadline,session?.result]);
 useEffect(()=>{
  if(!valid||!session?.deadline||session.result||error||submitting||!now)return;
  if(now>=session.deadline || (strict&&questionDeadline&&now>=questionDeadline&&session.index===session.ids.length-1)){
   const timeout=window.setTimeout(()=>{void submit();},0);return()=>window.clearTimeout(timeout);
  }
  if(strict&&questionDeadline&&now>=questionDeadline){
   const timeout=window.setTimeout(()=>{
    const latest=JSON.parse(readStore("qaswa.practice.v1",JSON.stringify(emptyProgress))) as Progress;
    if(latest.session?.id!==session.id||latest.session.index!==session.index||latest.session.result)return;
    const skipped=Math.max(1,Math.floor((Date.now()-questionDeadline)/30000)+1);
    const next=Math.min(session.ids.length-1,session.index+skipped);
    writeStore("qaswa.practice.v1",{...latest,session:{...latest.session,index:next,questionDeadline:questionDeadline+(next-session.index)*30000}});
   },0);return()=>window.clearTimeout(timeout);
  }
 },[valid,session,strict,questionDeadline,now,error,submitting,submit]);
 function start(mode:Session["mode"]){
  const pool=mode==="revision"?questions.filter(q=>progress.missed.includes(q.id)):mode==="topic"&&progress.topic!=="all"?questions.filter(q=>q.topic===progress.topic):questions;
  if(!pool.length)return;
  const ids=randomSample(pool,mode==="mock"||mode==="strict"?30:mode==="random"?20:100).map(q=>q.id);
  const time=Date.now();setNow(time);setError(false);
  save({...progress,session:{id:crypto.randomUUID?.()??String(time),mode,ids,answers:{},index:0,deadline:mode==="mock"||mode==="strict"?time+900000:null,questionDeadline:mode==="strict"?time+30000:undefined}});
 }
 function move(index:number){
  if(session&&index>=0&&index<session.ids.length&&(!strict||index===session.index+1))save({...progress,session:{...session,index,questionDeadline:strict?Date.now()+30000:undefined}});
 }
 function reset(){setError(false);save({...progress,session:null});}
 const optionText=(q:PublicQuestion,index:number)=>q.optionSigns?art.get(q.optionSigns[index])?.name[m]??q.options[index][m]:q.options[index][m];
 const modeName=(mode:Session["mode"])=>({topic:t("Topic practice","വിഷയപരിശീലനം"),random:t("Random practice","ക്രമരഹിത പരിശീലനം"),mock:t("Timed mock","സമയബന്ധിത മാതൃകാ പരീക്ഷ"),strict:t("Per-question mock","ഓരോ ചോദ്യത്തിനും സമയമുള്ള മാതൃകാ പരീക്ഷ"),revision:t("Revision","ആവർത്തന പരിശീലനം")}[mode]);
 if(valid&&session?.result){
  const result=session.result;
  return <div className="lp-stack"><div className="lp-card lp-result"><small>{t("Practice result","പരിശീലന ഫലം")}</small><h2>{result.score} / {result.total}</h2><p>{Math.round(result.score/result.total*100)}% {t("correct","ശരി")}</p>{(session.mode==="mock"||session.mode==="strict")&&<p><strong>{result.score>=18?t("Practice target reached","പരിശീലന ലക്ഷ്യം നേടി"):t("Keep practising","പരിശീലനം തുടരുക")}</strong> {t("Target: 18 out of 30. Not an official result.","ലക്ഷ്യം: 30ൽ 18. ഇത് ഔദ്യോഗിക പരീക്ഷാഫലമല്ല.")}</p>}<div className="lp-actions"><button className="lp-primary" onClick={reset}>{t("New practice","പുതിയ പരിശീലനം")}</button><button className="lp-secondary" onClick={()=>start(session.mode)}>{t("Restart","വീണ്ടും തുടങ്ങുക")}</button><button className="lp-secondary" disabled={!progress.missed.length} onClick={()=>start("revision")}>{t("Revise incorrect answers","തെറ്റിയ ചോദ്യങ്ങൾ പരിശീലിക്കുക")}</button></div></div>
   <h2 className="lp-heading">{t("Answer review","ഉത്തരങ്ങളുടെ അവലോകനം")}</h2>
   {result.results.map((r,i)=>{const q=byId.get(r.id);if(!q)return null;return <article key={r.id} className="lp-card lp-review"><small className={r.ok?"lp-correct":"lp-wrong"}>{i+1}. {r.ok?t("Correct","ശരി"):r.answer===null?t("Unanswered","ഉത്തരമില്ല"):t("Incorrect","തെറ്റ്")}</small><h3>{q.prompt[m]}</h3>{q.signId&&<Illustration sign={art.get(q.signId)} label={t("Question illustration","ചോദ്യത്തിലെ ചിത്രം")}/>}<p>{t("Your answer","നിങ്ങളുടെ ഉത്തരം")}: {r.answer===null?t("Not answered","ഉത്തരം നൽകിയിട്ടില്ല"):optionText(q,r.answer)}</p><p><strong>{t("Correct answer","ശരിയായ ഉത്തരം")}: {optionText(q,r.correct)}</strong></p>{q.optionSigns&&<Illustration sign={art.get(q.optionSigns[r.correct])} label={t("Correct illustration","ശരിയായ ചിത്രം")}/>}<p>{r.explanation[m]}</p><a className="lp-reference" href={r.source}>{t("Reference","അവലംബം")}</a></article>;})}
  </div>;
 }
 if(valid&&session&&current){
  const answered=Object.keys(session.answers).length;
  const expired=remaining===0;
  const selected=session.answers[current.id];
  return <div className="lp-stack"><div className="lp-card lp-exam"><div className="lp-toolbar"><span>{modeName(session.mode)}</span>{remaining!==null&&<strong role="timer" aria-label={t("Time remaining","ബാക്കിയുള്ള സമയം")}>{Math.floor(remaining/60)}:{String(remaining%60).padStart(2,"0")}</strong>}</div><div className="lp-toolbar"><strong>{t("Question","ചോദ്യം")} {session.index+1} / {session.ids.length}</strong><small>{answered} {t("answered","ഉത്തരം നൽകി")}</small></div><progress max={session.ids.length} value={answered} aria-label={t("Answered questions","ഉത്തരം നൽകിയ ചോദ്യങ്ങൾ")}/><h2>{current.prompt[m]}</h2>{current.signId&&<Illustration sign={art.get(current.signId)} label={t("Identify this illustration","ഈ ചിത്രം തിരിച്ചറിയുക")}/>}<div className="lp-options" role="group" aria-label={t("Answer options","ഉത്തരങ്ങൾ")}>{current.options.map((label,index)=><button key={index} type="button" disabled={submitting||expired} aria-pressed={selected===index} className={selected===index?"lp-option selected":"lp-option"} onClick={()=>save({...progress,session:{...session,answers:{...session.answers,[current.id]:index}}})}>{current.optionSigns&&<Illustration sign={art.get(current.optionSigns[index])} label={t("Illustration","ചിത്രം")+" "+(index+1)}/>}<span>{current.optionSigns?t("Illustration","ചിത്രം")+" "+(index+1):label[m]}</span></button>)}</div>
   <div className="lp-actions"><button className="lp-secondary" disabled={strict||session.index===0||submitting||expired} onClick={()=>move(session.index-1)}>{t("Previous","മുമ്പത്തെത്")}</button><button className="lp-secondary" disabled={session.index===session.ids.length-1||submitting||expired} onClick={()=>move(session.index+1)}>{t("Next","അടുത്തത്")}</button><button className="lp-primary" disabled={submitting} onClick={()=>void submit()}>{submitting?t("Checking answers","ഉത്തരങ്ങൾ പരിശോധിക്കുന്നു"):t("Finish test","പരീക്ഷ പൂർത്തിയാക്കുക")}</button></div>
   {expired&&<p role="status">{strict&&session.index<session.ids.length-1&&now<(session.deadline??0)?t("Time is up. Moving to the next question.","സമയം കഴിഞ്ഞു. അടുത്ത ചോദ്യത്തിലേക്ക് പോകുന്നു."):t("Time is up. Your saved answers are being graded.","സമയം കഴിഞ്ഞു. നൽകിയ ഉത്തരങ്ങൾ പരിശോധിക്കുന്നു.")}</p>}{error&&<p role="alert" className="lp-wrong">{t("Could not check answers. Your progress is saved. Try Finish test again.","ഉത്തരങ്ങൾ പരിശോധിക്കാനായില്ല. നിങ്ങളുടെ പുരോഗതി സൂക്ഷിച്ചിട്ടുണ്ട്. വീണ്ടും പരീക്ഷ പൂർത്തിയാക്കുക.")}</p>}
   <details className="lp-questions"><summary>{t("Question navigation","ചോദ്യങ്ങളിലേക്ക് പോകുക")}</summary><div>{session.ids.map((id,index)=><button className="lp-number" type="button" key={id} disabled={strict||submitting||expired} aria-current={session.index===index?"step":undefined} aria-label={t("Question","ചോദ്യം")+" "+(index+1)+(session.answers[id]!==undefined?t(", answered",", ഉത്തരം നൽകി"):"")} data-answered={session.answers[id]!==undefined} onClick={()=>move(index)}>{index+1}</button>)}</div></details>
   <button className="lp-text-button" disabled={submitting} onClick={()=>{if(window.confirm(t("End this attempt without saving a result?","ഈ പരിശീലനം ഫലം സൂക്ഷിക്കാതെ അവസാനിപ്പിക്കണോ?")))reset();}}>{t("Cancel attempt","പരിശീലനം റദ്ദാക്കുക")}</button>
  </div></div>;
 }
 return <div className="lp-stack"><div className="lp-card"><h2>{t("Choose your practice","പരിശീലനം തിരഞ്ഞെടുക്കുക")}</h2><label>{t("Topic","വിഷയം")}<select value={progress.topic} onChange={e=>save({...progress,topic:e.target.value})}><option value="all">{t("All topics","എല്ലാ വിഷയങ്ങളും")}</option>{Object.entries(topics).map(([k,v])=><option key={k} value={k}>{v[m]} ({questions.filter(q=>q.topic===k).length})</option>)}</select></label><div className="lp-actions"><button className="lp-primary" onClick={()=>start("topic")}>{t("Start topic practice","വിഷയപരിശീലനം തുടങ്ങുക")}</button><button className="lp-secondary" onClick={()=>start("random")}>{t("Random test · 20","ക്രമരഹിത പരീക്ഷ · 20")}</button></div></div>
  <div className="lp-card"><h2>{t("Timed mock examination","സമയബന്ധിത മാതൃകാ പരീക്ഷ")}</h2><p>{t("30 questions, 15 minutes total, target 18 correct. This flexible practice timer allows moving between questions; it is not the official per-question timer.","30 ചോദ്യങ്ങൾ, ആകെ 15 മിനിറ്റ്, ലക്ഷ്യം 18 ശരിയുത്തരങ്ങൾ. ഈ പരിശീലനത്തിൽ ചോദ്യങ്ങൾക്കിടയിൽ മാറാം; ഇത് ഔദ്യോഗിക പരീക്ഷയിലെ ഓരോ ചോദ്യത്തിനുമുള്ള സമയക്രമമല്ല.")}</p><div className="lp-actions"><button className="lp-primary" onClick={()=>start("mock")}>{t("Start timed mock","മാതൃകാ പരീക്ഷ തുടങ്ങുക")}</button><button className="lp-secondary" onClick={()=>start("strict")}>{t("Start 30-second mock","30 സെക്കൻഡ് മാതൃകാ പരീക്ഷ തുടങ്ങുക")}</button></div><p>{t("Per-question mode: 30 seconds for each of 30 questions, automatic advance on timeout, no returning to earlier questions. The practice target is 18 correct answers. This is a simulation, not an official test.","ഓരോ ചോദ്യത്തിനുമുള്ള സമയക്രമം: 30 ചോദ്യങ്ങൾ, ഓരോന്നിനും 30 സെക്കൻഡ്. സമയം കഴിഞ്ഞാൽ അടുത്ത ചോദ്യത്തിലേക്ക് സ്വയം മാറും. മുമ്പത്തെ ചോദ്യങ്ങളിലേക്ക് മടങ്ങാനാവില്ല. പരിശീലന ലക്ഷ്യം 18 ശരിയുത്തരങ്ങൾ. ഇത് ഔദ്യോഗിക പരീക്ഷയല്ല, മാതൃക മാത്രമാണ്.")}</p></div>
  <div className="lp-card"><h2>{t("Incorrect question revision","തെറ്റിയ ചോദ്യങ്ങളുടെ പരിശീലനം")}</h2><p>{progress.missed.filter(id=>byId.has(id)).length} {t("questions to revise","ചോദ്യങ്ങൾ പരിശീലിക്കാനുണ്ട്")}</p><button className="lp-secondary" disabled={!progress.missed.some(id=>byId.has(id))} onClick={()=>start("revision")}>{t("Start revision","ആവർത്തന പരിശീലനം തുടങ്ങുക")}</button></div>
  <div className="lp-card"><h2>{t("Practice history","പരിശീലന ചരിത്രം")}</h2><p>{t("Saved on this browser only. No registration required.","ഈ ബ്രൗസറിൽ മാത്രമാണ് സൂക്ഷിക്കുന്നത്. രജിസ്ട്രേഷൻ ആവശ്യമില്ല.")}</p>{!progress.history.length?<p>{t("No completed attempts yet.","പൂർത്തിയാക്കിയ പരിശീലനങ്ങളില്ല.")}</p>:<><ul className="lp-history">{progress.history.map(h=><li key={h.id}><span>{modeName(h.mode)}<small>{new Date(h.date).toLocaleDateString(m?"ml-IN":"en-IN")}</small></span><strong>{h.score} / {h.total}</strong></li>)}</ul><button className="lp-text-button" onClick={()=>{if(window.confirm(t("Clear practice history and revision list?","പരിശീലന ചരിത്രവും തെറ്റിയ ചോദ്യങ്ങളുടെ പട്ടികയും മായ്ക്കണോ?")))save({...progress,history:[],missed:[]});}}>{t("Clear history","ചരിത്രം മായ്ക്കുക")}</button></>}</div>
 </div>;
}
