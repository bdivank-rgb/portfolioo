import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Wrap, Title, Rise } from "./Kit3";
import { useTheme3 } from "./theme";
import { useLang } from "./lang";

const TEXT = {
  en: "I'm Divank. I study Wirtschaftsinformatik at FAU and I write backends in Java — Spring Boot, Hibernate, MySQL. My app WG Putzplan is live and used every day by my flatmates and friends. Next stop: a working student role in Nuremberg, Erlangen or Munich.",
  de: "Ich bin Divank. Ich studiere Wirtschaftsinformatik an der FAU und schreibe Backends in Java — Spring Boot, Hibernate, MySQL. Meine App WG Putzplan ist live und wird jeden Tag von meinen Mitbewohnern und Freunden genutzt. Nächster Halt: eine Werkstudentenstelle in Nürnberg, Erlangen oder München.",
};
const HOT = new Set(["Java", "live", "Putzplan", "every", "day", "jeden", "Tag"]);

const Word = ({ w, i, total, progress, pal }) => {
  const start = i / total;
  const color = useTransform(progress, [start, start + 0.08], [pal.mute, HOT.has(w.replace(/[^\wä]/g, "")) ? pal.accent : pal.text]);
  return <motion.span style={{ color }} className="mr-[0.25em] inline-block">{w}</motion.span>;
};

const FACTS = {
  en: [["From", "Aligarh, India"], ["Based", "Nürnberg, Germany"], ["Speaks", "English C1 · German C1"], ["Builds", "Java backends"]],
  de: [["Aus", "Aligarh, Indien"], ["Wohnort", "Nürnberg, Deutschland"], ["Spricht", "Englisch C1 · Deutsch C1"], ["Baut", "Java-Backends"]],
};

export const Manifesto = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 45%"] });
  const { lang, t } = useLang();
  const words = TEXT[lang].split(" ");
  const { theme, pal } = useTheme3();

  return (
    <Wrap id="about">
      <Title path="/about" accent={t("in one breath.", "in einem Atemzug.")}>{t("Me,", "Ich,")}</Title>
      <div ref={ref} data-testid="about-story" className="font-arch text-3xl font-semibold leading-[1.15] tracking-[-0.02em] sm:text-4xl lg:text-[3.6rem]">
        {words.map((w, i) => <Word key={`${theme}-${lang}-${i}`} w={w} i={i} total={words.length} progress={scrollYProgress} pal={pal} />)}
      </div>
      <div className="mt-20 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {FACTS[lang].map(([k, v], i) => (
          <Rise key={k} delay={i * 0.06} className="h-full">
            <div data-testid={`about-fact-${i}`} className="h-full bg-void p-6">
              <p className="font-jmono text-xs uppercase text-mute2">{k}</p>
              <p className="mt-3 text-lg text-cream">{v}</p>
            </div>
          </Rise>
        ))}
      </div>
    </Wrap>
  );
};
