import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { CREDENTIALS } from "../../data/content";
import { Wrap, Title, Rise } from "./Kit3";
import { useLang } from "./lang";

const STATS = [
  { to: 1, label: "app live in production", de: "App live in Produktion" },
  { to: 2, label: "languages at C1", de: "Sprachen auf C1" },
  { to: 4, label: "cities on the journey", de: "Städte auf der Reise" },
  { to: 6571, label: "km from home", de: "km von zu Hause" },
];

const Count = ({ to }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return undefined;
    const c = animate(0, to, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{n.toLocaleString("en-US")}</span>;
};

export const Numbers = () => {
  const { t, L } = useLang();
  return (
  <Wrap id="credentials">
    <Title path="/achievements" accent={t("& proof.", "& Belege.")}>{t("Numbers", "Zahlen")}</Title>
    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line lg:grid-cols-4">
      {STATS.map((s, i) => (
        <div key={s.label} data-testid={`stat-${i}`} className="bg-void p-6 md:p-10">
          <p className="xw font-arch text-5xl font-black text-cream md:text-7xl"><Count to={s.to} /></p>
          <p className="mt-3 font-jmono text-xs text-mute2">{t(s.label, s.de)}</p>
        </div>
      ))}
    </div>
    <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {CREDENTIALS.map((c, i) => (
        <Rise key={c.mark + i} delay={i * 0.06}>
          <div data-testid={`credential-card-${i}`} className="group flex items-center gap-5 rounded-2xl border border-line p-5 transition-colors duration-300 hover:border-saffron">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-saffron font-arch text-lg font-black text-void transition-transform duration-300 group-hover:rotate-[-8deg]">{c.mark}</span>
            <div>
              <p className="text-cream">{L(c.title)}</p>
              <p className="mt-0.5 text-xs text-mute2">{L(c.detail)}</p>
            </div>
          </div>
        </Rise>
      ))}
    </div>
  </Wrap>
  );
};
