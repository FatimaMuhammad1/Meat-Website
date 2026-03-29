import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import heroBanner from "@/assets/hero-banner.jpg";

const HeroSection = () => {
  const { t } = useLanguage();

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroBanner}
          alt="Premium frozen halal meats"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-warm-black/90 via-warm-black/70 to-warm-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-warm-black/80 via-transparent to-warm-black/30" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10 pt-32">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 bg-primary/20 border border-primary/40 text-primary-foreground text-xs font-body tracking-[0.25em] uppercase rounded-sm mb-6">
              {t("hero.badge")}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-[0.95] mb-6"
          >
            <span className="text-cream">{t("hero.title")}</span>
            <br />
            <span className="text-maroon-light italic">{t("hero.title2")}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-cream-dark/80 text-lg md:text-xl font-body font-light leading-relaxed max-w-2xl mb-10"
          >
            {t("hero.subtitle")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#products"
              className="inline-flex items-center px-8 py-4 bg-primary text-primary-foreground font-body font-semibold text-sm tracking-wider uppercase rounded-sm hover:bg-maroon-light transition-colors"
            >
              {t("hero.cta")}
            </a>
            <a
              href="#about"
              className="inline-flex items-center px-8 py-4 border border-cream/30 text-cream font-body font-medium text-sm tracking-wider uppercase rounded-sm hover:bg-cream/10 transition-colors"
            >
              {t("hero.cta2")}
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
