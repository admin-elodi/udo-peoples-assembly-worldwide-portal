import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "@/components/Header";
import Home from "@/pages/Home";
import ConstitutionPage from "@/pages/ConstitutionPage";
import AgeGradesPage from "@/pages/AgeGradesPage";
import AgeGradeSuggestPage from "@/pages/AgeGradeSuggestPage";
import AgeGradeChairmanLoginPage from "@/pages/AgeGradeChairmanLoginPage";
import AgeGradeReviewPage from "@/pages/AgeGradeReviewPage";
import RegisterPage from "@/pages/RegisterPage";

export default function App() {
  return (
    <BrowserRouter>
      <div className="bg-black text-white min-h-screen">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/governance/constitution" element={<ConstitutionPage />} />
          <Route path="/community/age-grades" element={<AgeGradesPage />} />
          <Route path="/community/age-grades/suggest" element={<AgeGradeSuggestPage />} />
          <Route path="/community/age-grades/chairman-login" element={<AgeGradeChairmanLoginPage />} />
          <Route path="/community/age-grades/review" element={<AgeGradeReviewPage />} />
          <Route path="/membership/register" element={<RegisterPage />} />
          {/* Add the remaining routes from Header's navigationStructure here
              (e.g. /peace/dispute-resolution, /governance/upa, /development/education)
              as their pages are built. */}
        </Routes>
      </div>
    </BrowserRouter>
  );
}