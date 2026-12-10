// src/components/sections/Hero.tsx
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    // Added id="review-text" to act as the anchor target for the Billboard button.
    // Added scroll-mt-12 so the sticky headers or browser edge don't cover the text.
    <section id="review-text" className="bg-white pb-24 pt-8 w-full overflow-hidden scroll-mt-12">
      
      {/* THE REVIEW TEXT */}
      <article className="max-w-3xl mx-auto px-6 md:px-8 text-[1.1rem] md:text-xl text-gray-700 leading-[1.8] md:leading-relaxed space-y-8 font-serif mt-8 md:mt-12">
        
        {/* Author Tag */}
        <div className="flex items-center gap-4 mb-8 pb-8 border-b border-gray-100">
           <div className="w-12 h-12 rounded-full bg-oar-dark text-white flex shrink-0 items-center justify-center font-sans font-bold text-lg">
             M
           </div>
           <div>
             <p className="text-xs font-bold uppercase tracking-widest text-ochre">Written By</p>
             <p className="font-sans font-medium text-oar-dark text-lg">MC Bar Beach</p>
           </div>
        </div>

        {/* 
          The first paragraph uses specific styling. 
          Added 'clear-both' to ensure the drop cap doesn't interfere with the paragraph below.
        */}
        <p className="first-letter:text-5xl md:first-letter:text-6xl first-letter:font-bold first-letter:text-oar-dark first-letter:float-left first-letter:mr-2 md:first-letter:mr-3 first-letter:mt-1 md:first-letter:mt-2 clear-both">
          This painting would tend to come across as a phalanx of protesting masquerades. A sign of extreme agitation in the spirit realm.
        </p>

        {/* Pull Quote */}
        <p className="font-sans text-base md:text-lg text-gray-600 bg-gray-50 p-6 border-l-2 border-ochre italic break-words">
          But is Mmanwu a political animal? What alliances with the gods can an African forge at moments of historical crisis? For example crisis of the type Nigeria is faced with following the 2023 presidential elections. How can men align with the protesting masquerades?
        </p>

        {/* Final Paragraph */}
        <p className="break-words">
          This painting features delineations of color from foreground to background that lend uniformity and rhythm to the approaching battalion of angry gods. It could be that Ijele, king of the masquerades, has sent them on an errand to the land of men. They perhaps have been ordered by the great Ijele to unleash urgently needed <em>"Rastaman Vibrations"</em> (as it were) from the ancestors. In which case one may imagine their march to be accompanied by rebel music on drums and other traditional musical instruments.
        </p>

      </article>

      {/* CALL TO ACTION TO ARCHIVE */}
      <div className="max-w-3xl mx-auto px-6 mt-20 pt-12 border-t border-gray-200 text-center">
        <Link 
          to="/oar-takes"
          className="inline-flex items-center gap-2 bg-oar-dark text-white px-8 py-4 rounded-sm font-bold uppercase tracking-wider text-sm hover:bg-ochre transition-colors w-full sm:w-auto justify-center"
        >
          Explore The OAR Page <ArrowRight size={18} />
        </Link>
      </div>

    </section>
  );
}