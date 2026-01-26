import { lazy, Suspense } from "react";
import SkodyHomepageFirstSection from "../SkodyHomepageFirstSection/SkodyHomepageFirstSection";
import { useScroll } from "../ScrollContext/ScrollContext";
import styles from "./SkodyAiHomepage.module.css";
import { useEffect, useState } from "react";
import SkeletonLoader from "../SkeletonLoader/SkeletonLoader";

// ⚡ Bolt: Lazy load components to improve initial page load performance.
// These components are not critical for the initial render, so we defer their
// loading until they are actually needed. This reduces the initial bundle size.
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
        <SkodyHomepageFirstSection />
      </div>
      <div ref={productRef} className={`margin ${styles.schedulerSection}`}>
        <Suspense fallback={<SkeletonLoader />}>
          <SchedulerSection />
        </Suspense>
      </div>
      <div className={styles.marginDifference}>
        <Suspense fallback={<SkeletonLoader />}>
          <Difference />
          <WhySkody />
        </Suspense>
      </div>
      <div ref={dashboard} className={` ${styles.dashBoardSection}`}>
        <Suspense fallback={<SkeletonLoader />}>
          <DashboardSection />
        </Suspense>
      </div>
      <div>
        <Suspense fallback={<SkeletonLoader />}>
          <ContineslySlider />
        </Suspense>
      </div>
      <div ref={priceRef} >
        <Suspense fallback={<SkeletonLoader />}>
          {isMobile? <PriceSectionMobile /> :
          <PricingSection/>}
        </Suspense>
      </div>
      <div>
        <Suspense fallback={<SkeletonLoader />}>
          <TestimonialsSection />
        </Suspense>
      </div>
      <div ref={faqRef} className="margin">
        <Suspense fallback={<SkeletonLoader />}>
          <FAQ />
        </Suspense>
      </div>
      <div className="margin homePageContainer ">
        <Suspense fallback={<SkeletonLoader />}>
          <KpiSection />
        </Suspense>
      </div>
      <div className={`margin ${styles.getInTouch}`}>
        <Suspense fallback={<SkeletonLoader />}>
          <GetInTouch />
        </Suspense>
      </div>
    </div>
  );
};

export default SkodyAiHomepage;
