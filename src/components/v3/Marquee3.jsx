import FastMarquee from "react-fast-marquee";
import { useLang } from "./lang";

const WORDS = {
  en: ["Open to Werkstudent roles", "Java", "Spring Boot", "Nürnberg · Erlangen · München", "Hibernate / JPA", "MySQL", "Hybrid & remote welcome"],
  de: ["Offen für Werkstudentenstellen", "Java", "Spring Boot", "Nürnberg · Erlangen · München", "Hibernate / JPA", "MySQL", "Hybrid & remote willkommen"],
};

export const Marquee3 = () => {
  const { lang } = useLang();
  return (
    <div data-testid="editorial-marquee" className="relative z-10 -rotate-2 scale-[1.04] bg-saffron py-4 text-void md:py-6">
      <FastMarquee key={lang} speed={24} autoFill>
        {WORDS[lang].map((w) => (
          <span key={w} className="mx-5 flex items-center gap-10 md:mx-8">
            <span className="xw font-arch text-2xl font-black uppercase tracking-tight md:text-5xl">{w}</span>
            <span className="text-2xl md:text-4xl">✺</span>
          </span>
        ))}
      </FastMarquee>
    </div>
  );
};
