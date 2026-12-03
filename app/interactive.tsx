"use client";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { hello, wa, b, titles, enabled } from "./business";
export function Mobile({
  children,
  m,
}: {
  children: React.ReactNode;
  m: number;
}) {
  const [open, set] = useState(false);
  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver((entries) =>
      entries.forEach(async (e) => {
        if (e.isIntersecting) {
          observer.unobserve(e.target);
          if (!mq.matches) {
            const { gsap } = await import("gsap");
            if (!mq.matches)
              gsap.from(e.target, {
                y: 14,
                duration: 0.55,
                clearProps: "transform",
              });
          }
        }
      }),
    );
    document
      .querySelectorAll("main section h2")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return (
    <div
      className="mobile"
      onClick={(e) => {
        if (e.target instanceof Element && e.target.closest("a[href^='#']")) set(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          set(false);
          e.currentTarget.querySelector("button")?.focus();
        }
      }}
    >
      <button
        aria-label={m ? "മെനു" : "Menu"}
        aria-expanded={open}
        onClick={() => set(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      {open && children}
    </div>
  );
}
export function Form({ m }: { m: number }) {
  const [draft, set] = useState("");
  const labels = m
    ? ["പേര്", "മൊബൈൽ നമ്പർ", "താൽപര്യമുള്ള ക്ലാസ്", "സൗകര്യമുള്ള സമയം", "ചോദ്യം"]
    : [
        "Name",
        "Mobile number",
        "Course preference",
        "Preferred time",
        "Message",
      ];
  return (
    <form
      method="dialog"
      className="panel"
      onChange={() => set("")}
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const message = [
            hello[m],
            ...labels.map((s, i) =>
              data.get(String(i))
                ? s + ": " + String(data.get(String(i))).trim()
                : "",
            ),
          ]
            .filter(Boolean)
            .join("\n");
        set(message);
        if (b.whatsapp) window.location.assign(wa(message));
      }}
    >
      {labels.map((s, i) => (
        <label key={s}>
          {s}
          {i < 2 ? " *" : ""}
          {i === 0 ? (
            <input
              name="0"
              autoComplete="name"
              required
              maxLength={60}
              pattern=".*\S.*"
            />
          ) : i === 1 ? (
            <input
              name="1"
              type="tel"
              autoComplete="tel-national"
              placeholder={m ? "10 അക്കങ്ങൾ" : "10 digits"}
              required
              pattern="[6-9][0-9]{9}"
            />
          ) : i === 2 ? (
            <>
              <input name="2" list="courses" maxLength={80} />
              <datalist id="courses">
                {[9, 10].filter(enabled).map((n) => (
                  <option key={n}>{titles[n][m]}</option>
                ))}
              </datalist>
            </>
          ) : i === 3 ? (
            <input name="3" maxLength={60} />
          ) : (
            <textarea name="4" maxLength={350} />
          )}
        </label>
      ))}
      <p>
        {m
          ? "രേഖകളോ തിരിച്ചറിയൽ നമ്പറുകളോ ചേർക്കരുത്."
          : "Leave out documents and ID numbers."}{" "}
        <a href="#privacy-policy" className="reference-link">
          {titles[8][m]}
        </a>
      </p>
      {b.whatsapp && <p>{m ? "തുടർന്നാൽ വിവരങ്ങൾ WhatsApp-ലേക്ക് കൈമാറും. അവിടെ നിന്ന് അയയ്ക്കുക." : "Continuing opens WhatsApp with your details. Press Send there to submit your enquiry."}</p>}
      <button className="btn">
        {b.whatsapp ? (m ? "വാട്സ്ആപ്പിൽ അയയ്ക്കാം" : "Continue to WhatsApp") : (m ? "സന്ദേശം തയ്യാറാക്കാം" : "Prepare enquiry")}
      </button>
      <div aria-live="polite">
        {draft && (
          <>
            <textarea
              aria-label={m ? "സന്ദേശം" : "Draft"}
              rows={7}
              readOnly
              value={draft}
              onFocus={(e) => e.target.select()}
            />
            {b.whatsapp ? (
              <>
                <p>
                  {m
                    ? "തുടർന്നാൽ വിവരങ്ങൾ WhatsApp-ലേക്ക് കൈമാറും. അവിടെ നിന്ന് അയയ്ക്കുക."
                    : "Continuing shares this draft with WhatsApp. Press Send there."}
                </p>
                <a className="btn" href={wa(draft)}>
                  WhatsApp
                </a>
              </>
            ) : (
              <p>
                {m
                  ? "സന്ദേശം അയച്ചിട്ടില്ല. പകർത്തി സ്കൂളിന് നേരിട്ട് നൽകാം."
                  : "Nothing has been sent. Select and copy this draft to share directly with the school."}
              </p>
            )}
          </>
        )}
      </div>
    </form>
  );
}
const questions = [
  [
    [
      "At a STOP line, what comes first?",
      "Slow down",
      "Stop completely",
      "Sound the horn",
      "Stop before the line. Continue only when safe.",
    ],
    [
      "STOP വരയിൽ ആദ്യം എന്ത് ചെയ്യണം?",
      "വേഗം കുറയ്ക്കുക",
      "പൂർണമായി നിർത്തുക",
      "ഹോൺ മുഴക്കുക",
      "വരയ്ക്ക് മുമ്പ് നിർത്തുക. സുരക്ഷിതമെങ്കിൽ മാത്രം മുന്നോട്ട് പോകുക.",
    ],
  ],
  [
    [
      "Someone is on a zebra crossing. What should you do?",
      "Give way",
      "Drive around them",
      "Flash your lights",
      "The stripes mark a pedestrian crossing. Wait for people to cross safely.",
    ],
    [
      "സീബ്രാ ക്രോസിങ്ങിൽ ഒരാൾ നടക്കുന്നു. എന്ത് ചെയ്യും?",
      "വഴി നൽകും",
      "വെട്ടിച്ച് പോകും",
      "ലൈറ്റ് മിന്നിക്കും",
      "ഈ വരകൾ കാൽനടയാത്രക്കാർക്കുള്ളതാണ്. അവർ സുരക്ഷിതമായി കടക്കുന്നതുവരെ കാത്തിരിക്കുക.",
    ],
  ],
  [
    [
      "A red disc with a horizontal white bar means…",
      "Parking",
      "One-way exit ahead",
      "No entry",
      "Do not enter from this direction. Choose another permitted route.",
    ],
    [
      "ചുവന്ന വട്ടത്തിൽ വെളുത്ത കുറുകെയുള്ള പട്ട എന്ത് സൂചിപ്പിക്കുന്നു?",
      "പാർക്കിംഗ്",
      "മുന്നിൽ ഏകദിശ പാത",
      "പ്രവേശനമില്ല",
      "ഈ ദിശയിൽ പ്രവേശിക്കരുത്. അനുവദിച്ച മറ്റൊരു വഴി തിരഞ്ഞെടുക്കുക.",
    ],
  ],
  [
    [
      "What does an inverted red-bordered triangle mean?",
      "Give way",
      "Speed up",
      "Parking allowed",
      "Yield to traffic with priority. Stop if necessary.",
    ],
    [
      "ചുവന്ന അരികുള്ള തലകീഴായ ത്രികോണം എന്താണ്?",
      "വഴി നൽകുക",
      "വേഗം കൂട്ടുക",
      "പാർക്കിംഗ് അനുവദിച്ചു",
      "മുൻഗണനയുള്ള വാഹനങ്ങൾക്ക് വഴി നൽകുക. ആവശ്യമെങ്കിൽ നിർത്തുക.",
    ],
  ],
  [
    [
      "How long is a learner’s licence valid from issue?",
      "30 days",
      "Six months",
      "One year",
      "Six months is the validity period. The 30-day minimum is for taking the driving test.",
    ],
    [
      "ലേണേഴ്സ് ലൈസൻസിന്റെ കാലാവധി എത്ര?",
      "30 ദിവസം",
      "ആറു മാസം",
      "ഒരു വർഷം",
      "കാലാവധി ആറു മാസമാണ്. ഡ്രൈവിംഗ് ടെസ്റ്റിന് മുമ്പാണ് കുറഞ്ഞത് 30 ദിവസം വേണ്ടത്.",
    ],
  ],
];
export function Quiz({ m }: { m: number }) {
  const [answers, set] = useState<number[]>([]);
  const key = [2, 1, 3, 1, 2],
    n = answers.length,
    q = questions[n]?.[m];
  return (
    <article className="panel" aria-live="polite">
      {q ? (
        <>
          <small>{n + 1} / 5</small>
          <h3>{q[0]}</h3>
          {q.slice(1, 4).map((s, j) => (
            <button
              className="choice"
              key={j}
              onClick={() => set([...answers, j + 1])}
            >
              {s}
            </button>
          ))}
        </>
      ) : (
        <>
          <h3>
            {m ? "ഫലം" : "Your score"}{" "}
            {answers.filter((v, i) => v === key[i]).length} / 5
          </h3>
          {questions.map((row, i) => (
            <div className="review" key={i}>
              <strong>{row[m][0]}</strong>
              <p>
                {answers[i] === key[i] ? "✓" : "×"} {row[m][answers[i]]}
              </p>
              <b>{row[m][key[i]]}</b> {row[m][4]}
            </div>
          ))}
          <button className="btn" onClick={() => set([])}>
            {m ? "വീണ്ടും ശ്രമിക്കാം" : "Try again"}
          </button>
        </>
      )}
    </article>
  );
}
