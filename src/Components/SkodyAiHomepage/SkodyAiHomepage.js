import React, { Suspense, lazy, useEffect, useState } from "react";
import SkodyHomepageFirstSection from "../SkodyHomepageFirstSection/SkodyHomepageFirstSection";
import { useScroll } from "../ScrollContext/ScrollContext";
import styles from "./SkodyAiHomepage.module.css";
import ErrorBoundary from "../ErrorBoundary/ErrorBoundary";

// Statically import the above-the-fold component.
const GetInTouch = lazy(() => import("../GetInTouch/GetInTouch"));
const KpiSection = lazy(() => import("../KPIGap/KPIGap"));
const DashboardSection = lazy(() => import("../DashboardSection/DashboardSection"));
const SchedulerSection = lazy(() => import("../Scheduler/SchedulerSection"));
const PricingSection = lazy(() => import("../PriceSection/PriceSection"));
const ContineslySlider = lazy(() => import("../Slider/ContinueslyMoving/ContineslySlider"));
const Difference = lazy(() => import("../Difference/Difference"));
const WhySkody = lazy(() => import("./WhySkody/WhySkody"));
const TestimonialsSection = lazy(() => import("../TestimonialsSection/TestimonialsSection"));
const FAQ = lazy(() => import("../FAQ/FAQ"));
const PriceSectionMobile = lazy(() => import("../PriceSectionMobile/PriceSectionMobile"));

const SkodyAiHomepage = () => {
  const { productRef, dashboard, priceRef, faqRef } = useScroll();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobileView = () => setIsMobile(window.innerWidth <= 640);
    checkMobileView();
    window.addEventListener("resize", checkMobileView);
    return () => window.removeEventListener("resize", checkMobileView);
  }, []);

  // Use a placeholder to prevent Cumulative Layout Shift (CLS).
  const fallback = <div style={{ minHeight: "100vh" }} />;

  return (
    <div>
      <div>
        <SkodyHomepageFirstSection />
      </div>
      {/* ⚡ Bolt: Code-splitting with React.lazy and Suspense. */}
      {/* This optimization defers loading of below-the-fold components, */}
      {/* significantly improving initial page load time. */}
      <ErrorBoundary>
        <Suspense fallback={fallback}>
          <div ref={productRef} className={`margin ${styles.schedulerSection}`}>
            <SchedulerSection />
          </div>
          <div className={styles.marginDifference}>
            <Difference />
            <WhySkody />
          </div>
          <div ref={dashboard} className={` ${styles.dashBoardSection}`}>
            <DashboardSection />
          </div>
          <div>
            <ContineslySlider />
          </div>
          <div ref={priceRef}>
            {isMobile ? <PriceSectionMobile /> : <PricingSection />}
          </div>
          <div>
            <TestimonialsSection />
          </div>
          <div ref={faqRef} className="margin">
            <FAQ />
          </div>
          <div className="margin homePageContainer ">
            <KpiSection />
          </div>
          <div className={`margin ${styles.getInTouch}`}>
            <GetInTouch />
          </div>
        </Suspense>
      </ErrorBoundary>
    </div>
  );
};

export default SkodyAiHomepage;
