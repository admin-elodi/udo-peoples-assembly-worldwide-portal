// src/content/chapters.ts
//
// UPA chapter directory. Names, leader names/titles and phone numbers below
// are sourced from udo.com.ng's Leadership page ("UPA Worldwide Leaders").
// Numbers are converted to E.164 (for wa.me links) only where a phone number
// was actually published there — chapters with no published number have
// whatsapp: undefined, and the registration form is expected to fall back to
// UPA Worldwide Headquarters for those rather than invent a contact.

export interface Chapter {
  id: string;
  name: string;
  region: string;
  leaderName?: string;
  leaderTitle?: string;
  /** E.164, digits only, no plus — ready for a wa.me/ link. Undefined if not yet published. */
  whatsapp?: string;
  displayPhone?: string;
}

export const chapters: Chapter[] = [
  {
    id: "worldwide-hq",
    name: "UPA Worldwide (Headquarters — Udo, Nigeria)",
    region: "Nigeria (HQ)",
    leaderName: "Chief Stanley Ezenwa Nwosu",
    leaderTitle: "President General (PG), UPA Worldwide",
    whatsapp: "2348132083354",
    displayPhone: "0813 208 3354",
  },
  {
    id: "lagos",
    name: "UPA Lagos Branch",
    region: "Nigeria",
    leaderName: "Nwachukwu Philip Gazi",
    leaderTitle: "Chapter Chairman",
    whatsapp: "2347039568575",
    displayPhone: "0703 956 8575",
  },
  {
    id: "washington",
    name: "UPA Washington Metropolitan Area (USA)",
    region: "USA",
    leaderName: "Hon. Nze Chibuzor Anyanwu",
    leaderTitle: "Chapter Chairman",
  },
  {
    id: "owerri",
    name: "UPA Owerri Branch",
    region: "Nigeria",
    leaderName: "Chief Smart Anyanwu",
    leaderTitle: "Chapter Chairman",
  },
  {
    id: "uk-ireland",
    name: "UPA UK & Ireland",
    region: "UK & Ireland",
    leaderName: "Engr. Odionyenfe Joel-Ibeneche",
    leaderTitle: "Chapter Chairman",
  },
  {
    id: "other",
    name: "My chapter isn't listed yet / I'm not sure",
    region: "General",
  },
];

// Villages and kindreds, verbatim from the Constitution, Definitions D —
// used to let a registrant identify their village/kindred during sign-up.
export const villages: { name: string; kindreds: string[] }[] = [
  { name: "Umunnorie", kindreds: ["Umuorah", "Umuokwa", "Umuodor", "Ugwunanlogho"] },
  { name: "Umuofor", kindreds: ["Umuczukwu", "Umuojuru", "Umueche", "Umuekwene"] },
  { name: "Uhuala", kindreds: ["Umuoforio", "Umuabala", "Umunoku", "Umuohia", "Elugwu"] },
];
