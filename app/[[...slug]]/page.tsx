import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Languages,
  BookOpen,
  CarFront,
  ClipboardCheck,
  MessageCircle,
  ChevronRight,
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
  live,
} from "../business";
import { descriptions as desc, faq, sources } from "../copy";
import { Mobile, Form, Quiz } from "../interactive";
type Props = { params: Promise<{ slug?: string[] }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return routes.flatMap((_, i) =>
    enabled(i)
      ? [0, 1].map((m) => ({ slug: path(i, m).split("/").filter(Boolean) }))
      : [],
  );
}
async function read(p: Props) {
  const parts = (await p.params).slug || [],
    m = Number(parts[0] === "ml"),
    i = routes.indexOf(parts.slice(m).join("/"));
  if (!enabled(i)) notFound();
  return { i, m };
}
export async function generateMetadata(p: Props) {
  const { i, m } = await read(p),
    title = [
      i ? titles[i][m] : m ? "ഡ്രൈവിംഗ് പരിശീലനം" : "Driver training",
      b.name,
      b.locality || "Kerala",
    ].join(" | "),
    description = desc[i][m],
    url = path(i, m);
  return {
    title,
    description,
    metadataBase: new URL(base),
    robots: { index: live, follow: live },
    alternates: {
      canonical: url,
      languages: { "en-IN": path(i, 0), "ml-IN": path(i, 1) },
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
  const { i, m } = await read(p),
    t = (en: string, ml: string) => (m ? ml : en),
    u = (j: number) => path(j, m),
    name = (j: number) => titles[j][m];
  const action = (j: number, s = name(j), cls = "btn") => (
    <a className={cls} href={u(j)}>
      {s}
      <ArrowRight size={19} />
    </a>
  );
  const ask = t("Enquire now", "ചോദിച്ചറിയാം"),
    nav = (
      <nav>
        {titles.slice(0, 6).map((_, j) => (
          <a key={j} href={u(j)} aria-current={j === i ? "page" : undefined}>
            {name(j)}
          </a>
        ))}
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
          <a key={j} href={u(j)}>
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
                    t("Steps, documents & fees", "നടപടികളും ഫീസും"),
                    t("Check your knowledge", "അറിവ് പരിശോധിക്കാം"),
                    t("Prepare for test day", "പരീക്ഷയ്ക്ക് തയ്യാറാകാം"),
                  ][k]
                }
              </small>
            </div>
            <ArrowUpRight size={19} />
          </a>
        );
      })}
    </div>
  );
  const school = {
    "@type": "LocalBusiness",
    "@id": base + "/#school",
    name: b.name,
    address: b.address,
    telephone: b.phone,
    url: base,
    logo: base + "/horizontal.svg",
  };
  const graph = [
    school,
    ...(i >= 9
      ? [
          {
            "@type": "Course",
            name: name(i),
            description: desc[i][m],
            provider: { "@id": school["@id"] },
          },
        ]
      : []),
  ];
  const chat = b.whatsapp && (
    <a className="btn chat" href={wa(hello[m])}>
      <MessageCircle />
      WhatsApp
    </a>
  );
  const call = b.phone && (
    <a className="btn" href={"tel:" + b.phone}>
      <Phone size={18} />
      {t("Call", "വിളിക്കാം")}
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
          <a className="language" lang={m ? "en" : "ml"} href={path(i, 1 - m)}>
            <Languages size={17} />
            {m ? "English" : "മലയാളം"}
          </a>
          {action(5, ask)}
          <Mobile m={m}>{nav}</Mobile>
        </div>
      </header>
      <main>
        {i === 0 ? (
          <>
            <div className="hero">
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
                        {b.locality}
                      </>
                    ) : (
                      t("QASWA DRIVING SCHOOL", "ഖസ്‌വ ഡ്രൈവിംഗ് സ്കൂൾ")
                    )}
                  </div>
                  <h1>
                    {m ? (
                      <>
                        ആത്മവിശ്വാസത്തോടെ പഠിക്കാം.
                        <br />
                        <em>സുരക്ഷിതമായി ഡ്രൈവ് ചെയ്യാം.</em>
                      </>
                    ) : (
                      <>
                        Learn with
                        <br />
                        confidence.
                        <br />
                        <em>Drive safely.</em>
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
          </>
        ) : (
          <div className="banner">
            <div className="wrap">
              <div className="crumb">
                <a href={u(0)}>{name(0)}</a>
                <ChevronRight size={15} />
                {i >= 9 && (
                  <>
                    <a href={u(2)}>{name(2)}</a>
                    <ChevronRight size={15} />
                  </>
                )}
                {name(i)}
              </div>
              <h1>{name(i)}</h1>
              <p>{desc[i][m]}</p>
            </div>
          </div>
        )}
        <div className="wrap">
          {[0, 1, 2, 9, 10].includes(i) && (
            <section className="split">
              <div>{photo(i === 10 ? 2 : i === 1 ? 4 : 1)}</div>
              <div>
                <div className="tag">{t("Getting started", "ആദ്യപടി")}</div>
                <h2>{t("Plan your first lesson", "ആദ്യ ക്ലാസിന് തയ്യാറാകാം")}</h2>
                <p>{i === 2 ? faq[0][1][m] : desc[2][m]}</p>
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
          )}
          {[0, 2].includes(i) && cards.length > 0 && (
            <section>
              <h2>{name(2)}</h2>
              <div className="split">
                {cards.map((j) => (
                  <article className="panel" key={j}>
                    {photo(j - 8)}
                    <h3>
                      <a href={u(j)}>{name(j)} ↗</a>
                    </h3>
                    <p>{desc[j][m]}</p>
                    {action(5, ask)}
                  </article>
                ))}
              </div>
            </section>
          )}
          {[0, 1].includes(i) && (
            <section className="panel">
              <h2>{t("Study in your language", "നിങ്ങളുടെ ഭാഷയിൽ പഠിക്കാം")}</h2>
              <p>{i === 0 ? desc[1][m] : desc[7][m]}</p>
              <div className="actions">
                {action(7)}
                {action(i === 0 ? 1 : 3, name(i === 0 ? 1 : 3), "link")}
              </div>
            </section>
          )}
          {[0, 4].includes(i) && (
            <section>
              {!i && (
                <>
                  <h2>{t("Learning in pictures", "പഠനം ചിത്രങ്ങളിലൂടെ")}</h2>
                  <p>{desc[4][m]}</p>
                </>
              )}
              <div className="split">
                {(i ? [0, 1, 2, 3, 4] : [3, 4]).map((j) => (
                  <figure key={j}>
                    {photo(j)}
                    <figcaption>{alt[j]}</figcaption>
                  </figure>
                ))}
              </div>
              {!i && action(4, name(4), "link")}
            </section>
          )}
          {[0, 2].includes(i) && (
            <section className="narrow">
              <h2>{t("Common questions", "പതിവ് ചോദ്യങ്ങൾ")}</h2>
              {faq.map(([q, a]) => (
                <details key={q[0]}>
                  <summary>{q[m]}</summary>
                  <p>{a[m]}</p>
                </details>
              ))}
              {action(3, name(3), "link")}
            </section>
          )}
          {[3, 6].includes(i) && (
            <section className="narrow">
              {(i === 3 ? [3, 4, 5] : [6]).map((j) => (
                <article key={j}>
                  <h3>{faq[j][0][m]}</h3>
                  <p>{faq[j][1][m]}</p>
                </article>
              ))}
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
                  "After holding it for at least 30 days, apply on Sarathi for a driving licence. Pay and book the test as directed. Attend while your learner’s licence is valid with the specified documents and a vehicle of the right class. The licensing authority decides the result.",
                  "ലേണേഴ്സ് എടുത്ത് കുറഞ്ഞത് 30 ദിവസം കഴിഞ്ഞ് സാരഥിയിൽ ഡ്രൈവിംഗ് ലൈസൻസിന് അപേക്ഷിക്കാം. നിർദ്ദേശപ്രകാരം ഫീസ് അടച്ച് ടെസ്റ്റ് ബുക്ക് ചെയ്യുക. ലേണേഴ്സിന്റെ കാലാവധിക്കുള്ളിൽ ആവശ്യപ്പെട്ട രേഖകളും ശരിയായ വിഭാഗത്തിലെ വാഹനവുമായി എത്തുക. ഫലം തീരുമാനിക്കുന്നത് ലൈസൻസിംഗ് അതോറിറ്റിയാണ്.",
                )}
              </p>
              <h3>{t("Government base fees", "അടിസ്ഥാന സർക്കാർ ഫീസ്")}</h3>
              {(m
                ? [
                    "ലേണേഴ്സ് അനുവദിക്കാൻ, ഓരോ വിഭാഗത്തിനും",
                    "ലേണേഴ്സ് പരീക്ഷ / പുനഃപരീക്ഷ",
                    "ഡ്രൈവിംഗ് ടെസ്റ്റ് / പുനഃപരീക്ഷ, ഓരോ വിഭാഗത്തിനും",
                    "ഡ്രൈവിംഗ് ലൈസൻസ് അനുവദിക്കാൻ",
                  ]
                : [
                    "Learner’s licence issue, per class",
                    "Learner test or retest",
                    "Driving test or retest, per class",
                    "Driving licence issue",
                  ]
              ).map((s, k) => (
                <div className="fee" key={s}>
                  {s}
                  <strong>₹{[150, 50, 300, 200][k]}</strong>
                </div>
              ))}
              <p>
                {t(
                  "Central schedule only. Kerala service charges may apply. Check the final amount on Sarathi. School tuition is separate.",
                  "കേന്ദ്ര നിരക്കുകളാണിവ. കേരളത്തിൽ സേവന നിരക്കുകൾ കൂടിയേക്കാം. അന്തിമ തുക സാരഥിയിൽ പരിശോധിക്കുക. സ്കൂളിലെ പരിശീലന ഫീസ് വേറെയാണ്.",
                )}
              </p>
            </section>
          )}
          {i === 7 && (
            <section className="narrow">
              <div className="signs">
                {(m
                  ? ["നിർത്തുക", "പ്രവേശനമില്ല", "വഴി നൽകുക"]
                  : ["Stop", "No entry", "Give way"]
                ).map((s, k) => (
                  <div key={s}>
                    <div aria-hidden className={"sign sign" + k}>
                      {!k && "STOP"}
                    </div>
                    <b>{s}</b>
                  </div>
                ))}
              </div>
              <p>
                {t(
                  "Stop before the stop line. Give pedestrians time to cross at zebra markings. Slow down near junctions and check for people hidden behind parked vehicles.",
                  "സ്റ്റോപ്പ് വരയ്ക്ക് മുമ്പ് നിർത്തുക. സീബ്രാ ക്രോസിങ്ങിൽ കാൽനടയാത്രക്കാർക്ക് കടക്കാൻ സമയം നൽകുക. കവലയിൽ വേഗം കുറയ്ക്കുക. നിർത്തിയിട്ട വാഹനങ്ങൾക്ക് പിന്നിൽ ആളുകളുണ്ടാകാം.",
                )}
              </p>
              <Quiz m={m} />
            </section>
          )}
          {[3, 6, 7].includes(i) && (
            <>
              <section className="narrow">
                <h3>{t("Official references", "ഔദ്യോഗിക വിവരങ്ങൾ")}</h3>
                <div className="actions">
                  {sources.map(([s, url]) => (
                    <a key={s} className="underline" href={url}>
                      {s} ↗
                    </a>
                  ))}
                </div>
              </section>
              {quick}
            </>
          )}
          {i === 8 && (
            <section className="narrow">
              <p>
                {t(
                  "The form builds a draft in your browser. The site does not save enquiries or quiz answers. Opening WhatsApp passes the draft in a link that may remain in browser history. Sending it shares the details with the school for a reply. Contact the school about deletion. External services including Google Maps may receive your IP address and use cookies. Hosting providers may log requests.",
                  "സന്ദേശം നിങ്ങളുടെ ബ്രൗസറിലാണ് തയ്യാറാകുന്നത്. ഈ സൈറ്റ് സന്ദേശമോ പരീക്ഷയിലെ ഉത്തരങ്ങളോ സൂക്ഷിക്കില്ല. WhatsApp തുറക്കുമ്പോൾ സന്ദേശം ലിങ്കിലൂടെ കൈമാറും. ലിങ്ക് ബ്രൗസർ ചരിത്രത്തിൽ ശേഷിക്കാം. അയച്ചാൽ മറുപടി നൽകാൻ സ്കൂളിന് വിവരങ്ങൾ ലഭിക്കും. അവ നീക്കാൻ സ്കൂളുമായി ബന്ധപ്പെടുക. Google Maps പോലുള്ള സേവനങ്ങൾക്ക് IP വിലാസം ലഭിക്കാം, കുക്കികൾ ഉപയോഗിക്കാം. ഹോസ്റ്റിംഗ് സേവനം സന്ദർശന വിവരങ്ങൾ രേഖപ്പെടുത്തിയേക്കാം.",
                )}
              </p>
            </section>
          )}
          {[0, 5].includes(i) && (
            <section className="split contact">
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
                {b.address}
                <p>
                  {b.phone} {b.hours}
                </p>
                <div className="actions">
                  {call}
                  {chat}
                  {b.profile && (
                    <a className="link" href={b.profile}>
                      {t("Reviews on Google", "ഗൂഗിൾ അവലോകനങ്ങൾ")} ↗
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
                      {t("Get directions", "വഴി കാണുക")} ↗
                    </a>
                    <iframe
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
          )}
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
          <small>{desc[4][m]}</small>
        </div>
      </footer>
      <div className="float">{chat}</div>
      <div className="dock">
        {call || action(7, t("Practice", "പരിശീലനം"), "link")}
        {chat || action(5, ask)}
      </div>
    </>
  );
}
