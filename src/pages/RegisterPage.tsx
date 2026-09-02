// src/pages/RegisterPage.tsx
import { useMemo, useState } from "react";
import { MessageCircle, Copy, Check, Info } from "lucide-react";
import { chapters, villages } from "@/content/chapters";

const RegisterPage = () => {
  const [fullName, setFullName] = useState("");
  const [villageName, setVillageName] = useState("");
  const [kindred, setKindred] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [chapterId, setChapterId] = useState("");
  const [copied, setCopied] = useState(false);

  const selectedChapter = chapters.find((c) => c.id === chapterId);
  const kindredOptions = villages.find((v) => v.name === villageName)?.kindreds ?? [];

  const usingFallback = !!chapterId && chapterId !== "worldwide-hq" && !selectedChapter?.whatsapp;
  const targetChapter = usingFallback
    ? chapters.find((c) => c.id === "worldwide-hq")
    : selectedChapter;

  const canSend =
    fullName.trim().length > 1 &&
    !!villageName &&
    !!kindred &&
    phone.trim().length > 3 &&
    !!chapterId;

  const message = useMemo(() => {
    const lines = [
      "New UPA Registration Request",
      `Name: ${fullName || "—"}`,
      `Chapter: ${selectedChapter?.name || "—"}`,
      `Village: ${villageName || "—"}${kindred ? ` (${kindred} kindred)` : ""}`,
      `Phone/WhatsApp: ${phone || "—"}`,
      email ? `Email: ${email}` : null,
      "",
      "Submitted via the UPA Worldwide Portal.",
    ].filter(Boolean);
    return lines.join("\n");
  }, [fullName, selectedChapter, villageName, kindred, phone, email]);

  const waLink = targetChapter?.whatsapp
    ? `https://wa.me/${targetChapter.whatsapp}?text=${encodeURIComponent(message)}`
    : null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable — the textarea below is still selectable manually
    }
  };

  const inputClass =
    "w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-900 outline-none transition focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600";
  const labelClass = "mb-1.5 block text-sm font-semibold text-gray-800";

  return (
    <main className="min-h-screen bg-white text-gray-900">
      <div className="mx-auto max-w-2xl px-4 py-12 lg:px-6">
        <div className="mb-8 border-b border-gray-200 pb-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
            Membership
          </p>
          <h1 className="mt-2 text-2xl font-bold text-emerald-950 md:text-3xl">
            Register as a Citizen
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-gray-600">
            Fill in your details, pick your chapter, and send your registration
            straight to your chapter chairman on WhatsApp — no account needed.
            The chairman confirms your registration directly with you from there.
          </p>
        </div>

        <div className="flex flex-col gap-5">
          <div>
            <label className={labelClass}>Full name</label>
            <input
              className={inputClass}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g. Chinedu Okafor"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Village</label>
              <select
                className={inputClass}
                value={villageName}
                onChange={(e) => {
                  setVillageName(e.target.value);
                  setKindred("");
                }}
              >
                <option value="">Select village</option>
                {villages.map((v) => (
                  <option key={v.name} value={v.name}>{v.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass}>Kindred</label>
              <select
                className={inputClass}
                value={kindred}
                onChange={(e) => setKindred(e.target.value)}
                disabled={!villageName}
              >
                <option value="">
                  {villageName ? "Select kindred" : "Select village first"}
                </option>
                {kindredOptions.map((k) => (
                  <option key={k} value={k}>{k}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Your phone / WhatsApp number</label>
              <input
                className={inputClass}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 0803 000 0000"
              />
            </div>
            <div>
              <label className={labelClass}>Email (optional)</label>
              <input
                className={inputClass}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Chapter</label>
            <select
              className={inputClass}
              value={chapterId}
              onChange={(e) => setChapterId(e.target.value)}
            >
              <option value="">Select your chapter</option>
              {chapters.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          {usingFallback && (
            <div className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3">
              <Info size={16} className="mt-0.5 flex-shrink-0 text-amber-600" />
              <p className="text-xs leading-relaxed text-amber-900">
                {selectedChapter?.name} doesn't have a chairman WhatsApp number on
                file yet, so this will go to UPA Worldwide Headquarters instead,
                who can route it to your chapter.
              </p>
            </div>
          )}

          {chapterId && !targetChapter?.whatsapp && (
            <div className="flex items-start gap-2 rounded-lg border border-gray-200 bg-gray-50 p-3">
              <Info size={16} className="mt-0.5 flex-shrink-0 text-gray-500" />
              <p className="text-xs leading-relaxed text-gray-600">
                No WhatsApp number is on file for this chapter yet. Copy your
                details below and reach out via the Contact page once it's
                available, or check back soon.
              </p>
            </div>
          )}

          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            {waLink ? (
              <a
                href={canSend ? waLink : undefined}
                target="_blank"
                rel="noopener noreferrer"
                aria-disabled={!canSend}
                onClick={(e) => {
                  if (!canSend) e.preventDefault();
                }}
                className={`inline-flex flex-1 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white transition ${
                  canSend
                    ? "bg-[#25D366] hover:bg-[#1ebc59]"
                    : "cursor-not-allowed bg-gray-300"
                }`}
              >
                <MessageCircle size={18} />
                Send to {targetChapter?.leaderTitle?.includes("Chairman") ? "chapter chairman" : "UPA Worldwide"} on WhatsApp
              </a>
            ) : (
              <button
                disabled
                className="flex-1 cursor-not-allowed rounded-full bg-gray-300 px-6 py-3 text-sm font-bold text-white"
              >
                Complete the required fields to continue
              </button>
            )}

            <button
              onClick={handleCopy}
              disabled={!canSend}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-800 px-6 py-3 text-sm font-bold text-emerald-800 transition hover:bg-emerald-50 disabled:cursor-not-allowed disabled:border-gray-300 disabled:text-gray-400"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? "Copied" : "Copy details"}
            </button>
          </div>

          <div>
            <label className={labelClass}>Message preview</label>
            <textarea
              readOnly
              value={message}
              rows={7}
              className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-xs text-gray-600 outline-none"
            />
          </div>
        </div>
      </div>
    </main>
  );
};

export default RegisterPage;
