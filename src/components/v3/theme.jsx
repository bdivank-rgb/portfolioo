import { createContext, useContext, useEffect, useState } from "react";

export const PALETTES = {
  navy: { name: "Navy · Cyan", bg: "#070B16", text: "#E6EEF8", accent: "#22D3EE", mute: "#93A1BA" },
  forest: { name: "Forest · Gold", bg: "#08130F", text: "#EFE9DA", accent: "#E3B448", mute: "#9DB0A3" },
};

const Ctx = createContext({ theme: "navy", pal: PALETTES.navy, setTheme: () => {} });
export const useTheme3 = () => useContext(Ctx);

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("navy");
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  return <Ctx.Provider value={{ theme, pal: PALETTES[theme], setTheme }}>{children}</Ctx.Provider>;
};

export const ThemeSwitch = () => {
  const { theme, setTheme } = useTheme3();
  return (
    <div data-testid="theme-switch" className="flex items-center gap-1 rounded-xl border border-line p-1" role="group" aria-label="Colour theme">
      {Object.entries(PALETTES).map(([k, p]) => (
        <button key={k} data-testid={`theme-${k}`} onClick={() => setTheme(k)} title={p.name} aria-label={p.name}
          className={`grid h-7 w-7 place-items-center rounded-lg transition-colors ${theme === k ? "bg-white/10" : "hover:bg-white/5"}`}>
          <span className="h-4 w-4 rounded-full ring-1 ring-white/20" style={{ background: `linear-gradient(135deg, ${p.bg} 50%, ${p.accent} 50%)` }} />
        </button>
      ))}
    </div>
  );
};
