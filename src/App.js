import React, { Suspense, lazy } from "react";
import "./App.css";
import Footer from "./Components/Footer/Footer";
import Header from "./Components/Header/Header";
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import ScrollToTop from "./Components/ScrollContext/ScrollToTop";
import { ScrollProvider } from "./Components/ScrollContext/ScrollContext";

// Optimize initial load by lazy-loading route components
const SkodyAiHomepage = lazy(() => import("./Components/SkodyAiHomepage/SkodyAiHomepage"));
const Policy = lazy(() => import("./Components/Policy/Policy"));
const TermsConditions = lazy(() => import("./Components/TermsConditions/TermsConditions"));
const ComingSoon = lazy(() => import("./Components/CommingSoon/CommingSoon"));

const App = () => {
  return (
    <Router>
      <ScrollProvider>
        <ScrollToTop />
        <Header />
        <Suspense fallback={<div style={{ padding: "2rem", textAlign: "center" }}>Loading...</div>}>
          <Routes>
            <Route path="/privacy-policy" element={<Policy />} />
            <Route path="/" element={<SkodyAiHomepage />} />
            <Route path="/term-condition" element={<TermsConditions />} />
            <Route path="/coming-soon" element={<ComingSoon />} />
          </Routes>
        </Suspense>
        <Footer />
      </ScrollProvider>
    </Router>
  );
};

export default App;
