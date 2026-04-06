import { motion } from "framer-motion";
import HeroCarousel from "~/components/common/hero-carousel";
import LastSoldSection from "~/components/common/last-sold-section";
import PopularGamesSection from "~/components/common/popular-games-section";
import WhyUsSection from "~/components/common/why-us-section";

export default function Landing() {
  return (
    <div className="p-4 md:p-6 space-y-8 min-w-0 w-full overflow-x-hidden">
      {/* Hero + Live feed */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col lg:flex-row gap-4"
      >
        <div className="flex-1 min-w-0">
          <HeroCarousel />
        </div>
        <div className="w-full lg:w-72 xl:w-80 shrink-0">
          <LastSoldSection />
        </div>
      </motion.section>

      {/* Popular Games */}
      <PopularGamesSection />

      {/* Why Us */}
      <WhyUsSection />
    </div>
  );
}
