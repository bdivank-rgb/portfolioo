import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { EASE } from "./Kit3";
import { ParticleName } from "./ParticleName";
import { useLang } from "./lang";

export const Hero3 = ({ go }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.86]);
  const rot = useTransform(scrollYProgress, [0, 1], [0, 8]);
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const { t } = useLang();

  return (
    <section id="top" ref={ref} data-testid="hero-section" className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-5 pb-14 pt-28 md:px-10">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[70vw] w-[70vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(var(--c-accent)_/_0.16),transparent_60%)]" />
      <motion.div style={{ scale, rotateX: rot, opacity: fade, transformPerspective: 1200 }} className="relative mx-auto w-full max-w-[1400px]">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
          className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4 font-jmono text-xs text-mute2">
          <span data-testid="hero-status-pill" className="flex items-center gap-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" /> 200 OK · {t("open to Werkstudent roles", "offen für Werkstudentenstellen")}
          </span>
          <span className="hidden sm:block">Java · Spring Boot · MySQL</span>
          <span>Nürnberg, DE</span>
        </motion.div>
        <h1 className="sr-only">Divank Bhardwaj — Wirtschaftsinformatik student and Java backend developer</h1>
        <div className="mt-8 md:mt-10"><ParticleName /></div>
        <div className="mt-2">
          <span className="block overflow-hidden">
            <motion.span initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1.1, delay: 0.3, ease: EASE }}
              className="block font-iserif text-6xl italic leading-none text-saffron sm:text-7xl lg:text-[9rem]">Bhardwaj</motion.span>
          </span>
        </div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75, duration: 0.9, ease: EASE }}
          className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
          <p className="text-lg leading-relaxed text-cream/90 md:col-span-6 md:text-xl">
            {t("Wirtschaftsinformatik student at ", "Wirtschaftsinformatik-Student an der ")}<span className="text-saffron">FAU Erlangen-Nürnberg</span>{t(". I write Java backends — and one of them is live, used every single day.", ". Ich schreibe Java-Backends — und eines davon ist live und wird jeden Tag genutzt.")}
          </p>
          <div className="flex flex-wrap gap-3 md:col-span-6 md:justify-end">
            <button data-testid="hero-cta-view-projects" onClick={() => go("work")}
              className="group inline-flex items-center gap-3 rounded-xl bg-cream px-6 py-4 font-jmono text-xs font-medium text-void transition-transform duration-300 hover:scale-[1.04]">
              {t("See what's live", "Live ansehen")} <ArrowDownRight size={16} className="transition-transform duration-300 group-hover:-rotate-45" />
            </button>
            <button data-testid="hero-cta-contact" onClick={() => go("contact")}
              className="rounded-xl border border-line px-6 py-4 font-jmono text-xs text-cream transition-colors duration-300 hover:border-saffron hover:text-saffron">
              {t("Contact me", "Kontakt")}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};
