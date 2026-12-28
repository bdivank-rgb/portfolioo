import { useState } from "react";
import { toast } from "sonner";
import { CornerDownLeft, Loader2 } from "lucide-react";
import { PROFILE } from "../../data/content";
import { Wrap, Title, Rise } from "./Kit3";
import { useLang } from "./lang";

const FORM_URL = "https://formspree.io/f/mwlbyopy";
const EMPTY = { name: "", email: "", subject: "", message: "" };
const IN = "min-w-0 flex-1 rounded-md bg-white/[0.04] px-2 py-1 text-cream outline-none ring-1 ring-transparent transition placeholder:text-mute2/70 focus:ring-saffron";

const Field = ({ k, children, last }) => (
  <div className="flex flex-col gap-1 pl-4 sm:flex-row sm:items-start sm:gap-2 md:pl-6">
    <span className="shrink-0 pt-1 text-saffron">"{k}":</span>
    <div className="flex min-w-0 flex-1 items-start">{children}<span className="pt-1 text-mute2">{last ? "" : ","}</span></div>
  </div>
);

export const Contact3 = () => {
  const [form, setForm] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const [res, setRes] = useState(null);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const { t, L } = useLang();

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const r = await fetch(FORM_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...form, _subject: form.subject || "Portfolio message from " + form.name.slice(0, 60), _replyto: form.email }),
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok) throw Object.assign(new Error("send failed"), { status: r.status, msg: data?.errors?.[0]?.message || data?.error || "could not send" });
      setRes({ ok: true });
      toast.success(t("Message delivered — I'll get back to you soon.", "Nachricht zugestellt — ich melde mich bald."));
      setForm(EMPTY);
    } catch (err) {
      setRes({ ok: false, status: err.status ?? 0, msg: err.msg ?? "network error" });
    } finally {
      setBusy(false);
    }
  };

  return (
    <Wrap id="contact">
      <Title path="/contact" accent={t("me a request.", "mir einen Request.")} note={L(PROFILE.seeking)}>{t("Send", "Schick")}</Title>
      <Rise>
        <form data-testid="contact-form" onSubmit={submit} className="overflow-hidden rounded-3xl border border-line bg-panel font-jmono text-sm">
          <div className="flex flex-wrap items-center gap-3 border-b border-line p-4">
            <span className="rounded-md bg-saffron px-2 py-1 text-xs font-medium text-void">POST</span>
            <span className="min-w-0 flex-1 truncate text-cream">/contact</span>
            <button type="submit" disabled={busy} data-testid="contact-submit-button"
              className="inline-flex items-center gap-2 rounded-lg bg-cream px-4 py-2 text-xs font-medium text-void transition-transform hover:scale-[1.04] disabled:opacity-60">
              {busy ? <Loader2 size={14} className="animate-spin" /> : <CornerDownLeft size={14} />} {t("Send", "Senden")}
            </button>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="space-y-3 p-5 leading-7 lg:col-span-8 lg:border-r lg:border-line md:p-6">
              <p className="text-mute2">{"{"}</p>
              <Field k="name"><input required data-testid="contact-input-name" placeholder={t("Your name", "Dein Name")} value={form.name} onChange={set("name")} className={IN} /></Field>
              <Field k="email"><input required type="email" data-testid="contact-input-email" placeholder={t("you@company.com", "du@firma.de")} value={form.email} onChange={set("email")} className={IN} /></Field>
              <Field k="subject"><input data-testid="contact-input-subject" placeholder={t("Werkstudent role (optional)", "Werkstudentenstelle (optional)")} value={form.subject} onChange={set("subject")} className={IN} /></Field>
              <Field k="message" last><textarea required rows={4} data-testid="contact-input-message" placeholder={t("Tell me about the role or project…", "Erzähl mir von der Stelle oder dem Projekt…")} value={form.message} onChange={set("message")} className={`${IN} resize-none`} /></Field>
              <p className="text-mute2">{"}"}</p>
            </div>
            <div data-testid="contact-response" className="border-t border-line p-5 leading-7 lg:col-span-4 lg:border-t-0 md:p-6">
              <p className="text-xs uppercase text-mute2">Response</p>
              {!res && <p className="mt-3 text-mute2">{t("// waiting for your request…", "// warte auf deinen Request…")}</p>}
              {res?.ok && (<><p className="mt-3 text-emerald-400">200 OK</p><p className="text-cream">{"{ \"delivered\": true }"}</p><p className="mt-3 text-mute2">{t("// Thanks! I'll get back to you soon.", "// Danke! Ich melde mich bald.")}</p></>)}
              {res && !res.ok && (<><p className="mt-3 text-red-400">{res.status || "ERR"} {res.status === 429 ? "Too Many Requests" : res.status === 422 ? "Unprocessable" : "Error"}</p><p className="break-words text-cream">{res.msg}</p></>)}
            </div>
          </div>
        </form>
      </Rise>
      <div className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-2">
        {[["email", PROFILE.email, `mailto:${PROFILE.email}`], ["github", `github.com/${PROFILE.githubHandle}`, PROFILE.github]].map(([k, v, href]) => (
          <a key={k} href={href} target={k === "github" ? "_blank" : undefined} rel="noreferrer" data-testid={`contact-link-${k}`}
            className="group rounded-2xl border border-line p-5 transition-colors duration-300 hover:border-saffron">
            <p className="font-jmono text-xs uppercase text-mute2">{k}</p>
            <p className="mt-2 break-all text-cream transition-colors group-hover:text-saffron">{v}</p>
          </a>
        ))}
      </div>
    </Wrap>
  );
};
