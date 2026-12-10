// src/components/sections/BillBoard.tsx
import featuredImage from '@assets/images/hero-art.png'; 

export default function BillBoard() {
  return (
    // Added side borders (border-x) to frame the space
    <div className="w-full bg-white border-x-[8px] border-y-[8px] border-oar-dark shadow-sm relative">
      
      {/* TOP CAPTION BAR */}
      <div className="w-full bg-oar-dark/70 text-white flex items-center justify-between px-6 py-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-ochre animate-pulse" />
          <p className="text-xs md:text-sm font-bold uppercase tracking-[0.3em] text-white/90">
            Official OAR Billboard
          </p>
        </div>
      </div>

      {/* THE ARTWORK */}
      <div className="relative w-full h-[250px] md:h-[450px] overflow-hidden group bg-gray-100">
        <img 
          src={featuredImage} 
          alt="Village of Masquerades" 
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        
        {/* Optional: Add a subtle "For Sale" or "Available" tag if the goal is sales */}
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur text-oar-dark px-3 py-1 text-[10px] font-bold uppercase tracking-wider">
          Available for Acquisition
        </div>
      </div>

      {/* METADATA BLOCK */}
      <div className="w-full bg-white px-6 py-6 border-b border-gray-200">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl md:text-4xl text-oar-dark mb-2">
              Village of Masquerades
            </h1>
            <p className="text-sm md:text-base text-gray-600 uppercase tracking-widest">
              <span className="font-bold text-oar-dark">Artist:</span> Bona &nbsp;|&nbsp; 
              <span className="font-bold text-oar-dark ml-2">Medium:</span> Acrylic on Canvas &nbsp;|&nbsp; 
              <span className="font-bold text-oar-dark ml-2">Year:</span> 2000
            </p>
          </div>
          
          {/* The OAR Review Button (Anchors to the review text) */}
          <div className="mt-4 md:mt-0">
            <a 
              href="#review-text" 
              className="inline-flex items-center gap-2 bg-ochre text-white border border-ochre px-6 py-2.5 text-xs font-bold uppercase tracking-wider rounded-sm hover:bg-ochre-dark hover:border-ochre-dark transition-all shadow-sm"
            >
              Read OAR Review
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}