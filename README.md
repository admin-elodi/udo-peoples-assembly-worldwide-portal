# Udo Autonomous Community Web Portal

> **Motto:** *Ofo na Ogu, Udo Zuruoha, Na Oganihu*  
> An official digital governance, dispute resolution, and community development platform for Udo Autonomous Community (Ezinihitte Mbaise).

---

## 📁 Project File Structure

```text
udo-community-portal/
├── public/
│   ├── favicon.ico
│   └── manifest.json
│
├── src/
│   ├── assets/
│   │   ├── images/
│   │   │   ├── udo-logo.png
│   │   │   ├── eze-palace.jpg
│   │   │   ├── hero-bg.jpg
│   │   │   └── billboards/          # Banner images for UYREI, burials, notices
│   │   └── docs/
│   │       └── Udo_Autonomous_Community_Constitution_2007.pdf
│   │
│   ├── components/
│   │   ├── common/
│   │   │   ├── Header.tsx           # Main Navigation Bar
│   │   │   ├── Footer.tsx           # Footer with Constitution & Kindred Links
│   │   │   ├── EmergencyBanner.tsx  # Hotline & Urgent Dispute Banner
│   │   │   └── SearchModal.tsx      # Portal-wide Search Overlay
│   │   │
│   │   ├── home/
│   │   │   ├── Hero.tsx             # Main Hero Shell with Motto & Gateways
│   │   │   ├── BillboardBanner.tsx  # Dynamic Spotlight Billboard (UYREI, Burials, Notices)
│   │   │   ├── BillboardSelector.tsx# Active Billboard Switcher Controls
│   │   │   ├── CommunityStatTracker.tsx # Villages (3), Kindreds (13), Governance Stats
│   │   │   │
│   │   │   ├── ngo/                 # Layer 1: NGOs & Community Projects
│   │   │   │   ├── NgoShowcase.tsx  # Main Container for Development Initiatives
│   │   │   │   ├── NgoCard.tsx      # Individual NGO Profile Card (Links, Leadership, Impact)
│   │   │   │   ├── ProjectTracker.tsx# Active Civic Projects (Water, Solar, Roads)
│   │   │   │   └── ngoData.ts       # Structured JSON/TS list of registered NGOs & Partner Links
│   │   │   │
│   │   │   ├── enterprise/          # Layer 2: Private Sector & Business Ecosystem
│   │   │   │   ├── PrivateSectorHub.tsx # Private Sector & Indigenous Enterprise Showcase
│   │   │   │   ├── BusinessCard.tsx # Local Businesses, Mills, Artisans, Agro-hubs
│   │   │   │   ├── NkwoUdoMarket.tsx# Traditional Market Schedule & Commodity Rates
│   │   │   │   └── businessData.ts  # Directory data for Udo & Diaspora Enterprises
│   │   │   │
│   │   │   └── heritage/            # Layer 3: Spiritual, Sacred & Cultural Institutions
│   │   │       ├── FaithAndHeritage.tsx # Combined Churches & Traditional Worship Showcase
│   │   │       ├── ChurchDirectory.tsx  # Parishes, Chapels, Denominations & Schedules
│   │   │       ├── TraditionalSacred.tsx# Customary Custodians, Sacred Groves & Festivals
│   │   │       └── heritageData.ts      # Directory of Religious & Cultural Bodies
│   │   │
│   │   ├── peace/
│   │   │   ├── DisputeForm.tsx      # Confidential Conflict Intake Form (Ime Ovu)
│   │   │   ├── DisputeStatusTracker.tsx # Case Tracking for Ongoing Mediations
│   │   │   ├── VigilanteReport.tsx  # Security Alert & Hotline Directory
│   │   │   └── YouthRehabCenter.tsx # Drug Rehab & Skills Acquisition Signup (UYREI)
│   │   │
│   │   ├── governance/
│   │   │   ├── ConstitutionViewer.tsx # Full Interactive 2007 Constitution
│   │   │   ├── KindredDirectory.tsx # Breakdown of 13 Kindreds & Representatives
│   │   │   └── ImeOvuRoster.tsx     # Elected Representatives List
│   │   │
│   │   └── ui/                      # Reusable Design System Tokens
│   │       ├── Button.tsx
│   │       ├── Card.tsx
│   │       ├── Input.tsx
│   │       ├── Modal.tsx
│   │       └── Badge.tsx
│   │
│   ├── data/
│   │   ├── constitutionData.ts      # Structured JSON/TS of Articles 1–10
│   │   ├── kindredsData.ts          # Umunnorie, Umuofor, Uhuala kindred mapping
│   │   ├── billboardsData.ts        # Active & Archived Billboard Campaigns
│   │   └── emergencyContacts.ts     # Security & Dispute Officer Phone Numbers
│   │
│   ├── pages/
│   │   ├── HomePage.tsx             # Landing Page (Hero → NGOs → Business → Faith/Sacred)
│   │   ├── DisputeResolutionPage.tsx# Conflict Mediation Portal
│   │   ├── ConstitutionPage.tsx     # Interactive Constitution Reader
│   │   ├── GovernancePage.tsx       # Eze, Ime Ovu, UPA, & Aladinma Overview
│   │   ├── YouthEmpowermentPage.tsx # UYREI Rehab, Vocational Training & Grants
│   │   └── DirectoryPage.tsx        # Combined NGOs, Businesses & Churches Directory
│   │
│   ├── types/
│   │   ├── governance.ts            # Types for Governance Organs & Kindreds
│   │   ├── billboard.ts             # Types for Hero Billboard Campaigns
│   │   ├── directory.ts             # Types for NGOs, Businesses, Churches & Shrines
│   │   └── dispute.ts               # Types for Dispute Submission Forms
│   │
│   ├── App.tsx                      # Main Route Manager
│   ├── main.tsx                     # Entry Point
│   └── index.css                    # Tailwind CSS Imports & Custom Utilities
│
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts