// src/pages/AgeGradeChairmanLoginPage.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShieldCheck, Info } from "lucide-react";
import { requestOtp, verifyOtp } from "@/lib/ageGradeAuth";

const AgeGradeChairmanLoginPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<"phone" | "code">("phone");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [devCode, setDevCode] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const inputClass =
    "w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-900 outline-none transition focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600";
  const labelClass = "mb-1.5 block text-sm font-semibold text-gray-800";

  const handleRequestOtp = async () => {
    setError("");
    setLoading(true);
    const res = await requestOtp(phone.trim());
    setLoading(false);
    if (!res.ok) {
      setError(res.message);
      return;
    }
    setDevCode(res.devCode ?? null);
    setStep("code");
  };

  const handleVerify = async () => {
    setError("");
    setLoading(true);
    const res = await verifyOtp(phone.trim(), code.trim());
    setLoading(false);
    if (!res.ok) {
      setError(res.message);
      return;
    }
    navigate("/community/age-grades/review");
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-4">
      <div className="w-full max-w-sm">
        <div className="mb-6 text-center">
          <ShieldCheck size={32} className="mx-auto text-emerald-700" />
          <h1 className="mt-3 text-xl font-bold text-emerald-950">Age Grade Chairman Login</h1>
          <p className="mt-2 text-sm text-gray-600">
            Verify with the WhatsApp number on file for your age grade.
          </p>
        </div>

        <div className="mb-4 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3">
          <Info size={16} className="mt-0.5 flex-shrink-0 text-amber-600" />
          <p className="text-xs leading-relaxed text-amber-900">
            This is a working prototype of the login flow. Real codes aren't
            sent over WhatsApp yet — until that's connected, the code is shown
            on-screen after you request it.
          </p>
        </div>

        {step === "phone" && (
          <div className="flex flex-col gap-4">
            <div>
              <label className={labelClass}>Your WhatsApp number</label>
              <input
                className={inputClass}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 2348030000000"
              />
            </div>
            {error && <p className="text-xs text-red-600">{error}</p>}
            <button
              onClick={handleRequestOtp}
              disabled={loading || phone.trim().length < 6}
              className="rounded-full bg-emerald-800 px-6 py-3 text-sm font-bold text-white transition hover:bg-emerald-900 disabled:cursor-not-allowed disabled:bg-gray-300"
            >
              {loading ? "Checking…" : "Send verification code"}
            </button>
          </div>
        )}

        {step === "code" && (
          <div className="flex flex-col gap-4">
            {devCode && (
              <div className="rounded-lg border border-gray-200 bg-gray-50 p-3 text-center">
                <p className="text-xs text-gray-500">Prototype code (stands in for the WhatsApp message):</p>
                <p className="mt-1 text-2xl font-bold tracking-widest text-emerald-800">{devCode}</p>
              </div>
            )}
            <div>
              <label className={labelClass}>Enter the code</label>
              <input
                className={inputClass}
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="6-digit code"
              />
            </div>
            {error && <p className="text-xs text-red-600">{error}</p>}
            <button
              onClick={handleVerify}
              disabled={loading || code.trim().length < 6}
              className="rounded-full bg-emerald-800 px-6 py-3 text-sm font-bold text-white transition hover:bg-emerald-900 disabled:cursor-not-allowed disabled:bg-gray-300"
            >
              {loading ? "Verifying…" : "Verify & continue"}
            </button>
          </div>
        )}
      </div>
    </main>
  );
};

export default AgeGradeChairmanLoginPage;
