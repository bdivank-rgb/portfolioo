import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Zap, Database } from "lucide-react";
import { useLang } from "./lang";

const CODE = {
  off: ["// before", "Plan plan = new Plan(week);", "return planRepo.save(plan);"],
  on: ["// after (simplified)", "synchronized (lock) {", "  return planRepo.findByWeek(week)", "    .orElseGet(() -> planRepo.save(new Plan(week)));", "}", "// + UNIQUE constraint on week in MySQL"],
};

export const RaceDemo = () => {
  const [fixed, setFixed] = useState(false);
  const [run, setRun] = useState(0);
  const [rows, setRows] = useState([]);
  const [busy, setBusy] = useState(false);
  const { t } = useLang();

  useEffect(() => {
    if (!run) return undefined;
    setBusy(true);
    const t = setTimeout(() => {
      setRows(fixed ? [{ id: 1, dup: false }] : [{ id: 1, dup: false }, { id: 2, dup: true }]);
      setBusy(false);
    }, 1200);
    return () => clearTimeout(t);
  }, [run, fixed]);

  const toggle = (v) => { setFixed(v); setRows([]); setRun(0); };

  return (
    <div data-testid="race-demo" className="rounded-3xl border border-line bg-panel p-5 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-jmono text-xs uppercase text-saffron">{t("The bug I'm proud of", "Der Bug, auf den ich stolz bin")}</p>
          <p className="mt-1 text-lg text-cream">{t("Two requests hit at the same time → duplicate weekly plans.", "Zwei Requests gleichzeitig → doppelte Wochenpläne.")}</p>
        </div>
        <div className="flex rounded-xl border border-line p-1 font-jmono text-xs">
          <button data-testid="race-toggle-before" onClick={() => toggle(false)} className={`rounded-lg px-3 py-2 transition-colors ${!fixed ? "bg-red-500/90 text-void" : "text-mute2"}`}>{t("before", "vorher")}</button>
          <button data-testid="race-toggle-after" onClick={() => toggle(true)} className={`rounded-lg px-3 py-2 transition-colors ${fixed ? "bg-emerald-400 text-void" : "text-mute2"}`}>{t("after fix", "nach dem Fix")}</button>
        </div>
      </div>
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          {["A", "B"].map((r, i) => (
            <div key={r} className="relative h-12 rounded-xl border border-line">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 font-jmono text-xs text-mute2">req {r}</span>
              {run > 0 && (
                <motion.span key={`${run}-${r}`} initial={{ left: "18%", opacity: 0 }} animate={{ left: "70%", opacity: [0, 1, 1, 0] }} transition={{ duration: 1.1, ease: "easeIn", delay: i * 0.04 }}
                  className="absolute top-1/2 -translate-y-1/2 rounded-md bg-saffron px-2 py-1 font-jmono text-[11px] text-void">POST /week</motion.span>
              )}
              {run > 0 && !busy && (
                <span className={`absolute right-3 top-1/2 -translate-y-1/2 font-jmono text-[11px] ${fixed && i === 1 ? "text-emerald-400" : !fixed && i === 1 ? "text-red-400" : "text-cream"}`}>
                  {i === 0 ? "201" : fixed ? t("200 · reused", "200 · wiederverwendet") : "201 ?!"}
                </span>
              )}
            </div>
          ))}
          <button data-testid="race-fire-button" disabled={busy} onClick={() => setRun((v) => v + 1)}
            className="inline-flex items-center gap-2 rounded-xl bg-cream px-5 py-3 font-jmono text-xs font-medium text-void transition-transform hover:scale-[1.03] disabled:opacity-50">
            <Zap size={14} /> {t("Fire 2 requests at once", "2 Requests gleichzeitig senden")}
          </button>
          <pre className="overflow-x-auto rounded-xl bg-void p-4 font-jmono text-[12px] leading-6 text-mute2">
            {CODE[fixed ? "on" : "off"].map((l) => <div key={l} className={l.startsWith("//") ? "text-mute2" : "text-cream"}>{l}</div>)}
          </pre>
        </div>
        <div className="lg:col-span-5">
          <div className="h-full rounded-2xl border border-line bg-void p-5">
            <p className="flex items-center gap-2 font-jmono text-xs text-mute2"><Database size={14} /> mysql › weekly_plan</p>
            <div className="mt-4 grid grid-cols-3 border-b border-line pb-2 font-jmono text-[11px] uppercase text-mute2"><span>id</span><span>week</span><span>state</span></div>
            {rows.length === 0 && <p className="py-6 font-jmono text-xs text-mute2">{busy ? t("writing…", "schreibe…") : t("empty — fire the requests", "leer — sende die Requests")}</p>}
            {rows.map((r) => (
              <motion.div key={`${run}-${r.id}`} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}
                className={`grid grid-cols-3 border-b border-line py-3 font-jmono text-xs ${r.dup ? "text-red-400" : "text-cream"}`}>
                <span>{r.id}</span><span>KW 52</span><span>{r.dup ? "DUPLICATE" : "ok"}</span>
              </motion.div>
            ))}
            {rows.length > 0 && (
              <p data-testid="race-result" className={`mt-4 font-jmono text-xs ${fixed ? "text-emerald-400" : "text-red-400"}`}>
                {fixed ? t("✓ one plan per week — guaranteed by code and database", "✓ ein Plan pro Woche — garantiert durch Code und Datenbank") : t("✗ two plans for the same week", "✗ zwei Pläne für dieselbe Woche")}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
