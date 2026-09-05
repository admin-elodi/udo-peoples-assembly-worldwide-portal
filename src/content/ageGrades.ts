// src/content/ageGrades.ts
//
// Age grades (Ebiri — see Constitution Article 8.8) of Udo Autonomous Community.
//
// The name list below is seeded from the community-maintained list already
// published at udo.com.ng/agegrade.html. Everything else — year formed, year
// presented at Nkwo Udo, notable members, and projects/contributions — is left
// undocumented (undefined) rather than guessed at, per Mazi Emmanuel Chisom
// Nwachukwu's recommendation that this information be "researched, cross-checked
// and documented through respected elders, historians, existing records and
// other credible sources." Order below follows the source list and is NOT
// necessarily chronological — that itself is one of the things a documentation
// committee (see his recommendation #5) would need to establish.

export interface AgeGrade {
  id: string;
  name: string;
  yearFormed?: string;
  yearPresentedAtNkwoUdo?: string;
  notableMembers?: string[];
  projects?: string[];
  photos?: string[];
  /**
   * E.164 phone number (digits only, no plus) of this age grade's chairman —
   * this is what the chairman authentication flow matches against. Left
   * undefined until each age grade actually designates and publishes one;
   * see ageGradeAuth.ts for how this is used.
   */
  chairmanWhatsapp?: string;
}

export const ageGradesMeta = {
  title: "Age Grades of Udo (Ebiri)",
  intro:
    "Udo's age grades (Ebiri) are one of the community's oldest and most enduring social structures — successive generations of sons and daughters bound together, presented at Nkwo Udo, and responsible for major community projects and contributions over the decades.",
  meetingNote: "Udo Amato Age Grade meetings are held every last Saturday of every month.",
};

const names: string[] = [
  "Trinity (Ato nime Otu)",
  "Umuchineke",
  "Osisi eji mara oke",
  "Oke wu naiheya",
  "Osi ya anughi",
  "Wireless",
  "Iron",
  "Eze bee lu bee ala",
  "Ibu anyi Ndanda",
  "Ohia Agbara",
  "Otu ubochi diegwu",
  "Ezeakachi",
  "Chibuzor",
  "Chiehiura",
  "Ezinwa",
  "Emenike",
  "Ekwueme",
  "Akaji aku",
  "Ndukaku",
  "Udo kamma",
  "Ubawike",
  "Ngaoleze",
  "Nwannediuto",
  "Akubueze",
  "Udoodiri",
  "Obiudo",
  "Ikemba",
  "Ugomba",
  "Akajimba",
  "Udogadi",
  "Ugochinyere",
  "Enyimba",
  "Ogu eri",
  "Ebubedike",
  "Chinedum",
  "Chikamma",
  "Ndiogazi",
  "Ndichimereze",
  "Umuihe",
  "Akuasinachi",
  "Iheabata",
  "Ugoobueze",
];

export const ageGrades: AgeGrade[] = names.map((name, index) => ({
  id: `age-grade-${index + 1}`,
  name,
}));
