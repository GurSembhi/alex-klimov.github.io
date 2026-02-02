import React, { useEffect, useState, lazy, Suspense } from "react";
import SkodyHomepageFirstSection from "../SkodyHomepageFirstSection/SkodyHomepageFirstSection";
import { useScroll } from "../ScrollContext/ScrollContext";
import styles from "./SkodyAiHomepage.module.css";
import SchedulerSection from "../Scheduler/SchedulerSection";
import ErrorBoundary from "../ErrorBoundary/ErrorBoundary";
import SkeletonLoader from "../SkeletonLoader/SkeletonLoader";

// Lazy load below-the-fold components
const Difference = lazy(() => import("../Difference/Difference"));
const WhySkody = lazy(() => import("./WhySkody/WhySkody"));
const DashboardSection = lazy(() => import("../DashboardSection/DashboardSection"));
const ContineslySlider = lazy(() => import("../Slider/ContinueslyMoving/ContineslySlider"));
const PricingSection = lazy(() => import("../PriceSection/PriceSection"));
const PriceSectionMobile = lazy(() => import("../PriceSectionMobile/PriceSectionMobile"));
const TestimonialsSection = lazy(() => import("../TestimonialsSection/TestimonialsSection"));
const FAQ = lazy(() => import("../FAQ/FAQ"));
const KpiSection = lazy(() => import("../KPIGap/KPIGap"));
const GetInTouch = lazy(() => import("../GetInTouch/GetInTouch"));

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
        <SkodyHomepageFirstSection />
      </div>
      <div ref={productRef} className={`margin ${styles.schedulerSection}`}>
        <SchedulerSection />
      </div>

      <ErrorBoundary>
        <Suspense fallback={<SkeletonLoader height="400px" />}>
          <div className={styles.marginDifference}>
            <Difference />
            <WhySkody />
          </div>
        </Suspense>

        <Suspense fallback={<SkeletonLoader height="600px" />}>
          <div ref={dashboard} className={` ${styles.dashBoardSection}`}>
            <DashboardSection />
          </div>
        </Suspense>

        <Suspense fallback={<SkeletonLoader height="100px" />}>
          <div>
            <ContineslySlider />
          </div>
        </Suspense>

        <Suspense fallback={<SkeletonLoader height="500px" />}>
          <div ref={priceRef}>
            {isMobile ? <PriceSectionMobile /> : <PricingSection />}
          </div>
        </Suspense>

        <Suspense fallback={<SkeletonLoader height="400px" />}>
          <div>
            <TestimonialsSection />
          </div>
        </Suspense>

        <Suspense fallback={<SkeletonLoader height="500px" />}>
          <div ref={faqRef} className="margin">
            <FAQ />
          </div>
        </Suspense>

        <Suspense fallback={<SkeletonLoader height="300px" />}>
          <div className="margin homePageContainer ">
            <KpiSection />
          </div>
        </Suspense>

        <Suspense fallback={<SkeletonLoader height="400px" />}>
          <div className={`margin ${styles.getInTouch}`}>
            <GetInTouch />
          </div>
        </Suspense>
      </ErrorBoundary>
    </div>
  );
};

export default SkodyAiHomepage;
