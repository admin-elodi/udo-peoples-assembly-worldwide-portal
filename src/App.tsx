import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "@/components/Header";
import Home from "@/pages/Home";
import ConstitutionPage from "@/pages/ConstitutionPage";

export default function App() {
  return (
    <BrowserRouter>
      <div className="bg-black text-white min-h-screen">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/governance/constitution" element={<ConstitutionPage />} />
          {/* Add the remaining routes from Header's navigationStructure here
              (e.g. /peace/dispute-resolution, /governance/upa, /community/heritage)
              as their pages are built. */}
        </Routes>
      </div>
    </BrowserRouter>
  );
}