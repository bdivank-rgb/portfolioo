import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { GitCommitHorizontal, ArrowUpRight } from "lucide-react";
import { ContributionGrid } from "./ContributionGrid";
import { useLang } from "./lang";

const REPOS = { backend: "bdivank-rgb/wg-putzplan", frontend: "bdivank-rgb/wg-putzplan-frontend" };

const loadCommits = async () => {
  const parts = await Promise.all(Object.entries(REPOS).map(async ([repo, path]) => {
    const r = await fetch(`https://api.github.com/repos/${path}/commits?per_page=100`, { headers: { Accept: "application/vnd.github+json" } });
    if (!r.ok) throw new Error(`GitHub ${r.status}`);
    return (await r.json()).map((c) => ({ sha: c.sha.slice(0, 7), message: c.commit.message.split("\n")[0], date: c.commit.author.date, url: c.html_url, repo }));
  }));
  return parts.flat().sort((a, b) => (a.date < b.date ? 1 : -1));
};

const ago = (iso, de) => {
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  if (s < 3600) return de ? `vor ${Math.max(1, Math.round(s / 60))} Min.` : `${Math.max(1, Math.round(s / 60))}m ago`;
  if (s < 86400) return de ? `vor ${Math.round(s / 3600)} Std.` : `${Math.round(s / 3600)}h ago`;
  return de ? `vor ${Math.round(s / 86400)} T.` : `${Math.round(s / 86400)}d ago`;
};

export const CommitLog = () => {
  const [commits, setCommits] = useState(null);
  const { lang, t } = useLang();

  useEffect(() => {
    let live = true;
    loadCommits()
      .then((list) => { if (live) setCommits(list); })
      .catch(() => { if (live) setCommits([]); });
    return () => { live = false; };
  }, []);

  return (
    <div data-testid="commit-log" className="flex h-full flex-col rounded-3xl border border-line bg-panel">
      <div className="flex items-center justify-between border-b border-line p-5">
        <div>
          <p className="font-jmono text-xs uppercase text-saffron">git log · backend + frontend</p>
          <p className="mt-1 text-lg text-cream">{t("Every push, live from GitHub", "Jeder Push, live von GitHub")}</p>
        </div>
        <span data-testid="commit-count" className="rounded-full border border-line px-3 py-1 font-jmono text-xs text-mute2">{commits ? `${commits.length} commits` : t("loading…", "lädt…")}</span>
      </div>
      {commits?.length > 0 && <ContributionGrid commits={commits} />}
      <div data-lenis-prevent className="relative max-h-[460px] flex-1 overflow-y-auto p-5">
        <span className="absolute bottom-5 left-[29px] top-5 w-px bg-line" />
        {commits?.length === 0 && <p className="font-jmono text-xs text-mute2">{t("Couldn't reach GitHub right now — see the repo directly.", "GitHub ist gerade nicht erreichbar — schau direkt ins Repo.")}</p>}
        {(commits ?? []).map((c, i) => (
          <motion.a key={`${c.repo}-${c.sha}`} href={c.url} target="_blank" rel="noreferrer" data-testid={`commit-${c.sha}`}
            initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ delay: Math.min(i, 8) * 0.04 }}
            className="group relative flex gap-4 rounded-xl py-3 pr-2 transition-colors hover:bg-white/[0.03]">
            <span className={`relative z-10 mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border ${i === 0 ? "border-saffron bg-saffron text-void" : "border-line bg-panel text-mute2"}`}>
              <GitCommitHorizontal size={12} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm text-cream transition-colors group-hover:text-saffron">{c.message}</p>
              <p className="mt-1 font-jmono text-[11px] text-mute2"><span className={c.repo === "frontend" ? "text-cream/80" : "text-saffron"}>{c.repo}</span> · {c.sha} · {ago(c.date, lang === "de")}</p>
            </div>
            <ArrowUpRight size={14} className="mt-1 shrink-0 text-mute2 opacity-0 transition-opacity group-hover:opacity-100" />
          </motion.a>
        ))}
      </div>
    </div>
  );
};
