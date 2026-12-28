import { useEffect, useState } from "react";
import { CheckCircle2, CircleDashed, ArrowUpRight } from "lucide-react";
import { useLang } from "./lang";

const REPOS = { backend: "bdivank-rgb/wg-putzplan", frontend: "bdivank-rgb/wg-putzplan-frontend" };

const loadIssues = async () => {
  const out = { open: [], closed: [] };
  for (const [repo, path] of Object.entries(REPOS)) {
    const r = await fetch(`https://api.github.com/repos/${path}/issues?state=all&per_page=50`, { headers: { Accept: "application/vnd.github+json" } });
    if (!r.ok) throw new Error(`GitHub ${r.status}`);
    for (const i of await r.json()) {
      if (i.pull_request) continue;
      out[i.state].push({ title: i.title, url: i.html_url, repo, labels: (i.labels || []).map((l) => l.name), updated: i.closed_at || i.updated_at });
    }
  }
  out.open.sort((a, b) => (a.updated < b.updated ? 1 : -1));
  out.closed.sort((a, b) => (a.updated < b.updated ? 1 : -1));
  out.closed = out.closed.slice(0, 6);
  return out;
};

const SHIPPED = [
  { date: "26.12.", title: { en: "Weekly push reminders", de: "Wöchentliche Push-Erinnerungen" }, detail: { en: "Push scheduler + sendToFlatmate — everyone gets nudged about their chore.", de: "Push-Scheduler + sendToFlatmate — jeder wird an seine Aufgabe erinnert." } },
  { date: "26.12.", title: { en: "Join a WG by invite code", de: "Per Einladungscode einer WG beitreten" }, detail: { en: "Look up a household straight from its invite code.", de: "Haushalt direkt über den Einladungscode finden." } },
  { date: "24.12.", title: { en: "Web push notifications", de: "Web-Push-Benachrichtigungen" }, detail: { en: "PushSubscription entity, PushService, subscribe endpoint, VAPID sender.", de: "PushSubscription-Entity, PushService, Subscribe-Endpoint, VAPID-Sender." } },
  { date: "15.12.", title: { en: "No more duplicate plans", de: "Keine doppelten Pläne mehr" }, detail: { en: "synchronized getPlan + unique constraint per household, week and task.", de: "synchronized getPlan + Unique-Constraint pro Haushalt, Woche und Aufgabe." } },
  { date: "14.12.", title: { en: "Edit week", de: "Woche bearbeiten" }, detail: { en: "Set who does what — the rotation continues from that week.", de: "Festlegen, wer was macht — die Rotation läuft ab dieser Woche weiter." } },
];

const NEXT = [
  { title: { en: "Unit tests", de: "Unit-Tests" }, detail: { en: "Rotation logic covered with JUnit 5 + Mockito.", de: "Rotationslogik mit JUnit 5 + Mockito abgedeckt." } },
  { title: "Docker", detail: { en: "Containerise the Spring Boot backend for reproducible builds and deploys.", de: "Spring-Boot-Backend containerisieren für reproduzierbare Builds und Deployments." } },
  { title: { en: "Proper login", de: "Richtiger Login" }, detail: { en: "Real accounts for every flatmate.", de: "Echte Konten für jeden Mitbewohner." } },
];

export const Roadmap = () => {
  const [issues, setIssues] = useState({ open: [], closed: [] });
  useEffect(() => {
    let live = true;
    loadIssues()
      .then((d) => { if (live) setIssues(d); })
      .catch(() => {});
    return () => { live = false; };
  }, []);
  const { t, L } = useLang();
  const synced = issues.open.length > 0;
  const next = synced ? issues.open.map((i) => ({ title: i.title, detail: `${i.repo}${i.labels.length ? ` · ${i.labels.join(", ")}` : ""}`, url: i.url })) : NEXT.map((n) => ({ title: L(n.title), detail: L(n.detail) }));
  const shipped = [...issues.closed.map((i) => ({ date: new Date(i.updated).toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit" }), title: i.title, detail: `${t("Closed issue", "Geschlossenes Issue")} · ${i.repo}`, url: i.url })), ...SHIPPED.map((s) => ({ date: s.date, title: L(s.title), detail: L(s.detail) }))].slice(0, 6);

  return (
  <div data-testid="project-roadmap" className="flex h-full flex-col gap-4">
    <div className="rounded-3xl border border-line bg-panel p-5">
      <p className="font-jmono text-xs uppercase text-saffron">{t("Recently shipped", "Kürzlich veröffentlicht")}</p>
      <ul className="mt-4 space-y-4">
        {shipped.map((s) => (
          <li key={s.title} className="flex gap-3">
            <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-400" />
            <div>
              <p className="text-sm text-cream">{s.title} <span className="font-jmono text-[11px] text-mute2">· {s.date}</span></p>
              <p className="mt-0.5 text-xs leading-relaxed text-mute2">{s.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
    <div className="rounded-3xl border border-dashed border-saffron/60 p-5">
      <div className="flex items-center justify-between">
        <p className="font-jmono text-xs uppercase text-saffron">{t("Up next", "Als Nächstes")}</p>
        {synced && <span data-testid="roadmap-synced" className="font-jmono text-[11px] text-mute2">{t("synced from GitHub issues", "aus GitHub-Issues synchronisiert")}</span>}
      </div>
      <ul className="mt-4 space-y-4">
        {next.map((s) => (
          <li key={s.title} data-testid={`roadmap-next-${String(s.title).toLowerCase().replace(/\W+/g, "-").slice(0, 40)}`} className="flex gap-3">
            <CircleDashed size={16} className="mt-0.5 shrink-0 animate-[spin_6s_linear_infinite] text-saffron" />
            <div>
              <p className="text-sm text-cream">{s.url ? <a href={s.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-saffron">{s.title}<ArrowUpRight size={12} /></a> : s.title}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-mute2">{s.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </div>
  );
};
