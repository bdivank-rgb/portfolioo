import { createContext, useContext, useEffect, useState } from "react";

const Ctx = createContext({ lang: "en", setLang: () => {}, t: (en) => en, L: (v) => v });
export const useLang = () => useContext(Ctx);

export const LangProvider = ({ children }) => {
  const [lang, setLang] = useState(() => (localStorage.getItem("db-lang") === "de" ? "de" : "en"));
  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem("db-lang", lang);
  }, [lang]);
  const t = (en, de) => (lang === "de" ? de : en);
  const L = (v) => (v && typeof v === "object" && !Array.isArray(v) && "en" in v ? v[lang] : v);
  return <Ctx.Provider value={{ lang, setLang, t, L }}>{children}</Ctx.Provider>;
};

export const LangSwitch = () => {
  const { lang, setLang } = useLang();
  return (
    <div data-testid="lang-switch" className="flex rounded-xl border border-line p-0.5 font-jmono text-xs" role="group" aria-label="Language">
      {["en", "de"].map((l) => (
        <button key={l} data-testid={`lang-${l}`} onClick={() => setLang(l)} aria-pressed={lang === l}
          className={`rounded-lg px-2.5 py-1.5 uppercase transition-colors ${lang === l ? "bg-cream text-void" : "text-mute2 hover:text-cream"}`}>
          {l}
        </button>
      ))}
    </div>
  );
};
