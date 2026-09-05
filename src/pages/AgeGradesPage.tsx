// src/pages/AgeGradesPage.tsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Layers, Info, MessageSquarePlus, ShieldCheck } from "lucide-react";
import { ageGrades, ageGradesMeta, type AgeGrade } from "@/content/ageGrades";
import { getPublishedOverride } from "@/lib/ageGradeSubmissions";

const FieldRow = ({ label, value }: { label: string; value?: string[] | string }) => {
  const isEmpty = !value || (Array.isArray(value) && value.length === 0);
  return (
    <div className="mt-2">
      <p className="text-[11px] font-bold uppercase tracking-wide text-gray-400">{label}</p>
      {isEmpty ? (
        <p className="text-xs italic text-gray-400">Not yet documented</p>
      ) : Array.isArray(value) ? (
        <ul className="mt-0.5 list-inside list-disc text-sm text-gray-700">
          {value.map((v) => (
            <li key={v}>{v}</li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-gray-700">{value}</p>
      )}
    </div>
  );
};

const AgeGradeCard = ({ ageGrade }: { ageGrade: AgeGrade }) => {
  // Merge in anything a chairman has approved via the review queue on top of
  // the static seed data — see src/lib/ageGradeSubmissions.ts.
  const override = getPublishedOverride(ageGrade.id);
  const yearFormed = override?.yearFormed ?? ageGrade.yearFormed;
  const yearPresented = override?.yearPresentedAtNkwoUdo ?? ageGrade.yearPresentedAtNkwoUdo;
  const notableMembers = [...(ageGrade.notableMembers ?? []), ...(override?.notableMembers ?? [])];
  const projects = [...(ageGrade.projects ?? []), ...(override?.projects ?? [])];

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 rounded-md bg-emerald-100/60 p-1.5 text-emerald-800">
          <Layers size={16} />
        </div>
        <div className="flex-1">
          <p className="text-sm font-bold text-gray-900">{ageGrade.name}</p>
          <FieldRow label="Year Formed" value={yearFormed} />
          <FieldRow label="Presented at Nkwo Udo" value={yearPresented} />
          <FieldRow label="Notable Members" value={notableMembers} />
          <FieldRow label="Projects & Contributions" value={projects} />
          <Link
            to={`/community/age-grades/suggest?ageGrade=${ageGrade.id}`}
            className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:underline"
          >
            <MessageSquarePlus size={13} />
            Suggest info for this age grade
          </Link>
        </div>
      </div>
    </div>
  );
};

const AgeGradesPage = () => {
  const [query, setQuery] = useState("");

  const filtered = ageGrades.filter((ag) =>
    ag.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <main className="min-h-screen bg-white text-gray-900">
      <div className="mx-auto max-w-5xl px-4 py-10 lg:px-6">
        <div className="mb-8 border-b border-gray-200 pb-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-emerald-700">
              <Layers size={14} />
              <span>Community</span>
            </div>
            <Link
              to="/community/age-grades/chairman-login"
              className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-emerald-700"
            >
              <ShieldCheck size={14} />
              Chairman login
            </Link>
          </div>
          <h1 className="mt-2 text-2xl font-bold text-emerald-950 md:text-3xl">
            {ageGradesMeta.title}
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-gray-600">
            {ageGradesMeta.intro}
          </p>
          <p className="mt-2 text-xs text-gray-500">{ageGradesMeta.meetingNote}</p>
        </div>

        <div className="mb-6 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3">
          <Info size={16} className="mt-0.5 flex-shrink-0 text-amber-600" />
          <p className="text-xs leading-relaxed text-amber-900">
            Most of the {ageGrades.length} age grades below are still listed by name only. Each
            age grade's chairman can log in with their WhatsApp number to review and publish
            member-submitted information — or anyone can suggest info for chairman review
            using the link on each card below.
          </p>
        </div>

        <div className="mb-6 flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2">
          <Search size={16} className="text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search age grades by name..."
            className="w-full text-sm outline-none placeholder:text-gray-400"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {filtered.map((ageGrade) => (
            <AgeGradeCard key={ageGrade.id} ageGrade={ageGrade} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-10 text-center text-sm text-gray-400">
            No age grade matches "{query}".
          </p>
        )}
      </div>
    </main>
  );
};

export default AgeGradesPage;
