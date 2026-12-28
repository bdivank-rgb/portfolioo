import { useLang, LangSwitch } from "./lang";

// Impressum: fill in the postal address (street, postcode, city). Until it is set,
// the Impressum is not linked and only the privacy policy is shown.
export const IMPRINT_ADDRESS = "";
const EMAIL = "divankbhardwaj5@gmail.com";
const UPDATED = "28.12.2026";

const H = ({ children }) => <h2 className="mt-10 font-arch text-xl font-black text-cream">{children}</h2>;
const P = ({ children }) => <p className="mt-3 leading-relaxed text-cream/80">{children}</p>;
const A = ({ href, children }) => <a href={href} target="_blank" rel="noreferrer" className="text-saffron underline-offset-4 hover:underline">{children}</a>;

const Imprint = () => {
  const { t } = useLang();
  return (
    <section id="impressum" className="mb-16">
      <h1 className="xw font-arch text-4xl font-black uppercase text-cream md:text-6xl">Impressum</h1>
      <P>{t("Information according to § 5 DDG", "Angaben gemäß § 5 DDG")}</P>
      <P>Divank Bhardwaj<br />{IMPRINT_ADDRESS.split("\n").map((l) => <span key={l}>{l}<br /></span>)}</P>
      <P>{t("Email", "E-Mail")}: <A href={`mailto:${EMAIL}`}>{EMAIL}</A></P>
      <P>{t("This is a private, non-commercial portfolio website.", "Dies ist eine private, nicht-kommerzielle Portfolio-Website.")}</P>
    </section>
  );
};

const Privacy = () => {
  const { t } = useLang();
  return (
    <section id="privacy">
      <h1 className="xw font-arch text-4xl font-black uppercase text-cream md:text-6xl">{t("Privacy policy", "Datenschutz")}</h1>
      <P>{t(`Last updated: ${UPDATED}`, `Stand: ${UPDATED}`)}</P>

      <H>{t("1. Who is responsible", "1. Verantwortlicher")}</H>
      <P>Divank Bhardwaj, Nürnberg — <A href={`mailto:${EMAIL}`}>{EMAIL}</A></P>

      <H>{t("2. No tracking, no cookies", "2. Kein Tracking, keine Cookies")}</H>
      <P>{t("This website uses no analytics, no advertising and no cookies. Only your language choice (EN/DE) is saved in your browser's local storage so the site remembers it. It never leaves your device and you can delete it in your browser settings at any time.",
        "Diese Website verwendet keine Analyse-Tools, keine Werbung und keine Cookies. Nur deine Sprachwahl (EN/DE) wird im lokalen Speicher deines Browsers abgelegt, damit die Seite sie sich merkt. Sie verlässt dein Gerät nicht und kann jederzeit in den Browser-Einstellungen gelöscht werden.")}</P>

      <H>{t("3. Hosting", "3. Hosting")}</H>
      <P>{t("The site is hosted by Vercel Inc. (USA). When you open it, Vercel processes technical data such as your IP address, browser type and time of access in server logs to deliver the site and keep it secure (Art. 6(1)(f) GDPR). Details: ",
        "Die Seite wird bei Vercel Inc. (USA) gehostet. Beim Aufruf verarbeitet Vercel technische Daten wie IP-Adresse, Browsertyp und Zeitpunkt in Server-Logs, um die Seite auszuliefern und abzusichern (Art. 6 Abs. 1 lit. f DSGVO). Details: ")}<A href="https://vercel.com/legal/privacy-policy">vercel.com/legal/privacy-policy</A></P>

      <H>{t("4. Fonts", "4. Schriftarten")}</H>
      <P>{t("Fonts are loaded from Google Fonts (Google Ireland Ltd. / Google LLC). Your browser connects to Google's servers, which transmits your IP address to Google. Purpose: consistent display of the site (Art. 6(1)(f) GDPR). Details: ",
        "Schriftarten werden von Google Fonts (Google Ireland Ltd. / Google LLC) geladen. Dein Browser verbindet sich dabei mit Servern von Google, wodurch deine IP-Adresse an Google übertragen wird. Zweck: einheitliche Darstellung der Seite (Art. 6 Abs. 1 lit. f DSGVO). Details: ")}<A href="https://policies.google.com/privacy">policies.google.com/privacy</A></P>

      <H>{t("5. GitHub activity", "5. GitHub-Aktivität")}</H>
      <P>{t("The commit log and roadmap are loaded directly from the public GitHub API (GitHub Inc., USA). Your browser connects to GitHub for this, which transmits your IP address to GitHub (Art. 6(1)(f) GDPR). Details: ",
        "Commit-Log und Roadmap werden direkt über die öffentliche GitHub-API (GitHub Inc., USA) geladen. Dein Browser verbindet sich dafür mit GitHub, wodurch deine IP-Adresse an GitHub übertragen wird (Art. 6 Abs. 1 lit. f DSGVO). Details: ")}<A href="https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement">GitHub Privacy Statement</A></P>

      <H>{t("6. Contact form", "6. Kontaktformular")}</H>
      <P>{t("If you use the contact form, your name, email address, subject and message are sent via Formspree (Formspree Inc., USA) and forwarded to me by email. I use this data only to answer your request (Art. 6(1)(b) and (f) GDPR) and delete it when it is no longer needed. You can also simply email me instead. Details: ",
        "Wenn du das Kontaktformular nutzt, werden Name, E-Mail-Adresse, Betreff und Nachricht über Formspree (Formspree Inc., USA) übermittelt und mir per E-Mail zugestellt. Ich nutze diese Daten nur, um deine Anfrage zu beantworten (Art. 6 Abs. 1 lit. b und f DSGVO), und lösche sie, sobald sie nicht mehr benötigt werden. Du kannst mir stattdessen auch einfach direkt schreiben. Details: ")}<A href="https://formspree.io/legal/privacy-policy">formspree.io/legal/privacy-policy</A></P>

      <H>{t("7. Data transfers to the USA", "7. Übermittlung in die USA")}</H>
      <P>{t("Vercel, Google, GitHub and Formspree may process data in the USA. Where available, transfers are based on the EU-U.S. Data Privacy Framework or the EU standard contractual clauses used by these providers.",
        "Vercel, Google, GitHub und Formspree können Daten in den USA verarbeiten. Soweit vorhanden, stützt sich die Übermittlung auf das EU-US Data Privacy Framework oder die von diesen Anbietern verwendeten EU-Standardvertragsklauseln.")}</P>

      <H>{t("8. Your rights", "8. Deine Rechte")}</H>
      <P>{t("You have the right to access, rectification, erasure, restriction of processing, data portability and to object to processing (Art. 15–21 GDPR). Just email me. You can also complain to a data protection authority, e.g. the Bavarian State Office for Data Protection Supervision (BayLDA).",
        "Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch (Art. 15–21 DSGVO). Schreib mir einfach eine E-Mail. Außerdem kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren, z. B. beim Bayerischen Landesamt für Datenschutzaufsicht (BayLDA).")}</P>
    </section>
  );
};

export const Legal = () => {
  const { t } = useLang();
  return (
    <div className="min-h-screen bg-void font-sans text-cream">
      <header className="mx-auto flex max-w-3xl items-center justify-between px-5 py-6 font-jmono text-xs">
        <a href="/" className="text-mute2 hover:text-saffron">← GET / {t("back to portfolio", "zurück zum Portfolio")}</a>
        <LangSwitch />
      </header>
      <main className="mx-auto max-w-3xl px-5 pb-24 pt-6">
        {IMPRINT_ADDRESS && <Imprint />}
        <Privacy />
      </main>
    </div>
  );
};
