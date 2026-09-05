// src/lib/ageGradeSubmissions.ts
//
// ============================================================================
// MOCK DATASTORE — placeholder for a real backend database
// ============================================================================
// Stands in for a real submissions table + moderation workflow, using
// localStorage so the suggest → review → approve → publish loop can be
// demonstrated fully in the browser. A real backend needs:
//   POST   /api/age-grade-submissions            { ageGradeId, field, value, submitterName? }
//   GET    /api/age-grade-submissions?ageGradeId= (chairman-authenticated)
//   POST   /api/age-grade-submissions/:id/approve (chairman-authenticated)
//   POST   /api/age-grade-submissions/:id/reject  (chairman-authenticated)
// plus a real table for the "published overrides" this mock keeps in
// localStorage under PUBLISHED_KEY — in production that step would instead
// update the actual age grade record in the database directly.

export type SubmissionField = "yearFormed" | "yearPresentedAtNkwoUdo" | "notableMember" | "project";

export interface Submission {
  id: string;
  ageGradeId: string;
  field: SubmissionField;
  value: string;
  submitterName?: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
}

const SUBMISSIONS_KEY = "upa_age_grade_submissions_mock_v1";
const PUBLISHED_KEY = "upa_age_grade_published_overrides_mock_v1";

function readAll(): Submission[] {
  const raw = localStorage.getItem(SUBMISSIONS_KEY);
  return raw ? (JSON.parse(raw) as Submission[]) : [];
}

function writeAll(items: Submission[]) {
  localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(items));
}

export function submitContribution(input: {
  ageGradeId: string;
  field: SubmissionField;
  value: string;
  submitterName?: string;
}): Submission {
  const submission: Submission = {
    id: `sub_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    status: "pending",
    createdAt: new Date().toISOString(),
    ...input,
  };
  writeAll([...readAll(), submission]);
  return submission;
}

export function getPendingForAgeGrade(ageGradeId: string): Submission[] {
  return readAll().filter((s) => s.ageGradeId === ageGradeId && s.status === "pending");
}

export interface PublishedOverride {
  yearFormed?: string;
  yearPresentedAtNkwoUdo?: string;
  notableMembers: string[];
  projects: string[];
}

function readPublished(): Record<string, PublishedOverride> {
  const raw = localStorage.getItem(PUBLISHED_KEY);
  return raw ? JSON.parse(raw) : {};
}

function writePublished(data: Record<string, PublishedOverride>) {
  localStorage.setItem(PUBLISHED_KEY, JSON.stringify(data));
}

export function getPublishedOverride(ageGradeId: string): PublishedOverride | undefined {
  return readPublished()[ageGradeId];
}

export function approveSubmission(id: string) {
  const all = readAll();
  const submission = all.find((s) => s.id === id);
  if (!submission) return;

  submission.status = "approved";
  writeAll(all);

  const published = readPublished();
  const existing: PublishedOverride = published[submission.ageGradeId] ?? {
    notableMembers: [],
    projects: [],
  };

  if (submission.field === "yearFormed") existing.yearFormed = submission.value;
  else if (submission.field === "yearPresentedAtNkwoUdo") existing.yearPresentedAtNkwoUdo = submission.value;
  else if (submission.field === "notableMember") existing.notableMembers = [...existing.notableMembers, submission.value];
  else if (submission.field === "project") existing.projects = [...existing.projects, submission.value];

  published[submission.ageGradeId] = existing;
  writePublished(published);
}

export function rejectSubmission(id: string) {
  const all = readAll();
  const submission = all.find((s) => s.id === id);
  if (!submission) return;
  submission.status = "rejected";
  writeAll(all);
}
