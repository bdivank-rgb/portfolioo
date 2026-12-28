export const PROFILE = {
  name: "Divank Bhardwaj",
  first: "Divank",
  last: "Bhardwaj",
  role: { en: "Wirtschaftsinformatik student & Java backend developer", de: "Wirtschaftsinformatik-Student & Java-Backend-Entwickler" },
  institution: "FAU Erlangen-Nürnberg",
  location: "Nürnberg, Germany",
  email: "divankbhardwaj5@gmail.com",
  github: "https://github.com/bdivank-rgb",
  githubHandle: "bdivank-rgb",
  status: { en: "Open to working student roles · Java / Backend", de: "Offen für Werkstudentenstellen · Java / Backend" },
  about: {
    en: "Business Informatics student at FAU with a passion for programming. I build backend applications with Java, Spring Boot, Hibernate/JPA and MySQL — like WG Putzplan, a web app that is live and used every day.",
    de: "Wirtschaftsinformatik-Student an der FAU mit Leidenschaft fürs Programmieren. Ich entwickle Backend-Anwendungen mit Java, Spring Boot, Hibernate/JPA und MySQL — wie WG Putzplan, eine Web-App, die live ist und täglich genutzt wird.",
  },
  seeking: {
    en: "Looking for a working student position in Java / backend development in Nuremberg, Erlangen or Munich. Hybrid and remote are welcome.",
    de: "Ich suche eine Werkstudentenstelle in der Java-/Backend-Entwicklung in Nürnberg, Erlangen oder München. Hybrid und remote sind willkommen.",
  },
};

export const SKILLS = [
  { group: "Languages", items: ["Java", "SQL"] },
  { group: "Frameworks", items: ["Spring Boot", "Spring Data JPA", "Hibernate"] },
  { group: "Data & APIs", items: ["MySQL", "REST APIs"] },
  { group: "Tooling", items: ["Git", "GitHub", "IntelliJ IDEA"] },
];

export const SPOKEN = [
  { lang: "English", level: "C1" },
  { lang: "German", level: "C1" },
];

export const EXPERIENCE = [
  {
    company: "Lidl Vertriebs-GmbH & Co. KG",
    role: { en: "Working Student, Sales", de: "Werkstudent, Verkauf" },
    period: { en: "Oct 2026 — Present", de: "Okt 2026 — heute" },
    ongoing: true,
    location: { en: "Fürth, Germany", de: "Fürth, Deutschland" },
    points: [
      { en: "Cashiering and processing sales transactions", de: "Kassieren und Abwickeln von Verkaufsvorgängen" },
      { en: "Customer advice and friendly service", de: "Kundenberatung und freundlicher Service" },
      { en: "Stocking shelves and supporting daily store operations", de: "Warenverräumung und Unterstützung im täglichen Filialbetrieb" },
    ],
  },
  {
    company: "Shoe4You",
    role: { en: "Sales Associate", de: "Verkaufsmitarbeiter" },
    period: { en: "Apr 2026 — Sep 2026", de: "Apr 2026 — Sep 2026" },
    location: { en: "Bad Mergentheim, Germany", de: "Bad Mergentheim, Deutschland" },
    points: [
      { en: "Advising customers on shoe and accessory selection", de: "Beratung der Kunden bei der Auswahl von Schuhen und Accessoires" },
      { en: "Cashiering and processing sales transactions", de: "Kassieren und Abwickeln von Verkaufsvorgängen" },
      { en: "Merchandise care, restocking and daily store operations", de: "Warenpflege, Nachfüllen und täglicher Filialbetrieb" },
    ],
  },
];

export const PROJECTS = [
  {
    id: "wg-putzplan",
    index: "01",
    title: "WG Putzplan",
    subtitle: { en: "Fair cleaning schedules for shared flats", de: "Faire Putzpläne für WGs" },
    period: { en: "Dec 2026 — Present", de: "Dez 2026 — heute" },
    status: { en: "Live · used daily", de: "Live · täglich genutzt" },
    summary: {
      en: "A web app for fair cleaning schedules in shared apartments — live and used every day by my flatmates and friends.",
      de: "Eine Web-App für faire Putzpläne in WGs — live und täglich genutzt von meinen Mitbewohnern und Freunden.",
    },
    highlights: [
      "Tasks rotate automatically every week; single weeks can be adjusted by hand with “Edit Week”.",
      "Found and fixed duplicate weekly plans caused by simultaneous requests — synchronisation in code plus a unique constraint in the database.",
    ],
    stack: [
      { k: "Backend", v: "Java 21, Spring Boot, Spring Data JPA / Hibernate, MySQL (REST API)" },
      { k: "Frontend", v: { en: "React + TypeScript (built with AI support — features, design and testing with real users by me)", de: "React + TypeScript (mit KI-Unterstützung gebaut — Features, Design und Tests mit echten Nutzern von mir)" } },
      { k: "Deployment", v: "Railway & Vercel" },
    ],
    tags: ["Java", "Spring Boot", "JPA", "MySQL", "React"],
    code: "https://github.com/bdivank-rgb/wg-putzplan",
    live: "https://wg-putzplan-frontend.vercel.app",
  },
];

export const EDUCATION = [
  {
    id: "fau",
    period: "Oct 2026 — Present",
    title: "B.Sc. Wirtschaftsinformatik",
    place: "Friedrich-Alexander-Universität Erlangen-Nürnberg",
    location: "Nürnberg, Germany",
    note: "Business Information Systems — where economics meets software.",
  },
  {
    id: "studienkolleg",
    period: "Studienkolleg",
    title: "Feststellungsprüfung · T-Kurs",
    place: "Studienkolleg at Universität Paderborn",
    location: "Paderborn, Germany",
    note: "University entrance qualification, technical track (mathematics, physics, chemistry).",
  },
  {
    id: "avp",
    period: "Class 12",
    title: "Higher Secondary Certificate",
    place: "A.V.P International School",
    location: "Aligarh, India",
    note: "Completion of upper secondary education.",
  },
];

export const CREDENTIALS = [
  { kind: "Language", title: { en: "English", de: "Englisch" }, detail: { en: "C1 in listening, reading, writing and speaking", de: "C1 in Hören, Lesen, Schreiben und Sprechen" }, mark: "C1" },
  { kind: "Language", title: { en: "German", de: "Deutsch" }, detail: { en: "C1 in listening, reading, writing and speaking", de: "C1 in Hören, Lesen, Schreiben und Sprechen" }, mark: "C1" },
  { kind: "Qualification", title: "Feststellungsprüfung", detail: { en: "Studienkolleg Paderborn · technical track", de: "Studienkolleg Paderborn · T-Kurs" }, mark: "T" },
  { kind: "Achievement", title: { en: "Shipped a live product", de: "Ein Live-Produkt veröffentlicht" }, detail: { en: "WG Putzplan is in real daily use", de: "WG Putzplan wird täglich genutzt" }, mark: "01" },
];

export const JOURNEY = [
  { n: "01", city: "Aligarh", coords: "27.88° N · 78.08° E", km: 0, what: { en: "Higher Secondary Certificate", de: "Higher Secondary Certificate (Klasse 12)" }, where: "A.V.P International School", when: { en: "Class 12", de: "Klasse 12" } },
  { n: "02", city: "Paderborn", coords: "51.72° N · 8.75° E", km: 6218, what: "Feststellungsprüfung · T-Kurs", where: "Studienkolleg, Universität Paderborn", when: { en: "University entrance qualification", de: "Hochschulzugangsberechtigung" } },
  { n: "03", city: "Bad Mergentheim", coords: "49.49° N · 9.77° E", km: 6476, what: { en: "Sales Associate", de: "Verkaufsmitarbeiter" }, where: "Shoe4You", when: "Apr — Sep 2026" },
  { n: "04", city: "Nürnberg", coords: "49.45° N · 11.08° E", km: 6571, what: { en: "B.Sc. Wirtschaftsinformatik · Lidl working student · WG Putzplan", de: "B.Sc. Wirtschaftsinformatik · Werkstudent bei Lidl · WG Putzplan" }, where: "FAU Erlangen-Nürnberg", when: { en: "Oct 2026 — now", de: "Okt 2026 — heute" } },
];

export const MARQUEE = ["Java", "Spring Boot", "Hibernate", "MySQL", "REST", "Wirtschaftsinformatik", "FAU", "Nürnberg"];
