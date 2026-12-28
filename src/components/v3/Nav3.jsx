import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Logo3 } from "./Logo3";
import { LangSwitch, useLang } from "./lang";

const LINKS = ["about", "journey", "stack", "experience", "work", "contact"];

export const Nav3 = ({ go }) => {
  const [open, setOpen] = useState(false);
  const { t } = useLang();
  const nav = (id) => { setOpen(false); go(id); };

  return (
    <header data-testid="navbar-main" className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between rounded-2xl border border-line bg-void/70 px-3 py-2.5 backdrop-blur-xl">
        <button data-testid="navbar-brand-logo" onClick={() => nav("top")} className="flex items-center gap-3">
          <Logo3 size={32} />
          <span className="hidden font-jmono text-xs text-cream sm:block">divank<span className="text-saffron">.</span>bhardwaj</span>
        </button>
        <nav className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <button key={l} data-testid={`nav-link-${l}`} onClick={() => nav(l)}
              className="rounded-lg px-3 py-1.5 font-jmono text-xs text-mute2 transition-colors duration-200 hover:bg-white/5 hover:text-cream">
              /{l}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <LangSwitch />
          <button data-testid="nav-cta-hire" onClick={() => nav("contact")}
            className="hidden rounded-xl bg-saffron px-4 py-2 font-jmono text-xs font-medium text-void transition-transform duration-300 hover:scale-[1.05] xl:block">
            POST /hire
          </button>
          <button data-testid="nav-mobile-toggle" onClick={() => setOpen(!open)} className="rounded-xl border border-line px-3 py-2 font-jmono text-xs text-cream lg:hidden">
            {open ? t("close", "schließen") : t("menu", "Menü")}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav data-testid="nav-mobile-menu" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}
            className="mx-auto mt-2 max-w-[1400px] rounded-2xl border border-line bg-void/95 p-3 backdrop-blur-xl lg:hidden">
            {LINKS.map((l, i) => (
              <button key={l} data-testid={`nav-mobile-link-${l}`} onClick={() => nav(l)}
                className="flex w-full items-baseline justify-between border-b border-line px-2 py-4 last:border-0">
                <span className="xw font-arch text-2xl font-black uppercase text-cream">{l}</span>
                <span className="font-jmono text-xs text-mute2">0{i + 1}</span>
              </button>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
