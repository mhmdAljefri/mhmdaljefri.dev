"use client";

import * as React from "react";

const TEXT = {
  en: "Design. Build. Ship.",
  ar: "صمّم. ابنِ. أطلِق.",
} as const;

const GLYPHS = "▚▞▖▗▘▝◢◣◤◥/\\<>{}";
const FRAMES = 22;

/** Headline that scrambles between English and Arabic and flips direction. */
export function Bilingual() {
  const [lang, setLang] = React.useState<"en" | "ar">("en");
  const [display, setDisplay] = React.useState<string>(TEXT.en);
  const [isAr, setIsAr] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setInterval>>();

  React.useEffect(() => () => clearInterval(timer.current), []);

  const toggle = () => {
    if (timer.current) return;
    const to = lang === "en" ? "ar" : "en";
    const target = TEXT[to];

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsAr(to === "ar");
      setDisplay(target);
      setLang(to);
      return;
    }

    let frame = 0;
    timer.current = setInterval(() => {
      frame++;
      const revealed = Math.floor((target.length * frame) / FRAMES);
      let out = "";
      for (let i = 0; i < target.length; i++) {
        out +=
          i < revealed || target[i] === " "
            ? target[i]
            : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      if (frame === Math.floor(FRAMES / 2)) setIsAr(to === "ar");
      setDisplay(out);

      if (frame >= FRAMES) {
        clearInterval(timer.current);
        timer.current = undefined;
        setDisplay(target);
        setLang(to);
      }
    }, 40);
  };

  return (
    <section className="pf-lang" id="bilingual">
      <div className="pf-eyebrow pf-mono">
        <span>Built for both directions</span>
        <span>LTR ⇄ RTL</span>
      </div>
      <p
        className={`pf-morph${isAr ? " is-ar" : ""}`}
        lang={lang}
        aria-live="polite"
        aria-label={TEXT[lang]}
      >
        {display}
      </p>
      <div className="bar">
        <span className="pf-mono">Every component is direction-aware.</span>
        <button type="button" className="pf-switch pf-mono" onClick={toggle}>
          {lang === "en" ? (
            <>
              Switch to <span className="pf-ar">العربية</span>
            </>
          ) : (
            "Switch to English"
          )}
        </button>
      </div>
    </section>
  );
}
