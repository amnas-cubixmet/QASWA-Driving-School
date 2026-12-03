import Image from "next/image";
import { notFound, redirect } from "next/navigation";
import {
  MapPin,
  Languages,
  BookOpen,
  CarFront,
  ClipboardCheck,
  MessageCircle,
  Phone,
} from "lucide-react";
import {
  b,
  base,
  path,
  titles,
  routes,
  enabled,
  wa,
  hello,
  callHref,
  courseMessage,
  live,
} from "../business";
import { descriptions as desc, faq, sources } from "../copy";
import { Mobile, Form } from "../interactive";
import LearningPortal, { portalRoutes, portalPath, portalCopy } from "../learning/portal";
const sectionIds = ["home", "about", "courses", "learner-license", "gallery", "contact", "driving-test", "road-signs", "privacy-policy", "car-driving", "two-wheeler"];
const anchor = (j: number) => "#" + sectionIds[j];
type Props = { params: Promise<{ slug?: string[] }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return [...routes.flatMap((_, i) =>
    enabled(i)
      ? [0, 1].map((m) => ({ slug: path(i, m).split("/").filter(Boolean) }))
      : [],
  ), ...portalRoutes.flatMap(route => [0,1].map(m=>({slug:portalPath(route,m).split("/").filter(Boolean)})))];
}
async function read(p: Props) {
  const parts = (await p.params).slug || [],
    m = Number(parts[0] === "ml"),
    route = parts.slice(m).join("/"),
    portal = portalRoutes.find(p=>p===route),
    i = routes.indexOf(route);
  if (!portal && !enabled(i)) notFound();
  return { i, m, portal };
}
export async function generateMetadata(p: Props) {
  const { m, portal } = await read(p),
    title = portal ? portalCopy(portal,m).title + " | " + b.name : m
      ? "മണ്ണാർക്കാട് ഡ്രൈവിംഗ് സ്കൂൾ | QASWA Driving School"
      : "QASWA Driving School in Mannarkkad, Palakkad | Driving Classes",
    description = portal ? portalCopy(portal,m).description : m
      ? "മണ്ണാർക്കാട് നടമാളിക റോഡിൽ പെയിന്റ് ഹൗസിന് മുകളിലുള്ള QASWA Driving School. ക്ലാസുകൾക്കും അഡ്മിഷനും ബന്ധപ്പെടാം. റോഡ് ചിഹ്നങ്ങളും ലേണേഴ്സ് പരിശീലന പരീക്ഷയും മലയാളത്തിൽ."
      : "Find QASWA Driving School above Paint House on Nadamalika Road, Mannarkkad, Palakkad. Ask about classes and admissions or practise road signs online.",
    url = portal ? portalPath(portal,m) : path(0, m);
  return {
    title,
    description,
    metadataBase: new URL(base),
    verification: { google: "44tuOvjuANKf0DeDJp5wiPA8YKDbKvFEhhlZTSG_O2w" },
    robots: { index: live, follow: live },
    alternates: {
      canonical: url,
      languages: { "en-IN": portal ? portalPath(portal,0) : path(0, 0), "ml-IN": portal ? portalPath(portal,1) : path(0, 1) },
    },
    icons: "/favicon.ico",
    openGraph: {
      title,
      description,
      url,
      locale: m ? "ml_IN" : "en_IN",
      images: ["/share.png"],
    },
    twitter: { card: "summary_large_image" as const },
  };
}
export default async function Page(p: Props) {
  const { i, m, portal } = await read(p);
  if (portal) return <LearningPortal route={portal} m={m}/>;
  if (i === 7) redirect(portalPath("signs-practice/road-signs",m));
  if (i !== 0) redirect(path(0, m) + anchor(i));
  const t = (en: string, ml: string) => (m ? ml : en),
    u = (j:number) => j === 7 ? portalPath("signs-practice",m) : anchor(j),
    name = (j: number) => titles[j][m];
  const action = (j: number, s = name(j), cls = "btn") => (
    <a className={cls} href={j === 5 && b.whatsapp ? wa(hello[m]) : u(j)}>
      {s}
    </a>
  );
  const ask = t("Enquire now", "ചോദിച്ചറിയാം"),
    nav = (
      <nav>
        {titles.slice(0, 6).map((_, j) => (
          <a key={j} href={u(j)}>
            {name(j)}
          </a>
        ))}
        <a href={portalPath("signs-practice",m)}>{t("Signs & Practice","ചിഹ്നങ്ങളും പരിശീലനവും")}</a>
      </nav>
    );
  const alt = m
    ? [
        "കാറിൽ പരിശീലകനോടൊപ്പം പഠിക്കുന്ന യുവതി",
        "നാട്ടുവഴിയിലെ കാർ",
        "സ്കൂട്ടർ പരിശീലനം",
        "കാറിലെ നിയന്ത്രണങ്ങൾ",
        "റോഡ് സുരക്ഷ പഠനം",
      ]
    : [
        "Learner at the wheel beside an instructor",
        "Car on a Kerala lane",
        "Scooter practice",
        "Right-hand dashboard controls",
        "Reviewing road safety",
      ];
  const photo = (j: number) => (
    <Image
      src={"/" + j + ".webp"}
      width={j ? 870 : 1672}
      height={j ? 426 : 941}
      alt={alt[j]}
      sizes="(max-width:760px) 100vw, 580px"
    />
  );
  const cards = [9, 10].filter(enabled);
  const quick = (
    <div className="quick wrap">
      {[3, 7, 6].map((j, k) => {
        const Icon = [BookOpen, ClipboardCheck, CarFront][k];
        return (
          <a key={j} href={j===7?portalPath("signs-practice/practice-test",m):u(j)}>
            <Icon className="tile" strokeWidth={1.6} />
            <div>
              <strong>
                {
                  [
                    t("Learner’s licence", "ലേണേഴ്സ് ലൈസൻസ്"),
                    t("Practice test", "പരിശീലന പരീക്ഷ"),
                    name(6),
                  ][k]
                }
              </strong>
              <small>
                {
                  [
                    t("Steps & documents", "നടപടികളും രേഖകളും"),
                    t("Check your knowledge", "അറിവ് പരിശോധിക്കാം"),
                    t("Prepare for test day", "പരീക്ഷയ്ക്ക് തയ്യാറാകാം"),
                  ][k]
                }
              </small>
            </div>
          </a>
        );
      })}
    </div>
  );
  const school = {
    "@type": "LocalBusiness",
    "@id": base + "/#school",
    name: b.name,
    address: { "@type":"PostalAddress", streetAddress:b.street, addressLocality:b.locality, addressRegion:"Kerala", postalCode:"678582", addressCountry:"IN" },
    contactPoint: {"@type":"ContactPoint", telephone:b.secondary, contactType:"customer enquiries"},
    sameAs: [b.instagram],
    openingHours: "Mo-Su 09:00-18:00",
    geo: {"@type":"GeoCoordinates", latitude:Number(b.coordinates.split(",")[0]), longitude:Number(b.coordinates.split(",")[1])},
    hasMap: "https://www.google.com/maps/search/?api=1&query="+b.coordinates,
    image: ["signboard","classroom","reception","demonstration"].map(id => base + "/" + id + ".webp"),
    telephone: b.phone,
    url: base,
    logo: base + "/horizontal.svg",
  };
  const graph = [
    school,
    ...cards.map((j) => ({
      "@type": "Course",
      name: name(j),
      description: desc[j][m],
      provider: { "@id": school["@id"] },
    })),
  ];
  const chat = b.whatsapp && (
    <a className="btn chat" href={wa(hello[m])}>
      <MessageCircle />
      {t("WhatsApp", "വാട്സ്ആപ്പ്")}
    </a>
  );
  const call = b.phone && (
    <a className="btn" href={callHref}>
      <Phone size={18} />
      {t("Call Now", "വിളിക്കൂ")}
    </a>
  );
  return (
    <>
      {live && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": graph,
            }).replace(/</g, "\\u003c"),
          }}
        />
      )}
      <header>
        <div className="wrap flex items-center justify-between">
          <a href={u(0)}>
            <Image
              className="logo"
              src="/horizontal.svg"
              alt={b.name}
              width={178}
              height={52}
            />
          </a>
          {nav}
          <a className="language" lang={m ? "en" : "ml"} href={path(0, 1 - m)}>
            <Languages size={17} />
            {m ? "English" : "മലയാളം"}
          </a>
          <div className="header-contact">{call}{chat || action(5, ask)}</div>
          <Mobile m={m}>{nav}</Mobile>
        </div>
      </header>
      <main>
        <div className="hero" id="home">
              <div className="visual">
                <Image
                  src="/0.webp"
                  alt={alt[0]}
                  fill
                  preload
                  sizes="(max-width:760px) 100vw, 69vw"
                />
              </div>
              <div className="wrap">
                <div className="intro">
                  <div className="tag">
                    {b.locality ? (
                      <>
                        <MapPin size={16} />
                        {t(b.locality,"മണ്ണാർക്കാട്, പാലക്കാട്")}
                      </>
                    ) : (
                      t("QASWA DRIVING SCHOOL", "QASWA ഡ്രൈവിംഗ് സ്കൂൾ")
                    )}
                  </div>
                  <h1>
                    {m ? (
                      <>
                        ആത്മവിശ്വാസത്തോടെ പഠിക്കാം
                        <br />
                        <em>സുരക്ഷിതമായി ഡ്രൈവ് ചെയ്യാം</em>
                      </>
                    ) : (
                      <>
                        Learn with
                        <br />
                        confidence
                        <br />
                        <em>Drive safely</em>
                      </>
                    )}
                  </h1>
                  <p>{desc[0][m]}</p>
                  <div className="actions">
                    {action(
                      5,
                      t("Ask about classes", "ക്ലാസ് വിവരങ്ങൾ"),
                    )}
                    {action(
                      2,
                      t("Explore courses", "ക്ലാസുകൾ കാണാം"),
                      "btn secondary",
                    )}
                  </div>
                </div>
              </div>
            </div>
        {quick}
        <div className="wrap">
            <section className="split" id="about">
              <div>{photo(4)}</div>
              <div>
                <div className="tag">{t("Getting started", "ആദ്യപടി")}</div>
                <h2>{t("Plan your first lesson", "ആദ്യ ക്ലാസിന് തയ്യാറാകാം")}</h2>
                <p>{desc[1][m]}</p>
                <ol>
                  {(m
                    ? [
                        "ക്ലാസും രജിസ്ട്രേഷനും ചോദിച്ചറിയുക",
                        "ലേണേഴ്സ് ലൈസൻസിനായി തയ്യാറെടുക്കുക",
                        "മേൽനോട്ടത്തിൽ പരിശീലിച്ച് ടെസ്റ്റിന് തയ്യാറാകുക",
                      ]
                    : [
                        "Check classes and registration with the school",
                        "Prepare for your learner’s licence",
                        "Practise under supervision before your test",
                      ]
                  ).map((s, k) => (
                    <li key={s}>
                      <b>0{k + 1}</b>
                      {s}
                    </li>
                  ))}
                </ol>
                {action(5, ask)}
              </div>
            </section>
            <section id="courses">
              <h2>{name(2)}</h2>
              <p>{desc[2][m]}</p>
              <p>{faq[0][1][m]}</p>
              {cards.length > 0 && <div className="split">
                {cards.map((j) => (
                  <article className="panel" key={j} id={sectionIds[j]}>
                    {photo(j - 8)}
                    <h3>
                      {name(j)}
                    </h3>
                    <p>{desc[j][m]}</p>
                    <a className="btn" href={b.whatsapp ? wa(courseMessage(j, m)) : "#contact"}>{t("Course Enquiry", "ക്ലാസ് വിവരങ്ങൾ")}</a>
                  </article>
                ))}
              </div>}
              {action(5, t("Book Driving Classes", "ഡ്രൈവിംഗ് ക്ലാസിന് ചേരാം"))}
            </section>
            <section className="panel">
              <h2>{t("Study in your language", "നിങ്ങളുടെ ഭാഷയിൽ പഠിക്കാം")}</h2>
              <p>{desc[7][m]}</p>
              <div className="actions">
                {action(7)}
                {action(3, name(3), "link")}
              </div>
            </section>
            <section className="narrow" id="learner-license">
              <h2>{name(3)}</h2>
              {[3, 4, 5].map((j) => (
                <article key={j}>
                  <h3>{faq[j][0][m]}</h3>
                  <p>{faq[j][1][m]}</p>
                </article>
              ))}
              <h3 id="driving-test">
                {name(6)}
              </h3>
              <p>{faq[6][1][m]}</p>
              <h3>
                {t(
                  "From learner to driver",
                  "ലേണേഴ്സിൽ നിന്ന് ഡ്രൈവിംഗ് ലൈസൻസിലേക്ക്",
                )}
              </h3>
              <p>
                {t(
                  "The learner’s licence lasts six months. For a car, practise with a licensed instructor able to control the vehicle. Display red L signs on white at the front and rear.",
                  "ലേണേഴ്സ് ലൈസൻസിന് ആറു മാസമാണ് കാലാവധി. കാറിൽ വാഹനം നിയന്ത്രിക്കാൻ കഴിയുന്ന, ലൈസൻസുള്ള പരിശീലകനൊപ്പം പരിശീലിക്കുക. മുന്നിലും പിന്നിലും വെളുത്ത പശ്ചാത്തലത്തിൽ ചുവന്ന L പ്രദർശിപ്പിക്കുക.",
                )}
              </p>
              <p>
                {t(
                  "After holding it for at least 30 days, apply on Sarathi for a driving licence. Book the test as directed. Attend while your learner’s licence is valid with the specified documents and a vehicle of the right class. The licensing authority decides the result.",
                  "ലേണേഴ്സ് എടുത്ത് കുറഞ്ഞത് 30 ദിവസം കഴിഞ്ഞ് സാരഥിയിൽ ഡ്രൈവിംഗ് ലൈസൻസിന് അപേക്ഷിക്കാം. നിർദ്ദേശപ്രകാരം ടെസ്റ്റ് ബുക്ക് ചെയ്യുക. ലേണേഴ്സിന്റെ കാലാവധിക്കുള്ളിൽ ആവശ്യപ്പെട്ട രേഖകളും ശരിയായ വിഭാഗത്തിലെ വാഹനവുമായി എത്തുക. ഫലം തീരുമാനിക്കുന്നത് ലൈസൻസിംഗ് അതോറിറ്റിയാണ്.",
                )}
              </p>
            </section>
            <section className="narrow" id="road-signs">
              <h2>{name(7)}</h2>
              <p>{t("Explore our dedicated bilingual road-sign library and learner’s practice tests.","റോഡ് ചിഹ്നങ്ങളുടെ ശേഖരവും ലേണേഴ്സ് പരീക്ഷാ പരിശീലനവും മലയാളത്തിലും ഇംഗ്ലീഷിലും ഉപയോഗിക്കാം.")}</p>
              <div className="actions"><a className="btn" href={portalPath("signs-practice/road-signs",m)}>{t("Learn road signs","റോഡ് ചിഹ്നങ്ങൾ പഠിക്കുക")}</a><a className="btn secondary" href={portalPath("signs-practice/practice-test",m)}>{t("Practice test","പരിശീലന പരീക്ഷ")}</a></div>
            </section>
              <section className="narrow">
                <h3>{t("Official references", "ഔദ്യോഗിക വിവരങ്ങൾ")}</h3>
                <div className="actions">
                  {sources.map(([s, url]) => (
                    <a key={s} className="reference-link" href={url}>
                      {s}
                    </a>
                  ))}
                </div>
              </section>
            <section id="gallery">
              <h2>{t("Our driving school in Mannarkkad","മണ്ണാർക്കാട്ടിലെ ഞങ്ങളുടെ ഡ്രൈവിംഗ് സ്കൂൾ")}</h2>
              <div className="split">
                {[
                  ["signboard", t("QASWA above Paint House on Nadamalika Road","നടമാളിക റോഡിൽ പെയിന്റ് ഹൗസിന് മുകളിൽ QASWA")],
                  ["reception", t("First-floor reception","ഒന്നാം നിലയിലെ റിസപ്ഷൻ")],
                  ["classroom", t("Classroom with road sign charts","റോഡ് ചിഹ്നങ്ങളുടെ ചാർട്ടുകളുള്ള ക്ലാസ് മുറി")],
                  ["demonstration", t("Vehicle controls in the demonstration room","പരിശീലന മുറിയിലെ വാഹന നിയന്ത്രണ സംവിധാനങ്ങൾ")],
                ].map(([id,label]) => <figure key={id}>
                  <Image src={"/"+id+".webp"} width={960} height={720} sizes="(max-width: 760px) 92vw, 46vw" style={{width:"100%",height:"auto"}} alt={label}/>
                  <figcaption>{label}</figcaption>
                </figure>)}
              </div>
            </section>
            <section className="narrow" id="faq">
              <h2>{t("Common questions", "പതിവ് ചോദ്യങ്ങൾ")}</h2>
              {[
                [["Where is QASWA in Mannarkkad?", "മണ്ണാർക്കാട് QASWA എവിടെയാണ്?"],[b.address,b.addressMl]],
                [["How can I check class times and admission documents?", "ക്ലാസ് സമയവും അഡ്മിഷന് വേണ്ട രേഖകളും എങ്ങനെ അറിയാം?"],["Call 97447 18293 or 81579 69270. For WhatsApp enquiries use 97447 18293. Confirm the current requirements before visiting.","97447 18293 അല്ലെങ്കിൽ 81579 69270 എന്ന നമ്പറിൽ വിളിക്കാം. വാട്സ്ആപ്പിൽ 97447 18293 എന്ന നമ്പറിൽ ചോദിക്കാം. വരുന്നതിന് മുമ്പ് വിവരങ്ങൾ ഉറപ്പാക്കുക."]],
                ...faq
              ].map(([q, a]) => (
                <details key={q[0]}>
                  <summary>{q[m]}</summary>
                  <p>{a[m]}</p>
                </details>
              ))}
              {action(3, name(3), "link")}
            </section>
            <section className="split contact" id="contact">
              <div>
                <h2>{t("Admission enquiries", "അഡ്മിഷൻ വിവരങ്ങൾ")}</h2>
                <p>
                  {b.whatsapp
                    ? desc[5][m]
                    : t(
                        "Prepare and copy your enquiry. Direct messaging is currently unavailable.",
                        "സന്ദേശം തയ്യാറാക്കി പകർത്താം. ഇവിടെ നിന്ന് നേരിട്ട് അയയ്ക്കാൻ ഇപ്പോൾ കഴിയില്ല.",
                      )}
                </p>
                <address>{t(b.address,b.addressMl)}</address>
                <p>{t("Office hours every day, including Sunday, 9 AM–6 PM (IST). Call for lesson times.","ഓഫീസ് ഞായറാഴ്ച ഉൾപ്പെടെ എല്ലാ ദിവസവും രാവിലെ 9 മണി മുതൽ വൈകുന്നേരം 6 മണി വരെ തുറന്നിരിക്കും. ക്ലാസ് സമയം അറിയാൻ വിളിക്കാം.")}</p>
                <div className="actions">
                  <a className="reference-link" href={b.instagram}>Instagram</a>
                  {!b.coordinates && <a className="reference-link" href="https://www.google.com/maps/dir/?api=1&destination=Paint%20House%2C%20Nadamalika%20Road%2C%20Mannarkkad%2C%20Kerala%20678582">{t("Get directions to Paint House (landmark)","പെയിന്റ് ഹൗസിലേക്കുള്ള വഴി")}</a>}
                </div>
                <p>
                  {b.phone && <a className="reference-link" href={callHref}>+91 97447 18293</a>}<br/><a className="reference-link" href={"tel:"+b.secondary}>+91 81579 69270</a> {b.hours}
                </p>
                <div className="actions">
                  {call}
                  {chat}
                  {b.profile && (
                    <a className="link" href={b.profile}>
                      {t("Reviews on Google", "ഗൂഗിൾ അവലോകനങ്ങൾ")}
                    </a>
                  )}
                </div>
                {b.coordinates && (
                  <>
                    <a
                      className="link"
                      href={
                        "https://www.google.com/maps/dir/?api=1&destination=" +
                        b.coordinates
                      }
                    >
                      {t("Get directions", "വഴി കാണുക")}
                    </a>
                    <iframe
                      style={{width:"100%",maxWidth:"100%",border:0}}
                      title={b.name}
                      loading="lazy"
                      src={
                        "https://maps.google.com/maps?q=" +
                        b.coordinates +
                        "&output=embed"
                      }
                    />
                  </>
                )}
              </div>
              <Form m={m} />
            </section>
            <section className="narrow" id="privacy-policy">
              <h2>{name(8)}</h2>
              <p>
                {t(
                  "The form builds a draft in your browser. The site does not save enquiries or quiz answers. Opening WhatsApp passes the draft in a link that may remain in browser history. Sending it shares the details with the school for a reply. Contact the school about deletion. External services including Google Maps may receive your IP address and use cookies. Hosting providers may log requests.",
                  "സന്ദേശം നിങ്ങളുടെ ബ്രൗസറിലാണ് തയ്യാറാകുന്നത്. ഈ സൈറ്റ് സന്ദേശമോ പരീക്ഷയിലെ ഉത്തരങ്ങളോ സൂക്ഷിക്കില്ല. WhatsApp തുറക്കുമ്പോൾ സന്ദേശം ലിങ്കിലൂടെ കൈമാറും. ലിങ്ക് ബ്രൗസർ ചരിത്രത്തിൽ ശേഷിക്കാം. അയച്ചാൽ മറുപടി നൽകാൻ സ്കൂളിന് വിവരങ്ങൾ ലഭിക്കും. അവ നീക്കാൻ സ്കൂളുമായി ബന്ധപ്പെടുക. Google Maps പോലുള്ള സേവനങ്ങൾക്ക് IP വിലാസം ലഭിക്കാം, കുക്കികൾ ഉപയോഗിക്കാം. ഹോസ്റ്റിംഗ് സേവനം സന്ദർശന വിവരങ്ങൾ രേഖപ്പെടുത്തിയേക്കാം.",
                )}
              </p>
            </section>
        </div>
      </main>
      <footer>
        <div className="wrap">
          <Image src="/reverse.svg" width={180} height={52} alt={b.name} />
          <div className="actions">
            {titles.map(
              (_, j) =>
                enabled(j) && (
                  <a key={j} href={u(j)}>
                    {name(j)}
                  </a>
                ),
            )}
          </div>
          {b.phone && <div className="actions footer-contact">{call}{chat}<a href={callHref}>+91 97447 18293</a><a href={"tel:"+b.secondary}>+91 81579 69270</a><a href={b.instagram}>Instagram</a></div>}
          <small>{desc[4][m]}</small>
        </div>
      </footer>
      {b.phone && b.whatsapp && <div className="dock" aria-label={t("Contact options", "ബന്ധപ്പെടാനുള്ള മാർഗങ്ങൾ")}>
        {call}
        {chat}
      </div>}
    </>
  );
}
