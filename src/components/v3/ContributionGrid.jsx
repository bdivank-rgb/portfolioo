import { useLang } from "./lang";

const WEEKS = 20;
const DAY = 86400000;
const key = (d) => d.toISOString().slice(0, 10);

export const ContributionGrid = ({ commits }) => {
  const counts = {};
  commits.forEach((c) => { const k = c.date.slice(0, 10); counts[k] = (counts[k] ?? 0) + 1; });
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  const end = new Date(today.getTime() + (6 - today.getUTCDay()) * DAY);
  const start = new Date(end.getTime() - (WEEKS * 7 - 1) * DAY);
  const days = Array.from({ length: WEEKS * 7 }, (_, i) => new Date(start.getTime() + i * DAY));
  const active = Object.keys(counts).length;
  const { t } = useLang();
  const shade = (n) => (n === 0 ? "bg-cream/[0.06]" : n < 2 ? "bg-emerald-900" : n < 4 ? "bg-emerald-700" : n < 6 ? "bg-emerald-500" : "bg-emerald-300");

  return (
    <div data-testid="contribution-grid" className="border-b border-line p-5">
      <div className="flex items-center justify-between font-jmono text-[11px] text-mute2">
        <span><span className="text-emerald-400">{active}</span> {t(`days with pushes · last ${WEEKS} weeks`, `Tage mit Pushes · letzte ${WEEKS} Wochen`)}</span>
        <span className="hidden items-center gap-1 sm:flex">{t("less", "weniger")} {[0, 1, 3, 5, 7].map((n) => <span key={n} className={`h-2.5 w-2.5 rounded-[3px] ${shade(n)}`} />)} {t("more", "mehr")}</span>
      </div>
      <div className="mt-3 grid grid-flow-col grid-rows-7 gap-[3px] overflow-x-auto" style={{ gridTemplateColumns: `repeat(${WEEKS}, 12px)` }}>
        {days.map((d) => {
          const n = counts[key(d)] ?? 0;
          const future = d > today;
          return (
            <span key={key(d)} title={`${n} push${n === 1 ? "" : "es"} on ${key(d)}`} data-testid={n ? `contrib-${key(d)}` : undefined}
              className={`h-3 w-3 rounded-[3px] transition-transform hover:scale-125 ${future ? "opacity-0" : shade(n)}`} />
          );
        })}
      </div>
    </div>
  );
};
