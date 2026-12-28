import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { EASE } from "./Kit3";

const CMD = "curl -X GET /api/divank";
const OUT = ["HTTP/1.1 200 OK", "content-type: application/human", "{ \"name\": \"Divank Bhardwaj\", \"status\": \"building\" }"];

export const Boot3 = ({ onDone }) => {
  const [typed, setTyped] = useState(0);
  const [lines, setLines] = useState(0);

  useEffect(() => {
    if (typed < CMD.length) {
      const t = setTimeout(() => setTyped((v) => v + 1), 38);
      return () => clearTimeout(t);
    }
    if (lines < OUT.length) {
      const t = setTimeout(() => setLines((v) => v + 1), 220);
      return () => clearTimeout(t);
    }
    const t = setTimeout(onDone, 450);
    return () => clearTimeout(t);
  }, [typed, lines, onDone]);

  return (
    <motion.div data-testid="intro-loader-screen" onClick={onDone} className="fixed inset-0 z-[100] cursor-pointer"
      exit={{ opacity: 1 }} transition={{ duration: 0.9 }}>
      <motion.div className="absolute inset-x-0 top-0 h-1/2 bg-void" exit={{ y: "-100%" }} transition={{ duration: 0.9, ease: EASE }} />
      <motion.div className="absolute inset-x-0 bottom-0 h-1/2 bg-void" exit={{ y: "100%" }} transition={{ duration: 0.9, ease: EASE }} />
      <motion.div exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="absolute inset-0 flex items-center justify-center px-6">
        <div className="w-full max-w-xl font-jmono text-sm leading-7 text-cream md:text-base">
          <p><span className="text-saffron">$</span> {CMD.slice(0, typed)}<span className="ml-0.5 inline-block h-4 w-2 animate-pulse bg-saffron align-middle" /></p>
          {OUT.slice(0, lines).map((l, i) => (
            <motion.p key={l} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className={i === 0 ? "text-emerald-400" : "text-mute2"}>{l}</motion.p>
          ))}
        </div>
        <p className="absolute bottom-6 left-1/2 -translate-x-1/2 font-jmono text-xs text-mute2">click to skip</p>
      </motion.div>
    </motion.div>
  );
};
