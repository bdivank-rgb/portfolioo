import { useEffect, useState } from "react";
import FastMarquee from "react-fast-marquee";
import { useLang } from "./lang";
import { IMPRINT_ADDRESS } from "./Legal";

const now = () => new Date().toLocaleTimeString("en-GB", { timeZone: "Europe/Berlin", hour: "2-digit", minute: "2-digit" });

export const Footer3 = ({ go }) => {
  const [t, setT] = useState(now());
  const { t: tr } = useLang();
  useEffect(() => {
    const i = setInterval(() => setT(now()), 30000);
    return () => clearInterval(i);
  }, []);

  return (
    <footer data-testid="footer" className="relative overflow-hidden border-t border-line pt-16">
      <FastMarquee speed={18} autoFill>
        <span className="xw mx-6 font-arch text-[18vw] font-black uppercase leading-[0.85] tracking-[-0.04em] text-cream md:text-[12vw]">
          Divank <span className="font-iserif font-normal normal-case italic text-saffron" style={{ fontStretch: "100%" }}>Bhardwaj</span> ✺
        </span>
      </FastMarquee>
      <div className="mx-auto mt-12 flex max-w-[1400px] flex-col gap-4 px-5 pb-10 font-jmono text-xs text-mute2 md:flex-row md:items-center md:justify-between md:px-10">
        <span className="flex flex-wrap gap-4"><span>© {new Date().getFullYear()} Divank Bhardwaj</span>{IMPRINT_ADDRESS && <a href="/impressum" className="hover:text-saffron">Impressum</a>}<a href="/privacy" className="hover:text-saffron">{tr("Privacy", "Datenschutz")}</a></span>
        <span data-testid="footer-local-time">Nürnberg — {t} {tr("local time", "Ortszeit")}</span>
        <button data-testid="footer-back-to-top" onClick={() => go("top")} className="text-left text-cream hover:text-saffron">GET / ↑ {tr("back to top", "nach oben")}</button>
      </div>
    </footer>
  );
};
