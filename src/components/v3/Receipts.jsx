import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { EXPERIENCE } from "../../data/content";
import { Wrap, Title } from "./Kit3";
import { useLang } from "./lang";

const Receipt = ({ e, i }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 90%", "start 30%"] });
  const clip = useTransform(scrollYProgress, [0, 1], ["inset(0 0 60% 0)", "inset(0 0 0% 0)"]);
  const tilt = i % 2 ? 2.5 : -2.5;
  const { t, L } = useLang();

  return (
    <div ref={ref} className="flex justify-center">
      <motion.article data-testid={`experience-card-${i}`} style={{ clipPath: clip, rotate: tilt }} whileHover={{ rotate: 0, y: -6 }}
        className="receipt w-full max-w-[380px] bg-[#F4EFE6] px-6 pb-10 pt-8 font-jmono text-[13px] leading-6 text-[#1a1a1a] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]">
        <p className="text-center text-base font-medium uppercase tracking-wide">{e.company.split(" ")[0]}</p>
        <p className="text-center text-xs text-[#555]">{e.company}</p>
        <p className="text-center text-xs text-[#555]">{L(e.location)}</p>
        <p className="my-4 border-t border-dashed border-[#999]" />
        <p className="flex justify-between gap-4"><span>{t("ROLE", "ROLLE")}</span><span className="text-right">{L(e.role)}</span></p>
        <p className="flex justify-between gap-4"><span>{t("PERIOD", "ZEITRAUM")}</span><span>{L(e.period)}</span></p>
        <p className="my-4 border-t border-dashed border-[#999]" />
        {e.points.map((p) => (
          <div key={p.en} className="flex gap-3"><span>1×</span><span className="flex-1">{L(p)}</span><span>✓</span></div>
        ))}
        <p className="my-4 border-t border-dashed border-[#999]" />
        <p className="flex justify-between text-base font-medium"><span>{t("TOTAL", "GESAMT")}</span><span>{e.ongoing ? t("ONGOING", "LAUFEND") : t("COMPLETED", "ABGESCHLOSSEN")}</span></p>
        <p className="flex justify-between text-xs text-[#555]"><span>{t("PAID IN", "BEZAHLT MIT")}</span><span>{t("people skills", "Menschenkenntnis")}</span></p>
        <div className="mx-auto mt-6 h-12 w-4/5 bg-[repeating-linear-gradient(90deg,#1a1a1a_0_2px,transparent_2px_4px,#1a1a1a_4px_5px,transparent_5px_8px)]" />
        <p className="mt-3 text-center text-xs tracking-[0.3em]">DANKE · THANK YOU</p>
      </motion.article>
    </div>
  );
};

export const Receipts = () => {
  const { t } = useLang();
  return (
  <Wrap id="experience">
    <Title path="/experience" accent={t("printed.", "gedruckt.")} note={t("Customer-facing jobs taught me what backends are for: real people, at the checkout, in a hurry.", "Jobs mit Kundenkontakt haben mir gezeigt, wofür Backends da sind: echte Menschen, an der Kasse, in Eile.")}>{t("Work history,", "Berufserfahrung,")}</Title>
    <div className="grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-10">
      {EXPERIENCE.map((e, i) => <Receipt key={e.company} e={e} i={i} />)}
    </div>
  </Wrap>
  );
};
