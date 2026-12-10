// src/components/layout/Footer.tsx
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-oar-light text-gray-600 pt-16 pb-8 border-t-[6px] border-ochre mt-auto">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16 text-center md:text-left">
        
        {/* Brand Column */}
        <div className="lg:col-span-2 flex flex-col items-center md:items-start">
          <Link to="/" className="flex items-center gap-3 mb-6 group">
            <div className="w-8 h-8 rounded-full border border-ochre flex items-center justify-center group-hover:bg-ochre/10 transition-colors">
              <span className="text-ochre text-xs">✦</span>
            </div>
            <span className="font-serif text-3xl text-oar-dark tracking-wide">OAR</span>
          </Link>
          
          <p className="text-sm mb-6 max-w-sm leading-relaxed">
            Making the still arts as emotionally available as film, music, and drama. Documenting cultural memory for artists, collectors, and the public.
          </p>

          <div className="flex gap-4 mb-8 text-gray-400 text-sm font-medium tracking-widest justify-center md:justify-start">
            <span className="cursor-pointer hover:text-ochre transition-colors">IG</span>
            <span className="cursor-pointer hover:text-ochre transition-colors">X</span>
            <span className="cursor-pointer hover:text-ochre transition-colors">FB</span>
            <span className="cursor-pointer hover:text-ochre transition-colors">LI</span>
          </div>

          <div className="mt-8 pt-8 border-t border-oar-border w-full flex flex-col items-center md:items-start">
            <p className="text-sm text-oar-dark mb-3 font-medium">Ready to give your work a voice?</p>
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 text-ochre hover:text-ochre-dark transition-colors text-xs font-bold uppercase tracking-wider group"
            >
              Start a Conversation 
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Platform Links */}
        <div>
          <h4 className="text-oar-dark font-bold mb-6 text-xs uppercase tracking-[0.2em]">Platform</h4>
          <ul className="space-y-4 text-sm font-medium tracking-wide">
            <li><Link to="/" className="hover:text-ochre transition-colors">The OAR Method</Link></li>
            <li><Link to="/" className="hover:text-ochre transition-colors">OAR Takes</Link></li>
            <li><Link to="/" className="hover:text-ochre transition-colors">The Archive</Link></li>
          </ul>
        </div>

        {/* For Artists Links */}
        <div>
          <h4 className="text-oar-dark font-bold mb-6 text-xs uppercase tracking-[0.2em]">For Artists</h4>
          <ul className="space-y-4 text-sm font-medium tracking-wide">
            <li><span className="text-gray-400 cursor-not-allowed">Artist Directory</span></li>
            <li><Link to="/" className="hover:text-ochre transition-colors">Pitch Your Work</Link></li>
            <li><span className="text-gray-400 cursor-not-allowed">Request a Studio Visit</span></li>
          </ul>
        </div>

        {/* For Collectors Links */}
        <div>
          <h4 className="text-oar-dark font-bold mb-6 text-xs uppercase tracking-[0.2em]">For Collectors</h4>
          <ul className="space-y-4 text-sm font-medium tracking-wide">
            <li><span className="text-gray-400 cursor-not-allowed">Document Your Folio</span></li>
            <li><span className="text-gray-400 cursor-not-allowed">Partner Galleries</span></li>
            <li><span className="text-gray-400 cursor-not-allowed">Exhibitions</span></li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-oar-border flex flex-col items-center md:flex-row md:justify-between text-xs text-gray-500 tracking-wide">
        <div className="flex gap-6 mb-6 md:mb-0">
          <span className="cursor-not-allowed">Terms of Service</span>
          <span className="cursor-not-allowed">Privacy Policy</span>
        </div>
        
        <div className="flex flex-col items-center md:items-end gap-2 text-center md:text-right">
          <p>© {new Date().getFullYear()} OAR (Organic Art Reviews). All rights reserved.</p>
          <p className="text-[11px] text-gray-400">
            Built by <span className="font-bold text-oar-dark">Jungle X</span> • 0813 657 3235
          </p>
        </div>
      </div>
    </footer>
  );
}