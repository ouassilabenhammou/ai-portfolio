/** Pas hier eenvoudig je naam, links en projecten aan */

export const site = {
  name: "Ouassila",
  heroTitle: "Media design student",
  heroSubtitle:
    "Met een passie voor het creëren van mooie gebruiksvriendelijke digitale producten.",
  email: "hallo@voorbeeld.nl",
  social: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
  },
};

export const about = {
  paragraphs: [
    "Ik ben Ouassila, media design student. Ik vertaal ideeën naar interactieve digitale ervaringen die duidelijk en prettig werken. Ik combineer techniek en design om gebruiksvriendelijke interfaces te maken die niet alleen mooi zijn, maar ook goed aanvoelen.",
    "Ik let vooral op structuur, interactie en de ervaring van de gebruiker. Van eerste idee tot eindresultaat werk ik toe naar oplossingen die logisch, overzichtelijk en fijn in gebruik zijn.",
  ],
} as const;

export type Project = {
  slug: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  /** Langere tekst op de projectpagina */
  content: string[];
};

export const projects: Project[] = [
  {
    slug: "livewall-gameshow",
    title: "Livewall Gameshow",
    description:
      "Interactief contactformulier, website en UX/UI-design — een gameshow-ervaring waarmee bezoekers direct aan de slag kunnen.",
    image: "/projects/livewall-gameshow.png",
    tags: ["Website", "UX/UI", "2026"],
    content: [
      "Voor Livewall Gameshow werd een volledige digitale entree ontworpen: een interactief contactformulier in een gameshow-setting, met aandacht voor duidelijke flows en een sterke visuele sfeer.",
      "Het werk omvat zowel de website als het UX/UI-ontwerp, gericht op gebruiksgemak en een speelse maar professionele uitstraling.",
    ],
  },
  {
    slug: "knmi-landingspage",
    title: "KNMI landingspage",
    description:
      "Landingspagina voor de KNMI-app: website en UX/UI-design met focus op heldere informatie en vertrouwen.",
    image: "/projects/knmi-landingspage.png",
    tags: ["Website", "UX/UI", "2025"],
    content: [
      "De landingspagina introduceert de KNMI-app met een rustige, toegankelijke opzet: duidelijke hiërarchie, uitleg van kernfuncties en een uitnodigende downloadflow.",
      "Het ontwerp sluit aan bij de identiteit van een overheidsinstantie: betrouwbaar, leesbaar en gebruiksvriendelijk op elk scherm.",
    ],
  },
  {
    slug: "enorm-easteregg",
    title: "EnoRm easter egg",
    description:
      "Verborgen webervaring en kleine interactieve verrassing binnen de EnoRm-site.",
    image: "/projects/enorm-easteregg.png",
    tags: ["Website", "2024"],
    content: [
      "Een easter egg voegt karakter toe aan een merk: subtiel ontdekt, maar doordacht uitgewerkt. Dit project toont hoe een kleine interactie het grotere verhaal van EnoRm kan versterken.",
      "Technisch en visueel sluit de ervaring aan op de bestaande site en beloont nieuwsgierige gebruikers.",
    ],
  },
  {
    slug: "pacemaker-branding",
    title: "Pacemaker branding",
    description:
      "Visuele identiteit en huisstijl rond het Pacemaker-concept — krachtig, ritmisch en herkenbaar.",
    image: "/projects/pacemaker-branding.png",
    tags: ["Branding", "2024"],
    content: [
      "Het brandingproject omvat o.a. artwork voor vinyl en sleeves: een donker palet, sterke typografie en een hartslag als terugkerend motief dat het merk verbindt met de naam Pacemaker.",
      "Texturen en contrast zorgen voor een rauwe, muzikale uitstraling die past bij een release in fysieke vorm.",
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
