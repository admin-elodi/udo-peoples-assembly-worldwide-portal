// src/pages/ConstitutionPage.tsx
import { useState } from "react";
import { Download, Printer, FileText, ChevronRight } from "lucide-react";
import {
  constitutionSections,
  constitutionMeta,
  PDF_DOWNLOAD_PATH,
} from "@/content/constitution";

const ConstitutionPage = () => {
  const [activeId, setActiveId] = useState(constitutionSections[0].id);

  const handlePrint = () => window.print();

  return (
    <main className="min-h-screen bg-white text-gray-900">
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-6">
      {/* PAGE HEADER */}
      <div className="mb-8 border-b border-gray-200 pb-6">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-emerald-700">
          <FileText size={14} />
          <span>Governance &amp; Law</span>
        </div>
        <h1 className="mt-2 text-2xl font-bold text-emerald-950 md:text-3xl">
          {constitutionMeta.title}
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          {constitutionMeta.citation} &middot; Signed by{" "}
          {constitutionMeta.signatory} &middot; {constitutionMeta.dateSigned}
        </p>

        <div className="mt-4 flex flex-wrap gap-3 print:hidden">
          <a
            href={PDF_DOWNLOAD_PATH}
            download
            className="inline-flex items-center gap-2 rounded-full bg-emerald-800 px-4 py-2 text-sm font-bold text-white transition hover:bg-emerald-900"
          >
            <Download size={16} />
            Download signed PDF
          </a>
          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-2 rounded-full border border-emerald-800 px-4 py-2 text-sm font-bold text-emerald-800 transition hover:bg-emerald-50"
          >
            <Printer size={16} />
            Print this page
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[260px_1fr]">
        {/* TABLE OF CONTENTS */}
        <nav
          aria-label="Table of contents"
          className="print:hidden lg:sticky lg:top-24 lg:h-fit"
        >
          <p className="mb-2 text-xs font-bold uppercase tracking-wide text-gray-400">
            Contents
          </p>
          <ul className="flex flex-col gap-1 border-l border-gray-200 text-sm">
            {constitutionSections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  onClick={() => setActiveId(section.id)}
                  className={`flex items-center gap-1.5 -ml-px border-l-2 py-1.5 pl-3 transition ${
                    activeId === section.id
                      ? "border-emerald-700 font-semibold text-emerald-800"
                      : "border-transparent text-gray-600 hover:border-gray-300 hover:text-emerald-800"
                  }`}
                >
                  <ChevronRight size={12} className="flex-shrink-0" />
                  <span>{section.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* CONSTITUTION BODY */}
        <article className="prose prose-emerald max-w-none prose-headings:text-emerald-950 prose-headings:font-bold">
          {constitutionSections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="mb-10 scroll-mt-24"
            >
              <h2 className="text-lg font-bold text-emerald-950 md:text-xl">
                {section.title}
              </h2>
              <div className="mt-3 flex flex-col gap-3">
                {section.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-[15px] leading-relaxed text-gray-700"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </article>
      </div>
    </div>
    </main>
  );
};

export default ConstitutionPage;