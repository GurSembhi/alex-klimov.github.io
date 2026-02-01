import React, { lazy, Suspense } from "react";
import "./App.css";
import Footer from "./Components/Footer/Footer";
import Header from "./Components/Header/Header";
import SkodyAiHomepage from "./Components/SkodyAiHomepage/SkodyAiHomepage";
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import ScrollToTop from "./Components/ScrollContext/ScrollToTop";
import { ScrollProvider } from "./Components/ScrollContext/ScrollContext";
import ErrorBoundary from "./Components/ErrorBoundary/ErrorBoundary";
import SkeletonLoader from "./Components/SkeletonLoader/SkeletonLoader";

const Policy = lazy(() => import("./Components/Policy/Policy"));
const TermsConditions = lazy(() => import("./Components/TermsConditions/TermsConditions"));
const ComingSoon = lazy(() => import("./Components/CommingSoon/CommingSoon"));

const App = () => {
  return (
    <Router>
      <ScrollProvider>
        <ScrollToTop />
        <Header />
        <ErrorBoundary fallback={<div style={{ padding: '2rem', textAlign: 'center' }}>Something went wrong. Please try refreshing the page.</div>}>
          <Suspense fallback={<SkeletonLoader height="100vh" />}>
            <Routes>
              <Route path="/privacy-policy" element={<Policy />} />
              <Route path="/" element={<SkodyAiHomepage />} />
              <Route path="/term-condition" element={<TermsConditions />} />
              <Route path="/coming-soon" element={<ComingSoon />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
        <Footer />
      </ScrollProvider>
    </Router>
  );
};

export default App;
