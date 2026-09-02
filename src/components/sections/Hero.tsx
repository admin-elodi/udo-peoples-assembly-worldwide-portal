// src/components/sections/Hero.tsx
import { Link } from "react-router-dom";
import logo from "@/assets/images/logo-upa.png";

const Hero = () => {
  return (
    <section className="bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Left: dark green panel with the text content */}
        <div className="relative flex items-center justify-center overflow-hidden bg-[#0B2712] px-4 py-20 lg:justify-start lg:px-6 lg:py-28 xl:pl-16">
          {/* subtle longitude/latitude arcs, confined to this panel */}
          <svg
            className="pointer-events-none absolute -right-32 top-1/2 hidden h-[700px] w-[700px] -translate-y-1/2 opacity-[0.07] lg:block"
            viewBox="0 0 400 400"
            fill="none"
          >
            {[60, 120, 180].map((r) => (
              <circle key={r} cx="200" cy="200" r={r} stroke="#F3EFE2" strokeWidth="1" />
            ))}
            <ellipse cx="200" cy="200" rx="180" ry="60" stroke="#F3EFE2" strokeWidth="1" />
            <ellipse cx="200" cy="200" rx="180" ry="120" stroke="#F3EFE2" strokeWidth="1" />
            <line x1="20" y1="200" x2="380" y2="200" stroke="#F3EFE2" strokeWidth="1" />
          </svg>

          <div className="relative max-w-xl text-center lg:text-left">
            <h1 className="text-3xl font-bold leading-tight text-[#F3EFE2] sm:text-4xl xl:text-3xl">
              Udo Peoples' Assembly Worldwide
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-[#9FB8A6] lg:mx-0">
              Governance - Security - Peace & Prosperity Worldwide
            </p>

            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <Link
                to="/membership/register"
                className="w-full rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 px-7 py-3 text-center text-sm font-bold text-emerald-950 shadow-lg transition-transform hover:scale-105 active:scale-95 sm:w-auto"
              >
                Register as Citizen
              </Link>
              <Link
                to="/governance/constitution"
                className="w-full rounded-full border border-[#3E6A4C] px-7 py-3 text-center text-sm font-bold text-[#F3EFE2] transition hover:bg-[#123A1D] sm:w-auto"
              >
                Read the constitution
              </Link>
            </div>
          </div>
        </div>

        {/* Right: white panel with the crest, framed like an emblem plate */}
        <div className="flex items-center justify-center bg-white px-8 py-16 lg:py-0">
          <div className="rounded-2xl border border-gray-200 p-6 shadow-sm sm:p-8">
            <img
              src={logo}
              alt="Crest of Udo Peoples' Assembly Worldwide"
              className="h-40 w-auto sm:h-52"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
