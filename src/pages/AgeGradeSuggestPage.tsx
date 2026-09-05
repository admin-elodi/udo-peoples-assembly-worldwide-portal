// src/pages/AgeGradeSuggestPage.tsx
import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Send, CheckCircle2 } from "lucide-react";
import { ageGrades } from "@/content/ageGrades";
import { submitContribution, type SubmissionField } from "@/lib/ageGradeSubmissions";

const FIELD_OPTIONS: { value: SubmissionField; label: string; placeholder: string }[] = [
  { value: "yearFormed", label: "Year formed", placeholder: "e.g. 1988" },
  { value: "yearPresentedAtNkwoUdo", label: "Year presented at Nkwo Udo", placeholder: "e.g. 1990" },
  { value: "notableMember", label: "A notable member (add one)", placeholder: "e.g. Chief John Nwosu" },
  { value: "project", label: "A project or contribution (add one)", placeholder: "e.g. Built the Nkwo Udo market shed" },
];

const AgeGradeSuggestPage = () => {
  const [searchParams] = useSearchParams();
  const preselected = searchParams.get("ageGrade") ?? "";

  const [ageGradeId, setAgeGradeId] = useState(preselected);
  const [field, setField] = useState<SubmissionField>("yearFormed");
  const [value, setValue] = useState("");
  const [submitterName, setSubmitterName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const canSubmit = !!ageGradeId && value.trim().length > 0;
  const ageGradeName = ageGrades.find((a) => a.id === ageGradeId)?.name;

  const handleSubmit = () => {
    if (!canSubmit) return;
    submitContribution({ ageGradeId, field, value: value.trim(), submitterName: submitterName.trim() || undefined });
    setSubmitted(true);
  };

  const inputClass =
    "w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-900 outline-none transition focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600";
  const labelClass = "mb-1.5 block text-sm font-semibold text-gray-800";

  if (submitted) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-white px-4 text-center">
        <div className="max-w-md">
          <CheckCircle2 size={40} className="mx-auto text-emerald-600" />
          <h1 className="mt-4 text-xl font-bold text-emerald-950">Thank you</h1>
          <p className="mt-2 text-sm text-gray-600">
            Your suggestion for {ageGradeName} has been sent to that age grade's
            chairman for review. It'll appear on the page once approved.
          </p>
          <Link
            to="/community/age-grades"
            className="mt-6 inline-block rounded-full bg-emerald-800 px-6 py-2.5 text-sm font-bold text-white hover:bg-emerald-900"
          >
            Back to Age Grades
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white text-gray-900">
      <div className="mx-auto max-w-xl px-4 py-12 lg:px-6">
        <div className="mb-8 border-b border-gray-200 pb-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">Age Grades</p>
          <h1 className="mt-2 text-2xl font-bold text-emerald-950">Suggest information</h1>
          <p className="mt-3 text-sm leading-relaxed text-gray-600">
            Know something about an age grade that isn't documented yet? Add it
            here — it goes to that age grade's chairman for review before it's
            published, not straight onto the page.
          </p>
        </div>

        <div className="flex flex-col gap-5">
          <div>
            <label className={labelClass}>Age grade</label>
            <select className={inputClass} value={ageGradeId} onChange={(e) => setAgeGradeId(e.target.value)}>
              <option value="">Select an age grade</option>
              {ageGrades.map((ag) => (
                <option key={ag.id} value={ag.id}>{ag.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelClass}>What kind of information?</label>
            <select
              className={inputClass}
              value={field}
              onChange={(e) => setField(e.target.value as SubmissionField)}
            >
              {FIELD_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelClass}>Details</label>
            <input
              className={inputClass}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder={FIELD_OPTIONS.find((o) => o.value === field)?.placeholder}
            />
          </div>

          <div>
            <label className={labelClass}>Your name (optional)</label>
            <input
              className={inputClass}
              value={submitterName}
              onChange={(e) => setSubmitterName(e.target.value)}
              placeholder="So the chairman knows who to ask if there are questions"
            />
          </div>

          <button
            onClick={handleSubmit}
            disabled={!canSubmit}
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-emerald-800 px-6 py-3 text-sm font-bold text-white transition hover:bg-emerald-900 disabled:cursor-not-allowed disabled:bg-gray-300"
          >
            <Send size={16} />
            Submit for review
          </button>

          <p className="text-center text-xs text-gray-400">
            Are you an age grade chairman?{" "}
            <Link to="/community/age-grades/chairman-login" className="font-semibold text-emerald-700 hover:underline">
              Log in to review submissions
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
};

export default AgeGradeSuggestPage;
