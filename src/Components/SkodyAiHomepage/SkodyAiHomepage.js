import SkodyHomepageFirstSection from "../SkodyHomepageFirstSection/SkodyHomepageFirstSection";
import { useScroll } from "../ScrollContext/ScrollContext";
import styles from "./SkodyAiHomepage.module.css";
import { useEffect, useState, lazy, Suspense } from "react";

// Lazy-loaded components for performance optimization
// These components are loaded only when they are needed, reducing the initial bundle size.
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
        <Suspense fallback={null}>
          <SchedulerSection />
        </Suspense>
      </div>
      <div className={styles.marginDifference}>
        <Suspense fallback={null}>
          <Difference />
          <WhySkody />
        </Suspense>
      </div>
      <div ref={dashboard} className={` ${styles.dashBoardSection}`}>
        <Suspense fallback={null}>
          <DashboardSection />
        </Suspense>
      </div>
      <div>
        <Suspense fallback={null}>
          <ContineslySlider />
        </Suspense>
      </div>
      <div ref={priceRef} >
        <Suspense fallback={null}>
          {isMobile? <PriceSectionMobile /> :
          <PricingSection/>}
        </Suspense>
      </div>
      <div>
        <Suspense fallback={null}>
          <TestimonialsSection />
        </Suspense>
      </div>
      <div ref={faqRef} className="margin">
        <Suspense fallback={null}>
          <FAQ />
        </Suspense>
      </div>
      <div className="margin homePageContainer ">
        <Suspense fallback={null}>
          <KpiSection />
        </Suspense>
      </div>
      <div className={`margin ${styles.getInTouch}`}>
        <Suspense fallback={null}>
          <GetInTouch />
        </Suspense>
      </div>
    </div>
  );
};

export default SkodyAiHomepage;
