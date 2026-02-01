import React, { useEffect, useState, lazy, Suspense } from "react";
import SkodyHomepageFirstSection from "../SkodyHomepageFirstSection/SkodyHomepageFirstSection";
import { useScroll } from "../ScrollContext/ScrollContext";
import styles from "./SkodyAiHomepage.module.css";
import ErrorBoundary from "../ErrorBoundary/ErrorBoundary";
import SkeletonLoader from "../SkeletonLoader/SkeletonLoader";

// Lazy load components that are below the fold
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
  
  return (
    <div>
      <div>
        {/* Above the fold content remains static for better UX */}
        <SkodyHomepageFirstSection />
      </div>
      <div ref={productRef} className={`margin ${styles.schedulerSection}`}>
        <ErrorBoundary fallback={<div className={styles.errorFallback}>Failed to load section.</div>}>
          <Suspense fallback={<SkeletonLoader height="600px" />}>
            <SchedulerSection />
          </Suspense>
        </ErrorBoundary>
      </div>
      <div className={styles.marginDifference}>
        <ErrorBoundary fallback={<div className={styles.errorFallback}>Failed to load section.</div>}>
          <Suspense fallback={<SkeletonLoader height="800px" />}>
            <Difference />
            <WhySkody />
          </Suspense>
        </ErrorBoundary>
      </div>
      <div ref={dashboard} className={` ${styles.dashBoardSection}`}>
        <ErrorBoundary fallback={<div className={styles.errorFallback}>Failed to load section.</div>}>
          <Suspense fallback={<SkeletonLoader height="700px" />}>
            <DashboardSection />
          </Suspense>
        </ErrorBoundary>
      </div>
      <div>
        <ErrorBoundary fallback={<div className={styles.errorFallback}>Failed to load section.</div>}>
          <Suspense fallback={<SkeletonLoader height="150px" />}>
            <ContineslySlider />
          </Suspense>
        </ErrorBoundary>
      </div>
      <div ref={priceRef} >
        <ErrorBoundary fallback={<div className={styles.errorFallback}>Failed to load section.</div>}>
          <Suspense fallback={<SkeletonLoader height="800px" />}>
            {isMobile? <PriceSectionMobile /> : <PricingSection/>}
          </Suspense>
        </ErrorBoundary>
      </div>
      <div>
        <ErrorBoundary fallback={<div className={styles.errorFallback}>Failed to load section.</div>}>
          <Suspense fallback={<SkeletonLoader height="400px" />}>
            <TestimonialsSection />
          </Suspense>
        </ErrorBoundary>
      </div>
      <div ref={faqRef} className="margin">
        <ErrorBoundary fallback={<div className={styles.errorFallback}>Failed to load section.</div>}>
          <Suspense fallback={<SkeletonLoader height="500px" />}>
            <FAQ />
          </Suspense>
        </ErrorBoundary>
      </div>
      <div className="margin homePageContainer ">
        <ErrorBoundary fallback={<div className={styles.errorFallback}>Failed to load section.</div>}>
          <Suspense fallback={<SkeletonLoader height="400px" />}>
            <KpiSection />
          </Suspense>
        </ErrorBoundary>
      </div>
      <div className={`margin ${styles.getInTouch}`}>
        <ErrorBoundary fallback={<div className={styles.errorFallback}>Failed to load section.</div>}>
          <Suspense fallback={<SkeletonLoader height="500px" />}>
            <GetInTouch />
          </Suspense>
        </ErrorBoundary>
      </div>
    </div>
  );
};

export default SkodyAiHomepage;
