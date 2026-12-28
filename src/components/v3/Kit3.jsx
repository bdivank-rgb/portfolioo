import { motion } from "framer-motion";

export const EASE = [0.22, 1, 0.36, 1];

export const Rise = ({ children, delay = 0, y = 30, className = "" }) => (
  <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.9, delay, ease: EASE }}>
    {children}
  </motion.div>
);

export const Title = ({ path, children, accent, note }) => (
  <motion.div className="mb-14 md:mb-20" initial="h" whileInView="s" viewport={{ once: true, amount: 0.1 }}>
    <div className="flex flex-wrap items-center gap-3 font-jmono text-xs text-mute2">
      <span className="rounded bg-saffron px-1.5 py-0.5 font-medium text-void">GET</span>
      <span className="text-cream">{path}</span>
      <span className="h-px w-10 bg-line" />
      <span className="text-emerald-400">200 OK</span>
    </div>
    <h2 className="mt-6 overflow-hidden">
      <motion.span variants={{ h: { y: "105%" }, s: { y: 0 } }} transition={{ duration: 1, ease: EASE }}
        className="xw block font-arch text-4xl font-black uppercase leading-[0.9] tracking-[-0.02em] text-cream sm:text-6xl lg:text-7xl">
        {children} {accent && <span className="font-iserif font-normal normal-case italic tracking-normal text-saffron" style={{ fontStretch: "100%" }}>{accent}</span>}
      </motion.span>
    </h2>
    {note && <p className="mt-5 max-w-lg font-jmono text-xs leading-relaxed text-mute2">{note}</p>}
  </motion.div>
);

export const Wrap = ({ id, children, className = "" }) => (
  <section id={id} className={`relative mx-auto max-w-[1400px] px-5 py-28 md:px-10 md:py-40 ${className}`}>{children}</section>
);
