import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { Wrap, Title } from "./Kit3";
import { useLang } from "./lang";

const NODES = [
  { label: "Java", kind: "lang" }, { label: "Spring Boot", kind: "fw" }, { label: "Spring Data JPA", kind: "fw" },
  { label: "Hibernate", kind: "fw" }, { label: "MySQL", kind: "data" }, { label: "SQL", kind: "lang" },
  { label: "REST APIs", kind: "data" }, { label: "Git", kind: "tool" }, { label: "GitHub", kind: "tool" },
  { label: "IntelliJ IDEA", kind: "tool" }, { label: "English C1", kind: "human" }, { label: "German C1", kind: "human" },
];
const STYLE = {
  lang: "bg-saffron text-void border-saffron",
  fw: "bg-cream text-void border-cream",
  data: "bg-void text-cream border-cream",
  tool: "bg-void text-mute2 border-line",
  human: "bg-void text-saffron border-saffron border-dashed",
};
const LEGEND = [["lang", "Languages", "Programmiersprachen"], ["fw", "Frameworks", "Frameworks"], ["data", "Data & APIs", "Daten & APIs"], ["tool", "Tooling", "Werkzeuge"], ["human", "Human languages", "Sprachen"]];

const Node = ({ n, pos, cx, cy, box, active, setActive }) => {
  const x = useMotionValue(pos.x);
  const y = useMotionValue(pos.y);
  useEffect(() => { x.set(pos.x); y.set(pos.y); }, [pos.x, pos.y, x, y]);
  const midX = useTransform([x, cx], ([a, b]) => (a + b) / 2);
  const midY = useTransform([y, cy], ([a, b]) => (a + b) / 2);
  const lit = active === n.label;

  return (
    <>
      <svg className="pointer-events-none absolute inset-0 h-full w-full">
        <motion.line x1={cx} y1={cy} x2={x} y2={y} style={{ stroke: lit ? "rgb(var(--c-accent))" : "rgb(var(--c-text) / 0.16)" }} strokeWidth={lit ? 2 : 1} strokeDasharray={n.kind === "human" ? "4 6" : "0"} />
        <motion.circle cx={midX} cy={midY} r="2.5" style={{ fill: lit ? "rgb(var(--c-accent))" : "rgb(var(--c-text) / 0.35)" }} />
      </svg>
      <motion.button drag dragConstraints={box} dragMomentum={false} dragElastic={0.1} style={{ x, y }}
        onHoverStart={() => setActive(n.label)} onHoverEnd={() => setActive(null)} onTapStart={() => setActive(n.label)}
        whileHover={{ scale: 1.12 }} whileTap={{ scale: 0.95, cursor: "grabbing" }}
        data-testid={`skill-node-${n.label.toLowerCase().replace(/\W+/g, "-")}`}
        className="absolute left-0 top-0 cursor-grab">
        <span className={`block -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border px-3.5 py-2 font-jmono text-xs md:text-sm ${STYLE[n.kind]} ${lit ? "shadow-[0_0_30px_rgb(var(--c-accent)_/_0.6)]" : ""}`}>
          {n.label}
        </span>
      </motion.button>
    </>
  );
};

export const DepGraph = () => {
  const box = useRef(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [active, setActive] = useState(null);
  const cx = useMotionValue(0);
  const cy = useMotionValue(0);
  const { t } = useLang();

  useEffect(() => {
    const el = box.current;
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  useEffect(() => { cx.set(size.w / 2); cy.set(size.w < 640 ? 95 : size.h / 2); }, [size, cx, cy]);

  const mobile = size.w < 640;
  const rx = size.w / 2 - 110;
  const ry = size.h / 2 - 40;
  const pos = NODES.map((_, i) => {
    if (mobile) return { x: size.w * (i % 2 ? 0.73 : 0.27), y: 210 + Math.floor(i / 2) * 72 };
    const a = (i / NODES.length) * Math.PI * 2 - Math.PI / 2;
    return { x: size.w / 2 + Math.cos(a) * rx, y: size.h / 2 + Math.sin(a) * ry };
  });

  return (
    <Wrap id="stack">
      <Title path="/stack" accent={t("drag it.", "zieh dran.")} note={t("This is my dependency graph. Every node is draggable — hover or tap one to trace it back to the core.", "Das ist mein Abhängigkeitsgraph. Jeder Knoten ist verschiebbar — fahr drüber oder tippe darauf, um ihn zum Kern zurückzuverfolgen.")}>{t("The toolkit —", "Der Werkzeugkasten —")}</Title>
      <div ref={box} data-testid="skills-graph" className="relative h-[700px] overflow-hidden rounded-3xl border border-line bg-[radial-gradient(rgb(var(--c-text)_/_0.07)_1px,transparent_1px)] [background-size:24px_24px] sm:h-[600px] md:h-[640px]">
        {size.w > 0 && NODES.map((n, i) => <Node key={n.label} n={n} pos={pos[i]} cx={cx} cy={cy} box={box} active={active} setActive={setActive} />)}
        <motion.div drag dragConstraints={box} dragMomentum={false} style={{ x: cx, y: cy }} className="absolute left-0 top-0 cursor-grab" data-testid="skill-node-core">
          <div className="grid h-28 w-28 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-saffron bg-void text-center shadow-[0_0_60px_rgb(var(--c-accent)_/_0.35)] md:h-36 md:w-36">
            <div>
              <p className="font-jmono text-[11px] text-mute2">groupId</p>
              <p className="xw font-arch text-lg font-black uppercase text-cream md:text-xl">divank</p>
              <p className="font-jmono text-[11px] text-saffron">v2026.12</p>
            </div>
          </div>
        </motion.div>
        <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex flex-wrap gap-x-4 gap-y-1 font-jmono text-[11px] text-mute2">
          {LEGEND.map(([k, en, de]) => <span key={k} className="flex items-center gap-1.5"><span className={`h-2.5 w-2.5 rounded-full border ${STYLE[k]}`} />{t(en, de)}</span>)}
        </div>
      </div>
    </Wrap>
  );
};
