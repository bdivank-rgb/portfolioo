import { useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { AnimatePresence } from "framer-motion";
import "@/App.css";
import { Toaster } from "./components/ui/sonner";
import { Boot3 } from "./components/v3/Boot3";
import { Nav3 } from "./components/v3/Nav3";
import { Hero3 } from "./components/v3/Hero3";
import { Marquee3 } from "./components/v3/Marquee3";
import { Manifesto } from "./components/v3/Manifesto";
import { Journey } from "./components/v3/Journey";
import { DepGraph } from "./components/v3/DepGraph";
import { Receipts } from "./components/v3/Receipts";
import { Work3 } from "./components/v3/Work3";
import { Numbers } from "./components/v3/Numbers";
import { Contact3 } from "./components/v3/Contact3";
import { Footer3 } from "./components/v3/Footer3";
import { ThemeProvider } from "./components/v3/theme";
import { LangProvider } from "./components/v3/lang";
import { Legal } from "./components/v3/Legal";

const LEGAL_PATHS = ["/privacy", "/datenschutz", "/impressum"];

function App() {
  if (LEGAL_PATHS.includes(window.location.pathname.replace(/\/$/, ""))) {
    return <ThemeProvider><LangProvider><Legal /></LangProvider></ThemeProvider>;
  }
  return <Portfolio />;
}

function Portfolio() {
  const [intro, setIntro] = useState(true);
  const lenis = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const l = new Lenis({ duration: 1.2, smoothWheel: true });
    lenis.current = l;
    let id;
    const raf = (t) => { l.raf(t); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); l.destroy(); };
  }, []);

  const go = useCallback((id) => {
    const el = id === "top" ? 0 : document.getElementById(id);
    if (lenis.current) lenis.current.scrollTo(el, { offset: -20 });
    else if (el) el.scrollIntoView({ behavior: "smooth" });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const done = useCallback(() => setIntro(false), []);

  return (
    <ThemeProvider>
    <LangProvider>
    <div className="grain min-h-screen bg-void font-sans text-cream transition-colors duration-500">
      <AnimatePresence>{intro && <Boot3 onDone={done} />}</AnimatePresence>
      <Nav3 go={go} />
      <main className="overflow-x-clip">
        <Hero3 go={go} />
        <Marquee3 />
        <Manifesto />
        <Journey />
        <DepGraph />
        <Receipts />
        <Work3 />
        <Numbers />
        <Contact3 />
      </main>
      <Footer3 go={go} />
      <Toaster position="bottom-right" toastOptions={{ style: { background: "rgb(var(--c-panel))", color: "rgb(var(--c-text))", border: "1px solid rgb(var(--c-accent))" } }} />
    </div>
    </LangProvider>
    </ThemeProvider>
  );
}

export default App;
