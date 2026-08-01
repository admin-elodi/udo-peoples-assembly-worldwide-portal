import { useEffect, useState } from "react";

const viewerCounts = [1184, 1196, 1203, 1210, 1218, 1227];

const Billboard = () => {
  const [count, setCount] = useState(viewerCounts[0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount(
        viewerCounts[Math.floor(Math.random() * viewerCounts.length)]
      );
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden bg-stone-950 px-6 py-16 lg:py-24 border-b border-stone-900">
      
      {/* Subdued Minimalist Grid Background */}
      <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]" />

      <div className="relative mx-auto max-w-7xl flex flex-col gap-12 lg:flex-row lg:items-center lg:justify-between">
        
        {/* Left Copy Narrative Block */}
        <div className="flex-1 space-y-8">
          <div className="inline-flex items-center gap-2 border border-stone-800 bg-stone-900/50 px-4 py-1.5 rounded-none">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] uppercase tracking-widest font-semibold text-stone-400">
              Premium Digital Space
            </span>
          </div>

          <h2 className="max-w-xl text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-white leading-[1.15]">
            Put your brand in front of the entire{" "}
            <span className="font-medium text-emerald-400">Udo na Obizi</span> community.
          </h2>

          <p className="max-w-md text-sm text-stone-400 font-light leading-relaxed">
            Promote your modern enterprise to local residents, returning visitors, and the active global Mbaise diaspora through our central digital hub.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <button className="text-xs font-semibold uppercase tracking-widest bg-emerald-500 hover:bg-emerald-400 text-stone-950 px-6 py-3.5 transition-all duration-300">
              Test Your Placement
            </button>
            <button className="text-xs font-semibold uppercase tracking-widest border border-stone-800 hover:border-stone-600 text-white px-6 py-3.5 transition-all duration-300">
              Reserve Space —&gt;
            </button>
          </div>
        </div>

        {/* Minimalist Interactive Mock Billboard Card */}
        <div className="w-full lg:w-[46%]">
          
          {/* Outer Shell Wrapper with Animated Gradient Border Ring */}
          <div className="relative p-[1px] overflow-hidden group">
            
            {/* The intentional subtle animated border background */}
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 via-stone-800 to-yellow-500 opacity-30 blur-sm animate-pulse" />
            
            {/* Card Surface */}
            <div className="relative bg-stone-900/90 border border-stone-800 p-8 backdrop-blur-md transition-all duration-500 group-hover:border-stone-700">
              
              {/* Header Badge */}
              <div className="flex justify-between items-start">
                <span className="text-[9px] uppercase tracking-widest font-bold bg-emerald-950 text-emerald-400 border border-emerald-900/50 px-2.5 py-1">
                  Slot Available
                </span>
                <span className="text-xs text-stone-600 font-light">01 // 03</span>
              </div>

              {/* Showcase Identity Slot */}
              <div className="mt-8 flex items-center gap-5">
                <div className="flex h-16 w-16 items-center justify-center border border-stone-800 bg-stone-950 text-xl font-light text-stone-500">
                  BOX
                </div>
                <div>
                  <h3 className="text-lg font-medium text-stone-200 tracking-tight">
                    Your Business Showcase
                  </h3>
                  <p className="text-xs text-stone-500 font-light mt-0.5">
                    Your clean identity system, curated products, and copy.
                  </p>
                </div>
              </div>

              {/* Interior Sandbox Preview Wireframe */}
              <div className="mt-8 border border-stone-800 bg-stone-950/40 p-6">
                <div className="flex items-center justify-between border-b border-stone-900 pb-3">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-stone-400">
                    Live Wireframe
                  </span>
                  <span className="text-xs text-stone-600">✦</span>
                </div>
                <div className="mt-4 py-6 border border-dashed border-stone-800 text-center">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-stone-300">
                    Your Corporate Logo
                  </h4>
                  <p className="mt-2 text-[11px] text-stone-500 max-w-xs mx-auto font-light">
                    Preview your campaign context instantly prior to formal deployment.
                  </p>
                </div>
              </div>

              {/* Analytics Metadata Row */}
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="border border-stone-800/60 p-4 bg-stone-950/20">
                  <p className="text-[9px] uppercase tracking-widest font-medium text-stone-500">
                    Current Impressions
                  </p>
                  <p className="mt-1 text-xl font-light text-emerald-400 tracking-tight">
                    {count.toLocaleString()}
                  </p>
                </div>
                <div className="border border-stone-800/60 p-4 bg-stone-950/20">
                  <p className="text-[9px] uppercase tracking-widest font-medium text-stone-500">
                    Media Capabilities
                  </p>
                  <p className="mt-1 text-xs text-stone-400 font-light leading-snug">
                    Static imagery, assets, or silent loops.
                  </p>
                </div>
              </div>

              {/* Action Base Footer */}
              <div className="mt-8 flex items-center justify-between border-t border-stone-800 pt-6">
                <span className="text-[11px] text-stone-500 font-light">
                  Next standard intake cycle is active.
                </span>
                <button className="text-xs font-semibold uppercase tracking-wider text-emerald-400 hover:text-emerald-300 transition-colors duration-300">
                  Lock Slot —&gt;
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Billboard;