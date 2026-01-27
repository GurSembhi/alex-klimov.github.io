import { useScroll } from "../ScrollContext/ScrollContext";
import styles from "./SkodyAiHomepage.module.css";
import { useEffect, useState, lazy, Suspense } from "react";
import SkodyHomepageFirstSection from "../SkodyHomepageFirstSection/SkodyHomepageFirstSection";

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
      <SkodyHomepageFirstSection />
      <Suspense fallback={<div style={{ textAlign: 'center', padding: '2rem' }}>Loading...</div>}>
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
        <ContineslySlider />
        <div ref={priceRef} >
            {isMobile? <PriceSectionMobile /> :
            <PricingSection/>}
        </div>
        <TestimonialsSection />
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
    </div>
  );
};

export default SkodyAiHomepage;
