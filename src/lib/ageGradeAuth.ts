// src/lib/ageGradeAuth.ts
//
// ============================================================================
// MOCK AUTHENTICATION — placeholder for a real backend integration
// ============================================================================
// This simulates WhatsApp-number-based chairman authentication entirely in
// the browser, with no server. It exists so the review/approval UI can be
// built and demonstrated end-to-end now, and swapped for a real backend
// later without changing any page component — only the four functions below.
//
// WHAT A REAL IMPLEMENTATION NEEDS:
//   1. A backend server (this cannot run from the browser alone — the WhatsApp
//      Cloud API requires a permanent access token that must never be exposed
//      client-side).
//   2. A verified Meta WhatsApp Business Account + phone number.
//   3. An approved message template for the OTP text (Meta requires
//      pre-approval of business-initiated template messages).
//   4. Backend endpoints this module's functions would call instead of
//      simulating:
//        POST /api/age-grade-auth/request-otp   { phone }
//        POST /api/age-grade-auth/verify-otp    { phone, code }  -> { sessionToken }
//   5. Server-side session storage (this mock uses sessionStorage in the
//      browser, which is fine for a demo but proves nothing about identity).
//
// SIMPLER ALTERNATIVE WORTH CONSIDERING:
//   If the WhatsApp Business API's setup cost (Meta Business verification,
//   template approval, per-conversation pricing) turns out to be more than
//   this project wants to take on, a "magic link" model is much cheaper to
//   build and still WhatsApp-native: UPA Worldwide HQ manually sends each
//   chairman a one-time, unguessable link (e.g. /age-grades/review?token=...)
//   over WhatsApp themselves. No live API integration needed — just a
//   backend that can generate and validate long random tokens. Less
//   self-service to set up, but far less infrastructure to build and pay for.

import { ageGrades } from "@/content/ageGrades";

export interface AgeGradeSession {
  ageGradeId: string;
  ageGradeName: string;
  phone: string;
}

const SESSION_KEY = "upa_age_grade_session_mock_v1";
const OTP_KEY = "upa_age_grade_otp_mock_v1";

function findAgeGradeByPhone(phone: string) {
  const normalized = phone.replace(/\D/g, "");
  return ageGrades.find((ag) => ag.chairmanWhatsapp === normalized);
}

/**
 * MOCK of: POST /api/age-grade-auth/request-otp
 * A real implementation sends a WhatsApp template message containing the
 * code to `phone` via the Cloud API and returns only { ok }. Because there is
 * no backend yet, this mock instead returns the code directly so the flow is
 * testable — clearly labeled as a dev-only shortcut, never something to ship.
 */
export async function requestOtp(
  phone: string
): Promise<{ ok: boolean; message: string; devCode?: string }> {
  const match = findAgeGradeByPhone(phone);
  if (!match) {
    return {
      ok: false,
      message:
        "This number isn't on file as an Age Grade chairman yet. Contact UPA Worldwide Headquarters to get your age grade's chairman number registered.",
    };
  }
  const code = String(Math.floor(100000 + Math.random() * 900000));
  sessionStorage.setItem(OTP_KEY, JSON.stringify({ phone, code, ageGradeId: match.id }));
  return {
    ok: true,
    message: `In production, a WhatsApp message with your code would be sent to ${phone} now.`,
    devCode: code, // TODO: remove once real WhatsApp delivery exists — never expose the code like this in production
  };
}

/**
 * MOCK of: POST /api/age-grade-auth/verify-otp
 */
export async function verifyOtp(
  phone: string,
  code: string
): Promise<{ ok: boolean; message: string }> {
  const raw = sessionStorage.getItem(OTP_KEY);
  if (!raw) return { ok: false, message: "Request a code first." };
  const stored = JSON.parse(raw) as { phone: string; code: string; ageGradeId: string };
  if (stored.phone !== phone || stored.code !== code) {
    return { ok: false, message: "That code doesn't match. Double-check and try again." };
  }
  const ageGrade = ageGrades.find((ag) => ag.id === stored.ageGradeId)!;
  const session: AgeGradeSession = { ageGradeId: ageGrade.id, ageGradeName: ageGrade.name, phone };
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
  sessionStorage.removeItem(OTP_KEY);
  return { ok: true, message: "Verified." };
}

export function getSession(): AgeGradeSession | null {
  const raw = sessionStorage.getItem(SESSION_KEY);
  return raw ? (JSON.parse(raw) as AgeGradeSession) : null;
}

export function logout() {
  sessionStorage.removeItem(SESSION_KEY);
}
