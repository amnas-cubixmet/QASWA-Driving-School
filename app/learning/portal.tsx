import Image from "next/image";
import { categories, signs, signSource, rulesSource, officialPractice } from "./signs";
import { publicQuestions, topics, validateContent } from "./questions";
import { signSvg } from "./art";
import { SignLibrary, Practice } from "./client";
export const portalRoutes = ["signs-practice","signs-practice/road-signs","signs-practice/practice-test"] as const;
export type PortalRoute = typeof portalRoutes[number];
export const portalPath=(route:PortalRoute,m:number)=>"/"+(m?"ml/":"")+route;
export function portalCopy(route:PortalRoute,m:number){
 const copy:Record<PortalRoute,[[string,string],[string,string]]>={
  "signs-practice":[["Signs & Practice","റോഡ് ചിഹ്നങ്ങളും പരിശീലനവും"],["Learn Indian road signs and prepare for the learner’s licence with bilingual practice.","ഇന്ത്യയിലെ റോഡ് ചിഹ്നങ്ങൾ പഠിച്ച് ലേണേഴ്സ് ലൈസൻസ് പരീക്ഷയ്ക്കായി മലയാളത്തിലും ഇംഗ്ലീഷിലും പരിശീലിക്കാം."]],
  "signs-practice/road-signs":[["Road Signs & Signals","റോഡ് ചിഹ്നങ്ങളും സിഗ്നലുകളും"],["Study road signs, traffic lights, hand signals and road markings with searchable illustrations and flashcards.","റോഡ് ചിഹ്നങ്ങൾ, ട്രാഫിക് സിഗ്നലുകൾ, കൈസിഗ്നലുകൾ, റോഡ് അടയാളങ്ങൾ എന്നിവ ചിത്രങ്ങളിലൂടെയും ഓർമപരിശീലനത്തിലൂടെയും പഠിക്കാം."]],
  "signs-practice/practice-test":[["Learner’s Practice Test","ലേണേഴ്സ് പരീക്ഷാ പരിശീലനം"],["Practise by topic or take a timed mock examination with detailed bilingual answer review.","വിഷയങ്ങൾ തിരിച്ച് പരിശീലിക്കുകയോ സമയബന്ധിത മാതൃകാ പരീക്ഷ എഴുതുകയോ ചെയ്യാം; ഉത്തരങ്ങളുടെ വിശദീകരണവും ലഭിക്കും."]]
 };
 return {title:copy[route][0][m],description:copy[route][1][m]};
}
export default function LearningPortal({route,m}:{route:PortalRoute;m:number}){
 const t=(en:string,ml:string)=>m?ml:en;
 const stats=validateContent();
 const copy=portalCopy(route,m);
 const art=signs.map(s=>({...s,svg:signSvg(s)}));
 const home=m?"/ml":"/";
 const nav=[["signs-practice",t("Learning portal","പഠനകേന്ദ്രം")],["signs-practice/road-signs",t("Road signs","റോഡ് ചിഹ്നങ്ങൾ")],["signs-practice/practice-test",t("Practice test","പരിശീലന പരീക്ഷ")]] as [PortalRoute,string][];
 return <div className="learning-portal">
  <header className="lp-header"><div className="lp-width lp-header-inner"><a href={home} aria-label={t("QASWA home","QASWA ഹോം")}><Image src="/horizontal.svg" alt="QASWA Driving School" width={164} height={48} priority/></a><div className="lp-header-actions"><a href={home}>{t("Home","ഹോം")}</a><a className="lp-language" href={portalPath(route,1-m)} lang={m?"en":"ml"}>{m?"English":"മലയാളം"}</a></div></div></header>
  <div className="lp-width"><nav className="lp-nav" aria-label={t("Learning navigation","പഠന വിഭാഗങ്ങൾ")}>{nav.map(([r,label])=><a key={r} href={portalPath(r,m)} aria-current={route===r?"page":undefined}>{label}</a>)}</nav></div>
  <main className="lp-width lp-main"><div className="lp-intro"><span className="lp-kicker">{t("QASWA learning centre","QASWA പഠനകേന്ദ്രം")}</span><h1>{copy.title}</h1><p>{copy.description}</p></div>
   {route==="signs-practice"?<><div className="lp-services"><a className="lp-card lp-service" href={portalPath("signs-practice/road-signs",m)}><div className="lp-preview-art" aria-hidden="true" dangerouslySetInnerHTML={{__html:signSvg(signs.find(s=>s.id==="stop")||signs[0])}}/><small>{stats.signs} {t("illustrations","ചിത്രങ്ങൾ")}</small><h2>{t("Road Signs & Signals","റോഡ് ചിഹ്നങ്ങളും സിഗ്നലുകളും")}</h2><p>{t("Browse categories, search and learn with flashcards.","വിഭാഗങ്ങൾ പരിശോധിക്കുക, തിരയുക, ഓർമപരിശീലനം നടത്തുക.")}</p><span className="lp-primary">{t("Learn road signs","റോഡ് ചിഹ്നങ്ങൾ പഠിക്കുക")}</span></a><a className="lp-card lp-service" href={portalPath("signs-practice/practice-test",m)}><div className="lp-preview-test" aria-hidden="true"><div/><div/><div/></div><small>{stats.questions} {t("practice questions","പരിശീലന ചോദ്യങ്ങൾ")}</small><h2>{t("Learner’s Practice Test","ലേണേഴ്സ് പരീക്ഷാ പരിശീലനം")}</h2><p>{t("Topic practice, timed mock tests and answer review.","വിഷയപരിശീലനം, സമയബന്ധിത പരീക്ഷ, ഉത്തരങ്ങളുടെ അവലോകനം.")}</p><span className="lp-primary">{t("Start practising","പരിശീലനം തുടങ്ങുക")}</span></a></div></>:route==="signs-practice/road-signs"?<SignLibrary m={m} signs={art} categories={categories}/>:<Practice m={m} questions={publicQuestions} signs={art} topics={topics}/>}
   <aside className="lp-notice"><strong>{t("Unofficial learning material","അനൗദ്യോഗിക പഠനസാമഗ്രി")}</strong><p>{t("These original educational illustrations and practice questions are not an official government question bank or certified sign artwork. Follow actual road signs and police directions, and verify current examination requirements with Kerala MVD or Sarathi.","ഈ പഠനചിത്രങ്ങളും പരിശീലന ചോദ്യങ്ങളും ഔദ്യോഗിക സർക്കാർ ചോദ്യശേഖരമോ സാക്ഷ്യപ്പെടുത്തിയ റോഡ് ചിഹ്നങ്ങളുടെ രൂപരേഖയോ അല്ല. യഥാർത്ഥ റോഡ് ചിഹ്നങ്ങളും പോലീസിന്റെ നിർദ്ദേശങ്ങളും പാലിക്കുക. പരീക്ഷയുടെ നിലവിലെ നിബന്ധനകൾ കേരള മോട്ടോർ വാഹന വകുപ്പിലോ സാരഥിയിലോ പരിശോധിക്കുക.")}</p><div className="lp-actions"><a className="lp-reference" href="https://mvd.kerala.gov.in/">{t("Kerala MVD","കേരള മോട്ടോർ വാഹന വകുപ്പ്")}</a><a className="lp-reference" href={officialPractice}>{t("Sarathi","സാരഥി")}</a><a className="lp-reference" href={signSource}>{t("Road signs reference","റോഡ് ചിഹ്നങ്ങളുടെ അവലംബം")}</a><a className="lp-reference" href={rulesSource}>{t("Driving regulations","വാഹനമോടിക്കൽ ചട്ടങ്ങൾ")}</a><a className="lp-reference" href="https://www.newsonair.gov.in/wp-content/uploads/2025/09/mal1925-nsd.pdf#page=5">{t("Reported Kerala test format (13 Sep 2025)","കേരള പരീക്ഷാ രീതി (13 സെപ്റ്റംബർ 2025)")}</a></div></aside>
  </main><footer className="lp-footer"><div className="lp-width"><span>QASWA Driving School</span><a href={home}>{t("Back to home","ഹോമിലേക്ക്")}</a></div></footer>
 </div>;
}
