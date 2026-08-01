import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Menu,
  X,
  Search,
  Globe,
  MessageCircle,
  Megaphone,
  FileText,
  ChevronDown,
  ShieldAlert,
  Scale,
  GraduationCap,
  HeartPulse,
  Users,
  Building2,
  BookOpen,
  Landmark,
  HeartHandshake,
  Shield,
  Briefcase,
} from "lucide-react";

import logo from "@/assets/images/udo-logo.png";

interface ChildNavItem {
  label: string;
  href: string;
  description?: string;
  icon?: React.ComponentType<{ size?: number; className?: string }>;
}

interface NavItem {
  label: string;
  href?: string;
  badge?: string;
  children?: ChildNavItem[];
}

const navigationStructure: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Peace & Security",
    badge: "Urgent",
    children: [
      {
        label: "Conflict & Dispute Resolution",
        href: "/peace/dispute-resolution",
        description: "Submit land, boundary, or customary disputes to Ime Ovu & Ndi Ichie.",
        icon: Scale,
      },
      {
        label: "Vigilante & Security Network",
        href: "/peace/security",
        description: "Community policing alerts, emergency contacts, and threat reporting.",
        icon: ShieldAlert,
      },
      {
        label: "Youth Rehab & Anti-Drug Center",
        href: "/peace/youth-rehabilitation",
        description: "Support programs, counseling, and crime reduction initiatives.",
        icon: HeartHandshake,
      },
    ],
  },
  {
    label: "Governance & Law",
    children: [
      {
        label: "Ugwu Eze & Eze-in-Council",
        href: "/governance/eze-council",
        description: "Traditional ruler, court proceedings, and chieftaincy affairs.",
        icon: Landmark,
      },
      {
        label: "Ime Ovu & Kindred Reps",
        href: "/governance/ime-ovu",
        description: "Elected kindred representatives across the 13 kindreds.",
        icon: Users,
      },
      {
        label: "Ikenga Udo Assembly (UPA)",
        href: "/governance/upa",
        description: "Legislative decisions, annual budget, and community policies.",
        icon: Building2,
      },
      {
        label: "1999/2007 Constitution",
        href: "/governance/constitution",
        description: "The binding supreme document of Udo Autonomous Community.",
        icon: FileText,
      },
      {
        label: "Aladinma Village Courts",
        href: "/governance/aladinma",
        description: "Land custodians for Umunnorie, Umuofor, and Uhuala.",
        icon: Shield,
      },
    ],
  },
  {
    label: "Development",
    children: [
      {
        label: "Education & Teacher Advancement",
        href: "/development/education",
        description: "Student scholarships, school upgrade funds, and teacher support.",
        icon: GraduationCap,
      },
      {
        label: "Community Health",
        href: "/development/health",
        description: "Medical outreach, health centers, and maternal care initiatives.",
        icon: HeartPulse,
      },
      {
        label: "Youth Skills & Empowerment",
        href: "/development/youth-empowerment",
        description: "Vocational training, trade grants, and sporting activities.",
        icon: BookOpen,
      },
      {
        label: "Business & Economic Hub",
        href: "/development/business-hub",
        description: "Local commerce, Nkwo Udo market development, and investments.",
        icon: Briefcase,
      },
    ],
  },
  {
    label: "Community",
    children: [
      {
        label: "Heritage & 13 Kindreds",
        href: "/community/heritage",
        description: "History of Umunnorie, Umuofor, Uhuala and customary values.",
        icon: Users,
      },
      {
        label: "Diaspora Union",
        href: "/community/diaspora",
        description: "Global Udo citizens network and home-development contributions.",
        icon: Globe,
      },
      {
        label: "WhatsApp & Contacts Directory",
        href: "/community/directory",
        description: "Connect with leadership, age grades, and village executives.",
        icon: MessageCircle,
      },
      {
        label: "News & Announcements",
        href: "/community/news",
        description: "Official bulletins, Eze proclamations, and Udo Day events.",
        icon: Megaphone,
      },
    ],
  },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  const toggleMobileDropdown = (label: string) => {
    setMobileExpanded(mobileExpanded === label ? null : label);
  };

  return (
    <header className="w-full bg-white shadow-sm border-b border-gray-200 relative z-50">
      {/* TOP UTILITY BAR */}
      <div className="bg-emerald-950 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-2.5 text-xs sm:text-sm md:flex-row">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
            <p className="tracking-wide text-emerald-100 font-medium">
              Udo Peoples' Assembly (UPA) Worldwide Portal
            </p>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 flex-wrap justify-center">
            <Link
              to="/peace/dispute-resolution"
              className="flex items-center gap-1.5 text-xs text-amber-300 font-semibold hover:text-amber-200 transition"
            >
              <Scale size={14} className="text-amber-400" />
              <span>Report Conflict / File Dispute</span>
            </Link>

            <div className="h-3 w-px bg-emerald-800 hidden sm:block" />

            <button className="group relative inline-flex items-center gap-1.5 rounded-sm bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 px-3 py-1 text-xs font-bold text-emerald-950 shadow-md transition-all duration-300 hover:scale-105 active:scale-95">
              <Megaphone size={13} className="animate-pulse text-emerald-950" />
              <span className="tracking-wide uppercase">Reserve Billboard</span>
            </button>

            <Link
              to="/governance/constitution"
              className="hidden md:flex items-center gap-1.5 text-xs text-emerald-100 transition hover:text-amber-300"
            >
              <FileText size={15} />
              <span>2007 Constitution</span>
            </Link>

            <button
              aria-label="Global Diaspora Portal"
              className="transition hover:text-amber-300 text-emerald-200"
              title="Global Diaspora Portal"
            >
              <Globe size={17} />
            </button>

            <button
              aria-label="Community Chat"
              className="transition hover:text-amber-300 text-emerald-200"
              title="Community Chat"
            >
              <MessageCircle size={17} />
            </button>
          </div>
        </div>
      </div>

      {/* MAIN NAVBAR */}
      <nav className="bg-white">
        <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between px-4 lg:px-6">
          {/* BRAND LOGO & MOTTO */}
          <Link to="/" className="flex items-center gap-3 flex-shrink-0">
            <img
              src={logo}
              alt="Udo Autonomous Community Logo"
              className="h-12 md:h-14 w-auto object-contain"
            />

            <div className="hidden md:block">
              <h1 className="text-lg font-bold text-emerald-950 tracking-tight whitespace-nowrap">
                Udo Autonomous Community
              </h1>
              <p className="text-[11px] font-semibold text-emerald-800 uppercase tracking-wide">
                Ofo na Ogu, Udo Zuruoha, Na Oganihu
              </p>
              <p className="text-[10px] text-gray-500 italic">
                (Peace, Justice and Progress) • Ezinihitte Mbaise
              </p>
            </div>
          </Link>

          {/* MOBILE CONSTITUTION BUTTON */}
          <div className="flex lg:hidden items-center mx-2">
            <Link
              to="/governance/constitution"
              className="inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold text-emerald-900 bg-emerald-50 border border-emerald-200 active:scale-95"
            >
              <FileText size={13} className="text-emerald-700" />
              <span>View Constitution</span>
            </Link>
          </div>

          {/* DESKTOP NAVIGATION MENU */}
          <ul className="hidden lg:flex flex-1 justify-center items-center gap-1 xl:gap-2 px-4">
            {navigationStructure.map((item) => (
              <li
                key={item.label}
                className="relative py-6"
                onMouseEnter={() => setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                {item.children ? (
                  <button className="flex items-center gap-1 px-3 py-2 text-[15px] font-semibold text-gray-800 transition-colors hover:text-emerald-700 rounded-md hover:bg-emerald-50/60">
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className="ml-1 rounded-full bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800 border border-amber-300">
                        {item.badge}
                      </span>
                    )}
                    <ChevronDown size={15} className="text-gray-500" />
                  </button>
                ) : (
                  <Link
                    to={item.href!}
                    className="block px-3 py-2 text-[15px] font-semibold text-gray-800 transition-colors hover:text-emerald-700 rounded-md hover:bg-emerald-50/60"
                  >
                    {item.label}
                  </Link>
                )}

                {/* MEGA DROPDOWN MENU WITH ICONS */}
                {item.children && activeDropdown === item.label && (
                  <div className="absolute top-full left-0 w-80 rounded-xl bg-white p-2 shadow-2xl border border-gray-100 transition-all duration-200 animate-in fade-in slide-in-from-top-2">
                    <div className="flex flex-col gap-1">
                      {item.children.map((child) => {
                        const Icon = child.icon;
                        return (
                          <Link
                            key={child.label}
                            to={child.href}
                            className="group flex items-start gap-3 rounded-lg p-2.5 transition hover:bg-emerald-50/80"
                          >
                            {Icon && (
                              <div className="mt-0.5 rounded-md bg-emerald-100/60 p-1.5 text-emerald-800 group-hover:bg-emerald-700 group-hover:text-white transition-colors">
                                <Icon size={16} />
                              </div>
                            )}
                            <div>
                              <p className="text-sm font-bold text-gray-900 group-hover:text-emerald-800">
                                {child.label}
                              </p>
                              {child.description && (
                                <p className="text-xs text-gray-500 line-clamp-2 mt-0.5">
                                  {child.description}
                                </p>
                              )}
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>

          {/* DESKTOP ACTIONS */}
          <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
            <button
              aria-label="Search portal"
              className="rounded-full p-2.5 text-gray-600 transition hover:bg-gray-100 hover:text-emerald-800"
            >
              <Search size={19} />
            </button>

            <Link
              to="/membership/register"
              className="rounded-full bg-emerald-800 px-5 py-2.5 text-sm font-bold text-white transition-all duration-300 hover:bg-emerald-900 hover:shadow-lg active:scale-95"
            >
              Register Citizen
            </Link>
          </div>

          {/* MOBILE CONTROLS */}
          <div className="flex items-center gap-1 lg:hidden">
            <button
              aria-label="Search"
              className="rounded-full p-2 text-gray-700 hover:bg-gray-100 transition"
            >
              <Search size={22} />
            </button>

            <button
              aria-label="Toggle Menu"
              onClick={() => setMenuOpen(!menuOpen)}
              className="rounded-xl p-2 transition hover:bg-emerald-50"
            >
              {menuOpen ? (
                <X size={32} className="text-emerald-950" />
              ) : (
                <Menu size={32} className="text-emerald-950" />
              )}
            </button>
          </div>
        </div>

        {/* MOBILE NAVIGATION DRAWER */}
        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out lg:hidden bg-white border-t border-gray-100 ${
            menuOpen ? "max-h-[85vh] overflow-y-auto" : "max-h-0"
          }`}
        >
          <div className="px-4 py-3 flex flex-col gap-2">
            {navigationStructure.map((item) => (
              <div key={item.label} className="border-b border-gray-100 last:border-none">
                {item.children ? (
                  <div>
                    <button
                      onClick={() => toggleMobileDropdown(item.label)}
                      className="flex w-full items-center justify-between py-3.5 text-left font-bold text-gray-800"
                    >
                      <span className="flex items-center gap-2">
                        {item.label}
                        {item.badge && (
                          <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                            {item.badge}
                          </span>
                        )}
                      </span>
                      <ChevronDown
                        size={18}
                        className={`text-gray-500 transition-transform duration-200 ${
                          mobileExpanded === item.label ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {mobileExpanded === item.label && (
                      <div className="ml-2 border-l-2 border-emerald-600 pl-3 pb-3 flex flex-col gap-2">
                        {item.children.map((child) => {
                          const Icon = child.icon;
                          return (
                            <Link
                              key={child.label}
                              to={child.href}
                              className="py-2 text-sm font-medium text-gray-700 hover:text-emerald-800 flex items-start gap-2.5"
                            >
                              {Icon && (
                                <Icon size={16} className="text-emerald-700 mt-0.5 flex-shrink-0" />
                              )}
                              <div>
                                <p className="font-semibold text-gray-900">{child.label}</p>
                                {child.description && (
                                  <p className="text-xs text-gray-500 mt-0.5">
                                    {child.description}
                                  </p>
                                )}
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    to={item.href!}
                    className="block py-3.5 font-bold text-gray-800 hover:text-emerald-800"
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}

            <div className="pt-4 pb-6 flex flex-col gap-3">
              <Link
                to="/peace/dispute-resolution"
                className="flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-3 font-bold text-emerald-950 shadow-sm"
              >
                <ShieldAlert size={18} />
                <span>File Security or Dispute Report</span>
              </Link>

              <Link
                to="/membership/register"
                className="flex items-center justify-center rounded-xl bg-emerald-800 py-3 font-bold text-white shadow-md hover:bg-emerald-900"
              >
                Register Citizen ID
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;