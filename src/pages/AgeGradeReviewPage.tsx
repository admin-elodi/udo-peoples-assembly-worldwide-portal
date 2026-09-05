// src/pages/AgeGradeReviewPage.tsx
import { useEffect, useState } from "react";
import { Navigate, Link } from "react-router-dom";
import { Check, X, LogOut } from "lucide-react";
import { getSession, logout } from "@/lib/ageGradeAuth";
import {
  getPendingForAgeGrade,
  approveSubmission,
  rejectSubmission,
  type Submission,
} from "@/lib/ageGradeSubmissions";

const FIELD_LABELS: Record<string, string> = {
  yearFormed: "Year formed",
  yearPresentedAtNkwoUdo: "Year presented at Nkwo Udo",
  notableMember: "Notable member",
  project: "Project / contribution",
};

const AgeGradeReviewPage = () => {
  const session = getSession();
  const [pending, setPending] = useState<Submission[]>([]);

  useEffect(() => {
    if (session) setPending(getPendingForAgeGrade(session.ageGradeId));
  }, [session]);

  if (!session) return <Navigate to="/community/age-grades/chairman-login" replace />;

  const refresh = () => setPending(getPendingForAgeGrade(session.ageGradeId));

  return (
    <main className="min-h-screen bg-white text-gray-900">
      <div className="mx-auto max-w-2xl px-4 py-12 lg:px-6">
        <div className="mb-8 flex items-start justify-between border-b border-gray-200 pb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
              Chairman Review Queue
            </p>
            <h1 className="mt-2 text-2xl font-bold text-emerald-950">{session.ageGradeName}</h1>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-1.5 rounded-full border border-gray-300 px-3 py-1.5 text-xs font-semibold text-gray-600 hover:bg-gray-50"
          >
            <LogOut size={14} /> Log out
          </button>
        </div>

        {pending.length === 0 ? (
          <p className="text-sm text-gray-500">No pending submissions right now.</p>
        ) : (
          <div className="flex flex-col gap-4">
            {pending.map((s) => (
              <div key={s.id} className="rounded-xl border border-gray-200 p-4">
                <p className="text-xs font-bold uppercase tracking-wide text-gray-400">
                  {FIELD_LABELS[s.field]}
                </p>
                <p className="mt-1 text-sm text-gray-900">{s.value}</p>
                {s.submitterName && (
                  <p className="mt-1 text-xs text-gray-400">Suggested by {s.submitterName}</p>
                )}
                <div className="mt-3 flex gap-2">
                  <button
                    onClick={() => {
                      approveSubmission(s.id);
                      refresh();
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-emerald-700 px-4 py-1.5 text-xs font-bold text-white hover:bg-emerald-800"
                  >
                    <Check size={14} /> Approve & publish
                  </button>
                  <button
                    onClick={() => {
                      rejectSubmission(s.id);
                      refresh();
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-gray-300 px-4 py-1.5 text-xs font-bold text-gray-600 hover:bg-gray-50"
                  >
                    <X size={14} /> Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <Link
          to="/community/age-grades"
          className="mt-8 inline-block text-sm font-semibold text-emerald-700 hover:underline"
        >
          ← Back to Age Grades
        </Link>
      </div>
    </main>
  );
};

export default AgeGradeReviewPage;
