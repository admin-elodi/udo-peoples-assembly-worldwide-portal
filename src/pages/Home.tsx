
// src/pages/Home.tsx
import Hero from '@components/sections/Hero';

export default function Home() {
  return (
    <div className="bg-white">
      {/* The Billboard is now strictly in the Header. 
          We only render the Review Text (Hero) here. */}
      <Hero />
    </div>
  );
}