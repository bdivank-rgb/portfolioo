import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ExternalLink } from "lucide-react";
import { useLang } from "./lang";

const Frame = ({ src, label, url, testid }) => (
  <div data-testid={testid} className="overflow-hidden rounded-2xl border border-line bg-panel shadow-[0_50px_120px_-40px_rgb(var(--c-accent)_/_0.45)]">
    <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
      <span className="flex gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-cream/20" /><span className="h-2.5 w-2.5 rounded-full bg-cream/20" /><span className="h-2.5 w-2.5 rounded-full bg-saffron" /></span>
      <span className="min-w-0 flex-1 truncate rounded-md bg-void/60 px-3 py-1 font-jmono text-[11px] text-mute2">{url}</span>
      <span className="rounded-md bg-saffron px-2 py-0.5 font-jmono text-[11px] text-void">{label}</span>
    </div>
    <img src={src} alt={`WG Putzplan — ${label} screen`} className="block w-full bg-white" />
  </div>
);

export const Showcase = ({ live }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const y2 = useTransform(scrollYProgress, [0, 1], [120, -80]);
  const r2 = useTransform(scrollYProgress, [0, 1], [5, -1]);
  const { t } = useLang();

  return (
    <div ref={ref} data-testid="project-showcase">
      <div className="relative grid grid-cols-1 gap-6 md:block md:h-[min(54vw,660px)]">
        <motion.div style={{ y: y1 }} className="md:absolute md:left-0 md:top-0 md:w-[64%]">
          <Frame src="/img/this-week.webp" label="This week" url="wg-putzplan-frontend.vercel.app" testid="showcase-img-this-week" />
        </motion.div>
        <motion.div style={{ y: y2, rotate: r2 }} className="md:absolute md:right-0 md:top-[14%] md:w-[52%]">
          <Frame src="/img/rotation.webp" label="Rotation" url="wg-putzplan-frontend.vercel.app/rotation" testid="showcase-img-rotation" />
        </motion.div>
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="font-jmono text-xs text-mute2">{t("Real screenshots of the live app — “This week” and the 4-week “Rotation”", "Echte Screenshots der Live-App — „Diese Woche“ und die 4-Wochen-„Rotation“")}</p>
        <a href={live} target="_blank" rel="noreferrer" data-testid="project-live-link" className="inline-flex items-center gap-2 font-jmono text-xs text-saffron hover:underline">
          {t("Open the live app", "Live-App öffnen")} <ExternalLink size={13} />
        </a>
      </div>
    </div>
  );
};
