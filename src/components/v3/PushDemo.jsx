import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarClock, House } from "lucide-react";
import { useLang } from "./lang";

const SCHEDULE = [
  { cron: "0 0 8 * * MON", when: "Mon 08:00", whenDe: "Mo 08:00", who: "everyone: new chore of the week", whoDe: "alle: neue Aufgabe der Woche", clock: "08:00", day: "Monday", dayDe: "Montag", text: "New week! Your chore: Kitchen", textDe: "Neue Woche! Deine Aufgabe: Küche" },
  { cron: "0 0 8 * * WED", when: "Wed 08:00", whenDe: "Mi 08:00", who: "everyone: \"well done\" or a reminder", whoDe: "alle: „Gut gemacht“ oder eine Erinnerung", clock: "08:00", day: "Wednesday", dayDe: "Mittwoch", text: "Well done! Trash is finished", textDe: "Gut gemacht! Müll ist erledigt" },
  { cron: "0 0 10 * * SUN", when: "Sun 10:00", whenDe: "So 10:00", who: "only people with open chores", whoDe: "nur wer noch offene Aufgaben hat", clock: "10:00", day: "Sunday", dayDe: "Sonntag", text: "Last reminder: Bathroom is still open, the week ends today!", textDe: "Letzte Erinnerung: Bad ist noch offen, die Woche endet heute!" },
  { cron: "0 0 19 * * SUN", when: "Sun 19:00", whenDe: "So 19:00", who: "everyone: summary with names", whoDe: "alle: Zusammenfassung mit Namen", clock: "19:00", day: "Sunday", dayDe: "Sonntag", text: "Still open this week: Ben (Bathroom)", textDe: "Diese Woche noch offen: Ben (Bad)" },
];

const Notif = ({ s }) => {
  const { t } = useLang();
  return (
  <motion.div layout initial={{ y: -30, opacity: 0, scale: 0.96 }} animate={{ y: 0, opacity: 1, scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 24 }}
    className="flex gap-3 rounded-2xl border border-line bg-panel/90 p-3 backdrop-blur">
    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-void text-cream"><House size={15} /></span>
    <div className="min-w-0 flex-1">
      <p className="flex justify-between gap-2 text-xs font-semibold text-cream">WG Putzplan <span className="font-normal text-mute2">{t(s.when, s.whenDe)}</span></p>
      <p className="mt-0.5 text-[13px] leading-snug text-cream/90">{t(s.text, s.textDe)}</p>
    </div>
  </motion.div>
  );
};

export const PushDemo = () => {
  const [fixed, setFixed] = useState(false);
  const [run, setRun] = useState(0);
  const [step, setStep] = useState(-1);
  const { t } = useLang();

  useEffect(() => {
    if (!run) return undefined;
    setStep(-1);
    const ts = [0, 1, 2, 3, 4].map((i) => setTimeout(() => setStep(i), 450 + i * 750));
    return () => ts.forEach(clearTimeout);
  }, [run]);

  const toggle = (v) => { setFixed(v); setRun(0); setStep(-1); };
  const finished = step === 4;
  const cur = SCHEDULE[Math.min(Math.max(step, 0), 3)];
  const shown = fixed ? SCHEDULE.slice(0, Math.min(step + 1, 4)) : [];

  return (
    <div data-testid="push-demo" className="rounded-3xl border border-line bg-panel p-5 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-jmono text-xs uppercase text-saffron">{t("The problem my flatmates had", "Das Problem meiner Mitbewohner")}</p>
          <p className="mt-1 max-w-xl text-lg text-cream">{t("They didn't dislike the app — they forgot it.", "Sie mochten die App — aber sie haben sie vergessen.")}</p>
        </div>
        <div className="flex rounded-xl border border-line p-1 font-jmono text-xs">
          <button data-testid="push-toggle-before" onClick={() => toggle(false)} className={`rounded-lg px-3 py-2 transition-colors ${!fixed ? "bg-red-500/90 text-void" : "text-mute2"}`}>{t("before", "vorher")}</button>
          <button data-testid="push-toggle-after" onClick={() => toggle(true)} className={`rounded-lg px-3 py-2 transition-colors ${fixed ? "bg-emerald-400 text-void" : "text-mute2"}`}>{t("after: web push", "nachher: Web-Push")}</button>
        </div>
      </div>
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div data-testid="push-phone" className="mx-auto min-h-[420px] max-w-[360px] rounded-[36px] border border-line bg-void p-4">
            <div className="mx-auto h-1.5 w-16 rounded-full bg-cream/15" />
            <p className="xw mt-5 text-center font-arch text-5xl font-black text-cream">{step < 0 ? "07:59" : finished ? "19:00" : cur.clock}</p>
            <p className="text-center text-sm text-mute2">{step < 0 ? t("Monday", "Montag") : finished ? t("Sunday", "Sonntag") : t(cur.day, cur.dayDe)}</p>
            <div className="mt-5 space-y-2">
              <AnimatePresence>{shown.map((s) => <Notif key={s.cron} s={s} />)}</AnimatePresence>
              {!fixed && step >= 0 && <p className="pt-10 text-center font-jmono text-xs text-mute2">{t("no notifications · the app is just a forgotten browser tab", "keine Benachrichtigungen · die App ist nur ein vergessener Browser-Tab")}</p>}
            </div>
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <button data-testid="push-fire-button" onClick={() => setRun((v) => v + 1)}
              className="inline-flex items-center gap-2 rounded-xl bg-cream px-5 py-3 font-jmono text-xs font-medium text-void transition-transform hover:scale-[1.03]">
              <CalendarClock size={14} /> {t("Play one week", "Eine Woche abspielen")}
            </button>
          </div>
        </div>
        <div className="space-y-4 lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-line bg-void">
            <p className="border-b border-line px-5 py-3 font-jmono text-xs text-mute2">{fixed ? "@Scheduled · Spring cron" : t("no scheduler", "kein Scheduler")}</p>
            {SCHEDULE.map((s, i) => {
              const live = fixed && step >= i;
              return (
                <div key={s.cron} className={`border-b border-line px-5 py-3 transition-colors last:border-0 ${live ? "bg-saffron/10" : ""} ${fixed ? "" : "opacity-40"}`}>
                  <p className={`font-jmono text-sm ${live ? "text-saffron" : "text-emerald-400/80"}`}>{s.cron}</p>
                  <p className="mt-0.5 text-sm text-cream">{t(s.when, s.whenDe)} · {t(s.who, s.whoDe)}</p>
                </div>
              );
            })}
          </div>
          <div className="rounded-2xl border border-line bg-void p-5">
            <p className="font-jmono text-xs text-mute2">{t("this week · chores done", "diese Woche · erledigt")}</p>
            <p data-testid="push-result" className={`xw mt-2 font-arch text-5xl font-black ${!finished ? "text-mute2" : fixed ? "text-emerald-400" : "text-red-400"}`}>{!finished ? "–/3" : fixed ? "3/3" : "0/3"}</p>
            <p className="mt-2 font-jmono text-xs text-mute2">
              {!finished ? (run ? t("the week is running…", "die Woche läuft…") : t("press “Play one week”", "drücke „Eine Woche abspielen“")) : fixed ? t("✓ reminders on iPhone via the Home Screen — chores get done", "✓ Erinnerungen aufs iPhone über den Home-Bildschirm — Aufgaben werden erledigt") : t("✗ nobody was reminded — chores forgotten", "✗ niemand wurde erinnert — Aufgaben vergessen")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
