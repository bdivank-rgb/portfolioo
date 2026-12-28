import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, RotateCw } from "lucide-react";
import { useLang } from "../v3/lang";

const TASKS = [["Kitchen", "Küche"], ["Bathroom", "Bad"], ["Trash", "Müll"], ["Floors", "Böden"]];
const MATES = ["A", "B", "C", "D"];

export const RotationDemo = () => {
  const [week, setWeek] = useState(52);
  const shift = week % MATES.length;
  const { t } = useLang();

  return (
    <div data-testid="rotation-demo" className="rounded-2xl bg-cream p-5 text-void shadow-[10px_10px_0_0_rgb(var(--c-accent))] md:p-7">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-gmono text-xs uppercase tracking-[0.14em] text-void/70">{t("Live demo · try it", "Live-Demo · ausprobieren")}</p>
          <p data-testid="rotation-week" className="mt-1 font-grotesk text-2xl font-medium tracking-[-0.02em]">KW {((week - 1) % 52) + 1}</p>
        </div>
        <div className="flex gap-2">
          <button data-testid="rotation-prev" onClick={() => setWeek((w) => Math.max(1, w - 1))} aria-label="Previous week"
            className="grid h-10 w-10 place-items-center rounded-lg border border-void transition-colors hover:bg-void hover:text-cream"><ChevronLeft size={16} /></button>
          <button data-testid="rotation-next" onClick={() => setWeek((w) => w + 1)} aria-label="Next week"
            className="grid h-10 w-10 place-items-center rounded-lg bg-void text-cream transition-colors hover:bg-saffron hover:text-void"><ChevronRight size={16} /></button>
        </div>
      </div>
      <div className="mt-6 divide-y divide-void/15 border-y border-void/15">
        {TASKS.map(([en, de], i) => {
          const mate = MATES[(i + shift) % MATES.length];
          return (
            <div key={en} className="flex items-center justify-between py-3">
              <span className="font-grotesk text-base">{t(en, de)}</span>
              <motion.span key={`${en}-${mate}`} initial={{ y: -12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.35 }}
                className={`grid h-8 w-8 place-items-center rounded-md font-gmono text-sm ${mate === "A" ? "bg-saffron text-void" : "bg-void text-cream"}`}>
                {mate}
              </motion.span>
            </div>
          );
        })}
      </div>
      <p className="mt-4 flex items-center gap-2 font-gmono text-xs text-void/70"><RotateCw size={12} /> {t("Tasks rotate automatically every week.", "Aufgaben rotieren jede Woche automatisch.")}</p>
    </div>
  );
};
