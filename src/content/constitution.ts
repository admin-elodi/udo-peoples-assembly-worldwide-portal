// src/content/constitution.ts
// Structured content for the Constitution of Udo Autonomous Community (2007).
// Keeping this as data (rather than only a PDF) lets the site render it as a
// searchable, linkable, accessible page with a table of contents.
//
// The original signed PDF is still kept as the authoritative source for
// download/printing — see /public/documents/udo-constitution-2007.pdf
// and PDF_DOWNLOAD_PATH below.

export interface ConstitutionSection {
  id: string;
  title: string;
  paragraphs: string[];
}

export const PDF_DOWNLOAD_PATH = "/documents/udo-constitution-2007.pdf";

export const constitutionMeta = {
  title: "Constitution of Udo Autonomous Community",
  citation: "The Constitution of Udo Community, 2007",
  signatory: "Eze Matthew Chukwuemeka Ukeje, Udoabia IV",
  dateSigned: "2nd day of August, 2008",
};

export const constitutionSections: ConstitutionSection[] = [
  {
    id: "preamble",
    title: "Preamble",
    paragraphs: [
      "We, the people of Udo now known as UDO AUTONOMOUS COMMUNITY in Ezinihitte Local Government Area having firmly and solemnly resolved: To unite our strength to promote the general welfare of our people, practice tolerance of our differences and live together in peace, unity, harmony and ensure equality of persons and social justice as one indivisible and indissoluble autonomous Community under God.",
      "And for the purposes of promoting democracy, good governance and social progress and better standards of life in our Community based on the principle of freedom, equality and justice.",
      "DO HEREBY MAKE AND GIVE TO OURSELVES the following constitution.",
    ],
  },
  {
    id: "definitions",
    title: "Definitions",
    paragraphs: [
      "A. UGWU EZE means (Eze In Council): the Eze as Chairman; all Nzes (26) and Chiefs admitted to Ugwueze; the traditional Prime Minister, who must be an Nze before appointment or automatically becomes an Nze on appointment; and the Palace Secretary appointed by the Eze from among the Ugwueze.",
      "B. IME OVU (the representatives of the people) means all elected/selected Nzes (13–26 at one time) from the respective kindreds.",
      "C. Community means Udo Autonomous Community, made up of Umunnorie, Umuofor and Uhuala villages.",
      "D. The 13 kindreds in Udo are: Umunnorie — umuorah, umuokwa, umuodor, Ugwunanlogho; Umuofor — umuczukwu, umuojuru, umueche, umuekwene; Uhuala — umuoforio, umuabala, umunoku, umuohia, Elugwu.",
      "E. ISI NZE means the traditional Prime Minister of Udo Autonomous Community.",
      "F. TITLE means the Nze title, a Chieftaincy title of Council members conferred on an Udo citizen, and an honourary Chieftaincy title conferred on any citizen or non-indigene of Udo Community by the Udoabia.",
      "G. TRADITIONAL GOVERNANCE ORGANS include the Eze.",
    ],
  },
  {
    id: "article-1",
    title: "Article 1 — General Provisions",
    paragraphs: [
      "1.1 Citation: This constitution shall be known, referred to and called \"the Constitution of Udo Community 2007\".",
      "1.2 Supremacy: The provisions of this Constitution shall have binding force on all persons and authorities in Udo Autonomous Community and on all citizens of Udo in Diaspora with regard to their rights and dealings with Udo.",
      "1.3 Nobody shall assume or take control of the Governance of Udo or any part thereof except in accordance with the Governance of Udo or any Constitution.",
      "1.4 If any local or domestic rule, regulation or bye-law within the Community is inconsistent with the provisions of this constitution, this constitution shall prevail, and the other rule shall, to the extent of the inconsistency, be void.",
      "1.5 Definition of Community: Udo is an indivisible and indissoluble Autonomous Community consisting of 3 villages — Umunnorie, Umuofor and Uhuala — and 13 kindreds.",
      "1.6 Headquarters: The headquarters of Udo Community is Nkwo Udo.",
    ],
  },
  {
    id: "article-2",
    title: "Article 2 — Motto",
    paragraphs: [
      "The Motto of Udo Community shall be \"Ofo na Ogu, Udo zuruoha, na Oganihu\" (Peace, Justice and Progress).",
    ],
  },
  {
    id: "article-3",
    title: "Article 3 — Logo",
    paragraphs: [
      "The logo of Udo shall be an eagle with a green palm frond in its mouth, on a green and white background. The green leaf symbolizes peace, a prerequisite for meaningful development or existence. The eagle represents power and beauty.",
    ],
  },
  {
    id: "article-4",
    title: "Article 4 — Aims and Objectives",
    paragraphs: [
      "4.1 To foster unity, peace and co-operation among Udo citizens.",
      "4.2 To encourage the preservation of Udo dignity, integrity and cultural values and tradition.",
      "4.3 To eliminate all forms of social evils in our Community.",
      "4.4 To minimize and resolve conflicts which will hinder progress and development in Udo.",
      "4.5 To maintain good governance and democratic principles.",
      "4.6 To ensure rule of law and fair hearing to all citizens.",
      "4.7 To practice tolerance and live together in peace with one another as good neighbours.",
      "4.8 To secure our Community through the Age Grade and Vigilante group system and other methods as may be necessary.",
      "4.9 To encourage academic pursuits at all levels.",
      "4.10 To encourage sporting activities and a healthy lifestyle in Udo.",
      "4.11 To recognize and reward excellence.",
      "4.12 To promote the health standard of our people.",
      "4.13 To ensure that Udo remains a sustainable and competitive community able to take its place of leadership in the 21st century and beyond.",
    ],
  },
  {
    id: "article-5",
    title: "Article 5 — Citizenship",
    paragraphs: [
      "5.1 Birth: When a person is born to a citizen of Udo Community, that person automatically becomes a citizen of Udo Community.",
      "5.2 Marriage: When a woman from another community marries an Udo man, she automatically becomes a citizen of Udo Community.",
      "5.3 Naturalization: When a person transfers from another community to settle in Udo Community and resides with a family kindred for at least 10 years, they must apply through the Head of the Kindred to Udo Peoples Assembly for naturalization, after which the Eze will approve the application on merit.",
      "5.4 A person admitted as a citizen by naturalization (5.3) shall not qualify to be Eze or Nze in Udo, though they may hold a Chieftaincy title, provided they shall not claim customary rights of occupancy over any land in Udo Community.",
      "5.5 Citizenship by adoption: Any child adopted by a citizen of Udo is automatically a citizen, provided they shall not aspire to the position of Eze.",
    ],
  },
  {
    id: "article-6",
    title: "Article 6 — Obligations of a Citizen",
    paragraphs: [
      "The obligations entail moral consideration in discharging civic actions that contribute to an effective social, economic and political organization of Udo Community.",
      "6.1 Complete loyalty to Eze Udo, the community leadership, and the mores, traditions and customs of Udo.",
      "6.2 To perform civic duties and obey all constituted authority.",
      "6.3 To participate in the community's maintenance and development activities — for instance, road maintenance work and other communal activities as may be deemed necessary from time to time.",
    ],
  },
  {
    id: "article-7",
    title: "Article 7 — Rights and Privileges of a Citizen",
    paragraphs: [
      "7.1 A citizen shall have the rights contained in sections 33–42 of the 1999 Constitution of the Federal Republic of Nigeria.",
      "7.2 Right to life.",
      "7.3 Right to fair hearing.",
      "7.4 The right to stand for election or vote in an election.",
      "7.5 Right to be buried in Udo.",
    ],
  },
  {
    id: "article-8",
    title: "Article 8 — Organs of Government",
    paragraphs: [
      "The government of this Community shall be made up of: 8.1 Eze; 8.2 Isi Nze; 8.3 Ime Ovu; 8.4 Ugwu Eze; 8.5 Ndi Ichie; 8.6 Ikenga Udo (Udo Peoples Assembly); 8.7 Aladinma (one per village); 8.8 Ebiri (Age Grade); 8.9 Ikoro.",
    ],
  },
  {
    id: "article-8-1",
    title: "8.1 — The Eze",
    paragraphs: [
      "The Eze is the Traditional Ruler, Chief Security Officer and number-one citizen of the Community, elected and coroneted in accordance with this constitution.",
      "8.1.1 Traditional title: The Eze of Udo shall be known, referred to and addressed at all times with the title Udoabia of Udo.",
      "8.1.2 Functions include: heading the community traditionally; reconciling land disputes with Ime Ovu and Ichie; acting as custodian of culture and custom; overseeing traditional ceremonies including Oji Ezinihitte; reconciling civil cases on marriage, property and child custody with Ndi Ichie; standing between government and community; serving as Chief Patron of Ikenga Udo; summoning the general assembly (with final say in disagreements); pursuing peace and progress policies; serving as a Community Trustee; approving the annual Ikenga Udo budget within 21 days (or it passes by 2/3 majority); presiding over ceremonial openings; and holding power to dissolve the Ikenga Udo executive in cases of crisis, mismanagement or embezzlement, appointing a Caretaker Committee for up to 6 months pending new elections.",
      "8.1.3 Code of conduct: must abhor what the community considers immoral or abominable; must not be convicted of any offence while in office; must not embezzle or misappropriate community funds; must not use the office for personal enrichment; must not discriminate by village, religion or birth; and must see himself as father and servant of all Udo citizens.",
      "8.1.4 Rights and privileges: highest respect; entitlement to communal work in a year; and a monthly entertainment stipend set by the UPA (Ikenga Udo).",
      "8.1.5 Tenure: The Eze's tenure is for life, so long as Udo remains one autonomous Community and he retains the confidence of his subjects and cabinet. This provision becomes void in the event of any subdivision.",
      "8.1.6 Qualities: origin from ancestral root; broad acceptance of candidature; transparent lifestyle; successful family man; humane character; free of immoral lifestyle.",
      "8.1.7 Rotational rulership: the traditional rulership is non-hereditary and rotates among the three villages and 13 kindreds in accordance with this constitution; no one village shall produce two Ezes consecutively, except where the village whose turn it is cannot present credible, unanimous candidates by deadline, or the selection is marred by violence, in which case it reverts to the next village.",
      "8.1.8 Eligibility: open to any citizen of proven integrity who can name at least four grandfathers buried in Udo (or who was himself a qualifying citizen); ordinarily resident in Udo for at least two years before the election; minimum educational qualification with future Ezes required to hold WASC or TC II, and able to speak, read and write English and Igbo; must not belong to a secret cult, be a drug addict or dealer, or be known to aid or abet crime; must be economically viable and actively involved in community welfare and development; must be an advocate of peace, unity and progress; must have married in accordance with his belief; must have sound knowledge of customary law; must be at least 35 years old; must not have a history of embezzlement, mental incapacity, criminal conviction, or being a serving civil or public servant.",
      "8.1.9 Mode of selection: first stage — the village whose turn it is presents three credible, qualified aspirants to a joint session of Ndi Ichie and Ugwu Eze, chaired by Ndi Ichie; second stage — one of the three is elected by open secret ballot of the Udo Community, with the returning officer and election committee appointed by Ndi Ichie, disbanded after the election.",
      "8.1.11 Presentation to government: the Eze-elect is presented to the Local Government Chairman by the Council of Elders, led by the President of Udo Peoples Assembly and eminent sons and daughters of Udo, and the Chairman forwards the particulars to the State Governor for recognition.",
      "8.1.12 Installation: once state recognition is granted, Ikenga Udo fixes an installation date in consultation with Ndi Ichie; the event is publicized widely, all Udo citizens are expected to attend, and Ndi Ichie, led by the eldest among them, installs the Eze-elect as Udoabia of Udo.",
      "8.1.13 The Eze's costume is provided for separately.",
    ],
  },
  {
    id: "article-8-4",
    title: "8.4.3 — Ugwu Eze",
    paragraphs: [
      "Ugwu Eze assists the Eze in his executive duties in governing Udo. Members must be dedicated and loyal to the Eze; a chief who shows disloyalty loses membership. Unlike Ime Ovu, who are elected kindred representatives, Ugwu Eze chiefs are appointed and owe their membership to the Eze and Ime Ovu.",
    ],
  },
  {
    id: "article-8-5",
    title: "8.5 — Ndi Ichie (Council of Elders)",
    paragraphs: [
      "The Council comprises not more than 13 Ichie at a time, at most one per kindred, each at least 60 years old, selected by their kindred and presented to the Eze and Ugwu Eze for acceptance. An Ichie must be of impeccable character with a genuine interest in Udo tradition, dedicated to upholding justice and the sanctity of Udo institutions.",
      "8.5.1 Functions: advising the Eze on culture and history; leading the selection and coronation of the Eze; assisting the Eze with Ime Ovu in resolving land disputes, divorce, separation and child-custody disputes; setting the rules for and managing Iku Ikoro, including presiding over emergency cases arising from it; and other functions delegated by the Eze or Ugwu Eze.",
    ],
  },
  {
    id: "article-8-7",
    title: "8.7 — Aladinma",
    paragraphs: [
      "Each village of Udo has an Aladinma organisation, the custodian of land in that village. It settles disputes brought by citizens or others in dispute with a citizen of the village, and may refer difficult cases requiring Udo Amato attention to the Eze. Aladinma does not handle Iku Ikoro cases unless Ndi Ichie refers them.",
    ],
  },
  {
    id: "article-9",
    title: "Article 9 — Ikenga Udo (Udo Peoples Assembly)",
    paragraphs: [
      "The constitution of Ikenga Udo (the UPA) is recognised as an appendix to this constitution and may be amended as necessary, subject to approval by a two-thirds majority of Ikenga Udo.",
      "9.1 Composition: as stipulated in the Ikenga Udo constitution; the General Assembly of Udo People comprises all eligible adults of Udo.",
      "9.2 Functions: the highest legislative and development organ of Udo, making rules and decisions on community matters except cultural and traditional matters reserved for the Eze, Ime Ovu, Ugwu Eze, Ndi Ichie and Aladinma; formulating development policy; raising funds and taxes; preparing annual budgets; holding custody of community assets and property (excluding community land, vested in the Aladinma); receiving and ratifying committee reports; and demanding annual financial reports from community officers.",
      "9.3 Committees: Ikenga Udo may set up committees to discharge its duties under Imo State law and this constitution, including committees to guard against undue foreign cultural influence and to reconcile instances of cultural conflict.",
    ],
  },
  {
    id: "article-10",
    title: "Article 10 — Joint Sessions",
    paragraphs: [
      "There shall be at least three joint sessions of Eze na Ugwu Eze and Ikenga Udo (UPA) each year, approximately in December, March/April and July/August, for the approval of budgets, reporting between Ikenga Udo and Ugwu Eze, and joint problem-solving. The agenda is prepared by the President of Ikenga Udo and agreed with Ugwu Eze at least two weeks beforehand; either institution may also call additional sessions as needed.",
    ],
  },
  {
    id: "adoption",
    title: "Adoption of the Constitution",
    paragraphs: [
      "The constitution shall be adopted and come into effect after: (i) being widely circulated for at least 3 months among Udo citizens at home and abroad; (ii) receiving a two-thirds majority vote of the general assembly of eligible Udo voters; (iii) securing the support of Aladinma Umunnorie, Aladinma Umuofor, Aladinma Uhuala and the Eze; and (iv) Ikenga Udo confirming that support before the general assembly vote.",
      "Udoabia shall sign the constitution as evidence of its adoption, witnessed by the President of Ikenga Udo. If the Eze withholds assent for 14 days after presentation, it shall be deemed signed by the veto power of Ikenga Udo with a two-thirds majority vote.",
    ],
  },
  {
    id: "signature",
    title: "Signed",
    paragraphs: [
      "Eze Matthew Chukwuemeka Ukeje, Udoabia IV.",
      "Dated this 2nd day of August, 2008.",
    ],
  },
];