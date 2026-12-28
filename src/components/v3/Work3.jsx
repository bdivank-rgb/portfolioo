import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "../../data/content";
import { Wrap, Title, Rise } from "./Kit3";
import { RotationDemo } from "../v2/RotationDemo";
import { RaceDemo } from "./RaceDemo";
import { CommitLog } from "./CommitLog";
import { Showcase } from "./Showcase";
import { Roadmap } from "./Roadmap";
import { PushDemo } from "./PushDemo";
import { useLang } from "./lang";

export const Work3 = () => {
  const p = PROJECTS[0];
  const { t, L } = useLang();
  return (
    <Wrap id="work">
      <Title path="/work" accent={t("in production.", "in Produktion.")}>{t("Shipped &", "Gebaut &")}</Title>
      <Rise className="mb-16"><Showcase live={p.live} /></Rise>
      <div data-testid={`project-card-${p.id}`} className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <Rise className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-3 font-jmono text-xs">
            <span className="flex items-center gap-2 rounded-full border border-emerald-400/40 px-3 py-1 text-emerald-400"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />{L(p.status)}</span>
            <span className="text-mute2">{L(p.period)}</span>
          </div>
          <h3 className="xw mt-6 font-arch text-5xl font-black uppercase leading-[0.9] tracking-[-0.03em] text-cream md:text-7xl">{p.title}</h3>
          <p className="mt-3 font-iserif text-2xl italic text-saffron md:text-3xl">{L(p.subtitle)}</p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/85">{L(p.summary)}</p>
          <div className="mt-10 divide-y divide-line rounded-2xl border border-line">
            {p.stack.map((s) => (
              <div key={s.k} className="grid grid-cols-1 gap-1 p-4 sm:grid-cols-[120px_1fr]">
                <span className="font-jmono text-xs uppercase text-mute2">{s.k}</span><span className="text-cream">{L(s.v)}</span>
              </div>
            ))}
          </div>
          <a href={p.code} target="_blank" rel="noreferrer" data-testid="project-code-link"
            className="group mt-8 inline-flex items-center gap-3 rounded-xl bg-saffron px-6 py-4 font-jmono text-xs font-medium text-void transition-transform duration-300 hover:scale-[1.04]">
            github.com/bdivank-rgb/wg-putzplan <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:rotate-45" />
          </a>
        </Rise>
        <Rise delay={0.15} className="lg:col-span-5 lg:pt-10">
          <p className="mb-4 font-jmono text-xs text-mute2">{t("↓ the core feature, as a toy — click through the weeks", "↓ das Kernfeature zum Ausprobieren — klick dich durch die Wochen")}</p>
          <RotationDemo />
        </Rise>
      </div>
      <Rise className="mt-20"><RaceDemo /></Rise>
      <Rise className="mt-10"><PushDemo /></Rise>
      <Rise className="mt-10">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
          <h3 className="xw font-arch text-2xl font-black uppercase text-cream md:text-4xl">{t("Build log", "Build-Log")}</h3>
          <span className="font-jmono text-xs text-mute2">{t("what I did · what's next", "was ich gemacht habe · was als Nächstes kommt")}</span>
        </div>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="lg:col-span-7"><CommitLog /></div>
          <div className="lg:col-span-5"><Roadmap /></div>
        </div>
      </Rise>
    </Wrap>
  );
};
