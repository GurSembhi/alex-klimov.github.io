import SkodyHomepageFirstSection from "../SkodyHomepageFirstSection/SkodyHomepageFirstSection";
import { useScroll } from "../ScrollContext/ScrollContext";
import styles from "./SkodyAiHomepage.module.css";
import { lazy, Suspense, useEffect, useState } from "react";

const SchedulerSection = lazy(() => import("../Scheduler/SchedulerSection"));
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
        <Suspense fallback={<div style={{ minHeight: '600px' }} />}>
          <SchedulerSection />
        </Suspense>
      </div>
      <div className={styles.marginDifference}>
        <Suspense fallback={<div style={{ minHeight: '800px' }} />}>
          <Difference />
          <WhySkody />
        </Suspense>
      </div>
      <div ref={dashboard} className={` ${styles.dashBoardSection}`}>
        <Suspense fallback={<div style={{ minHeight: '700px' }} />}>
          <DashboardSection />
        </Suspense>
      </div>
      <div>
        <Suspense fallback={<div style={{ minHeight: '200px' }} />}>
          <ContineslySlider />
        </Suspense>
      </div>
      <div ref={priceRef} >
        <Suspense fallback={<div style={{ minHeight: '900px' }} />}>
          {isMobile? <PriceSectionMobile /> :
          <PricingSection/>}
        </Suspense>
      </div>
      <div>
        <Suspense fallback={<div style={{ minHeight: '600px' }} />}>
          <TestimonialsSection />
        </Suspense>
      </div>
      <div ref={faqRef} className="margin">
        <Suspense fallback={<div style={{ minHeight: '700px' }} />}>
          <FAQ />
        </Suspense>
      </div>
      <div className="margin homePageContainer ">
        <Suspense fallback={<div style={{ minHeight: '500px' }} />}>
          <KpiSection />
        </Suspense>
      </div>
      <div className={`margin ${styles.getInTouch}`}>
        <Suspense fallback={<div style={{ minHeight: '500px' }} />}>
          <GetInTouch />
        </Suspense>
      </div>
    </div>
  );
};

export default SkodyAiHomepage;
