import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Zap, Database } from "lucide-react";
import { useLang } from "./lang";

// Mirrors the real bug and fix in bdivank-rgb/wg-putzplan (commit 41c1ead):
// two flatmates open the app at the same moment in a new week, both requests see
// "no plan yet" and both create it -> every chore is planned twice.
const CODE = {
  off: [
    "// PlanService.java — before",
    "public List<PlanEntryDto> getPlan(...) {",
    "  var plan = assignmentRepository",
    "      .findByWeekStartAndHouseholdId(weekStart, householdId);",
    "  if (plan.isEmpty()) {",
    "    // create + save one Assignment per chore",
    "  }",
    "}",
  ],
  on: [
    "// PlanService.java — after",
    "public synchronized List<PlanEntryDto> getPlan(...) {",
    "  // only one request at a time may check + create",
    "}",
    "",
    "// Assignment.java — the database guarantees it too",
    "@UniqueConstraint(columnNames =",
    "    {\"household_id\", \"week_start\", \"task_id\"})",
  ],
};

const PLAN = [
  { task: "Bathroom", mate: "Divank" },
  { task: "Kitchen", mate: "Flatmate 2" },
];

export const RaceDemo = () => {
  const [fixed, setFixed] = useState(false);
  const [run, setRun] = useState(0);
  const [rows, setRows] = useState([]);
  const [busy, setBusy] = useState(false);
  const { t } = useLang();

  useEffect(() => {
    if (!run) return undefined;
    setBusy(true);
    const timer = setTimeout(() => {
      const first = PLAN.map((p, i) => ({ id: i + 1, ...p, dup: false }));
      const second = PLAN.map((p, i) => ({ id: i + 3, ...p, dup: true }));
      setRows(fixed ? first : [...first, ...second]);
      setBusy(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, [run, fixed]);

  const toggle = (v) => { setFixed(v); setRows([]); setRun(0); };
  const lanes = [t("flatmate A opens the app", "Mitbewohner A öffnet die App"), t("flatmate B opens the app", "Mitbewohner B öffnet die App")];

  return (
    <div data-testid="race-demo" className="rounded-3xl border border-line bg-panel p-5 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-jmono text-xs uppercase text-saffron">{t("The bug I'm proud of", "Der Bug, auf den ich stolz bin")}</p>
          <p className="mt-1 text-lg text-cream">{t("Two flatmates open the app at the same moment → every chore planned twice.", "Zwei Mitbewohner öffnen die App im selben Moment → jede Aufgabe doppelt geplant.")}</p>
        </div>
        <div className="flex rounded-xl border border-line p-1 font-jmono text-xs">
          <button data-testid="race-toggle-before" onClick={() => toggle(false)} className={`rounded-lg px-3 py-2 transition-colors ${!fixed ? "bg-red-500/90 text-void" : "text-mute2"}`}>{t("before", "vorher")}</button>
          <button data-testid="race-toggle-after" onClick={() => toggle(true)} className={`rounded-lg px-3 py-2 transition-colors ${fixed ? "bg-emerald-400 text-void" : "text-mute2"}`}>{t("after fix", "nach dem Fix")}</button>
        </div>
      </div>
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          {lanes.map((label, i) => (
            <div key={label} className="relative h-14 rounded-xl border border-line">
              <span className="absolute left-3 top-2 font-jmono text-[11px] text-mute2">{label}</span>
              {run > 0 && (
                <motion.span key={`${run}-${i}`} initial={{ left: "12%", opacity: 0 }} animate={{ left: "62%", opacity: [0, 1, 1, 0] }} transition={{ duration: 1.1, ease: "easeIn", delay: i * 0.04 }}
                  className="absolute bottom-2 rounded-md bg-saffron px-2 py-0.5 font-jmono text-[11px] text-void">GET /api/plan</motion.span>
              )}
              {run > 0 && !busy && (
                <span className={`absolute right-3 top-1/2 -translate-y-1/2 font-jmono text-[11px] ${i === 0 ? "text-cream" : fixed ? "text-emerald-400" : "text-red-400"}`}>
                  {i === 0 ? t("200 · plan created", "200 · Plan erstellt") : fixed ? t("200 · plan already exists", "200 · Plan existiert schon") : t("200 · created again ?!", "200 · nochmal erstellt ?!")}
                </span>
              )}
            </div>
          ))}
          <button data-testid="race-fire-button" disabled={busy} onClick={() => setRun((v) => v + 1)}
            className="inline-flex items-center gap-2 rounded-xl bg-cream px-5 py-3 font-jmono text-xs font-medium text-void transition-transform hover:scale-[1.03] disabled:opacity-50">
            <Zap size={14} /> {t("Open the app twice at once", "App zweimal gleichzeitig öffnen")}
          </button>
          <pre className="overflow-x-auto rounded-xl bg-void p-4 font-jmono text-[12px] leading-6 text-mute2">
            {CODE[fixed ? "on" : "off"].map((l, i) => <div key={i} className={l.trim().startsWith("//") ? "text-mute2" : "text-cream"}>{l || "\u00a0"}</div>)}
          </pre>
        </div>
        <div className="lg:col-span-5">
          <div className="h-full rounded-2xl border border-line bg-void p-5">
            <p className="flex items-center gap-2 font-jmono text-xs text-mute2"><Database size={14} /> mysql › assignment</p>
            <div className="mt-4 grid grid-cols-4 border-b border-line pb-2 font-jmono text-[11px] uppercase text-mute2"><span>id</span><span>task</span><span>flatmate</span><span>state</span></div>
            {rows.length === 0 && <p className="py-6 font-jmono text-xs text-mute2">{busy ? t("writing…", "schreibe…") : t("new week, no plan yet — open the app", "neue Woche, noch kein Plan — öffne die App")}</p>}
            {rows.map((r) => (
              <motion.div key={`${run}-${r.id}`} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: r.dup ? 0.15 : 0 }}
                className={`grid grid-cols-4 border-b border-line py-3 font-jmono text-xs ${r.dup ? "text-red-400" : "text-cream"}`}>
                <span>{r.id}</span><span>{r.task}</span><span className="truncate pr-2">{r.mate}</span><span>{r.dup ? "DUPLICATE" : "ok"}</span>
              </motion.div>
            ))}
            {rows.length > 0 && (
              <p data-testid="race-result" className={`mt-4 font-jmono text-xs ${fixed ? "text-emerald-400" : "text-red-400"}`}>
                {fixed ? t("✓ each chore once per week — guaranteed by code and database", "✓ jede Aufgabe einmal pro Woche — garantiert durch Code und Datenbank") : t("✗ every chore twice in the same week", "✗ jede Aufgabe doppelt in derselben Woche")}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
