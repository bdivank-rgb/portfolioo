import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { JOURNEY } from "../../data/content";
import { Title, Rise } from "./Kit3";
import { useLang } from "./lang";

const Panel = ({ j }) => {
  const { t, L } = useLang();
  return (
  <div data-testid={`journey-stop-${j.n}`} className="flex h-full w-screen shrink-0 flex-col justify-center px-10 lg:px-20">
    <p className="font-jmono text-xs text-mute2">{j.coords}</p>
    <div className="mt-4 flex items-start gap-6">
      <span className="font-iserif text-7xl italic text-saffron lg:text-8xl">{j.n}</span>
      <h3 className="xw font-arch text-[6.8vw] font-black uppercase leading-[0.85] tracking-[-0.03em] text-cream">{j.city}</h3>
    </div>
    <div className="mt-10 grid max-w-4xl grid-cols-3 gap-8 border-t border-line pt-6">
      <div><p className="font-jmono text-xs uppercase text-mute2">{t("What", "Was")}</p><p className="mt-2 text-lg text-cream">{L(j.what)}</p></div>
      <div><p className="font-jmono text-xs uppercase text-mute2">{t("Where", "Wo")}</p><p className="mt-2 text-lg text-cream">{j.where}</p></div>
      <div><p className="font-jmono text-xs uppercase text-mute2">{t("When", "Wann")}</p><p className="mt-2 text-lg text-cream">{L(j.when)}</p></div>
    </div>
  </div>
  );
};

const Finale = () => {
  const { t } = useLang();
  return (
  <div data-testid="journey-finale" className="flex h-full w-screen shrink-0 flex-col justify-center px-10 lg:px-20">
    <p className="font-jmono text-xs uppercase text-saffron">{t("and all of this", "und das alles")}</p>
    <h3 className="xw mt-4 font-arch text-[7vw] font-black uppercase leading-[0.85] tracking-[-0.03em] text-cream">
      {t("in 1.5 years.", "in 1,5 Jahren.")}
    </h3>
    <p className="mt-10 max-w-2xl font-iserif text-3xl italic leading-snug text-cream/85 lg:text-4xl">
      {t("A new country, a new language at C1, a university, two jobs — and an app my flatmates use every day.", "Ein neues Land, eine neue Sprache auf C1, eine Uni, zwei Jobs — und eine App, die meine Mitbewohner jeden Tag nutzen.")}
    </p>
  </div>
  );
};

const Desktop = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const n = JOURNEY.length + 1;
  const x = useTransform(scrollYProgress, [0, 1], ["0vw", `-${(n - 1) * 100}vw`]);
  const steps = JOURNEY.map((_, i) => i / (n - 1));
  const km = useTransform(scrollYProgress, steps, JOURNEY.map((j) => j.km));
  const kmText = useTransform(km, (v) => Math.round(v).toLocaleString("en-US"));
  const bar = useTransform(scrollYProgress, [0, (n - 2) / (n - 1)], ["0%", "100%"]);
  const { t } = useLang();

  return (
    <div ref={ref} className="relative hidden md:block" style={{ height: `${n * 100}vh` }}>
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div style={{ x }} className="flex h-full">{JOURNEY.map((j) => <Panel key={j.n} j={j} />)}<Finale /></motion.div>
        <div className="absolute inset-x-10 bottom-10 lg:inset-x-20">
          <div className="flex items-end justify-between font-jmono text-xs text-mute2">
            <span>Aligarh</span>
            <span data-testid="journey-km" className="text-cream"><motion.span>{kmText}</motion.span> {t("km travelled", "km zurückgelegt")}</span>
            <span>Nürnberg</span>
          </div>
          <div className="mt-3 h-px w-full bg-line"><motion.div style={{ width: bar }} className="h-px bg-saffron shadow-[0_0_12px_rgb(var(--c-accent))]" /></div>
        </div>
      </div>
    </div>
  );
};

const Mobile = () => {
  const { t, L } = useLang();
  return (
  <div className="px-5 md:hidden">
    {JOURNEY.map((j) => (
      <Rise key={j.n}>
        <div data-testid={`journey-stop-mobile-${j.n}`} className="border-t border-line py-10">
          <div className="flex items-center justify-between font-jmono text-xs text-mute2"><span>{j.coords}</span><span>{j.km.toLocaleString("en-US")} km</span></div>
          <div className="mt-4 flex items-baseline gap-4">
            <span className="font-iserif text-5xl italic text-saffron">{j.n}</span>
            <h3 className="xw font-arch text-[8.5vw] font-black uppercase leading-none text-cream sm:text-4xl">{j.city}</h3>
          </div>
          <p className="mt-5 text-base text-cream">{L(j.what)}</p>
          <p className="mt-1 text-sm text-mute2">{j.where} · {L(j.when)}</p>
        </div>
      </Rise>
    ))}
    <Rise>
      <div data-testid="journey-finale-mobile" className="border-t border-line py-12">
        <p className="font-jmono text-xs uppercase text-saffron">{t("6,571 km · and all of this", "6.571 km · und das alles")}</p>
        <h3 className="xw mt-3 font-arch text-[10vw] font-black uppercase leading-none text-cream">{t("in 1.5 years.", "in 1,5 Jahren.")}</h3>
        <p className="mt-5 font-iserif text-2xl italic leading-snug text-cream/85">{t("A new country, a new language at C1, a university, two jobs — and an app my flatmates use every day.", "Ein neues Land, eine neue Sprache auf C1, eine Uni, zwei Jobs — und eine App, die meine Mitbewohner jeden Tag nutzen.")}</p>
      </div>
    </Rise>
  </div>
  );
};

export const Journey = () => {
  const { t } = useLang();
  return (
  <section id="journey" className="relative">
    <div className="mx-auto max-w-[1400px] px-5 pt-28 md:px-10 md:pt-40">
      <Title path="/journey" accent={t("6,571 km.", "6.571 km.")} note={t("Scroll to travel — from a school in Aligarh to a lecture hall in Nürnberg.", "Scrolle, um zu reisen — von einer Schule in Aligarh in einen Hörsaal in Nürnberg.")}>{t("From Aligarh to Nürnberg:", "Von Aligarh nach Nürnberg:")}</Title>
    </div>
    <Desktop />
    <Mobile />
  </section>
  );
};
