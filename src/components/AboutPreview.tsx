import { motion } from "framer-motion";
import { ArrowRight, Shield, Leaf, Thermometer, Users } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import frozenLamb from "@/assets/frozen-lamb.jpg";
import frozenBeef from "@/assets/frozen-beef.jpg";

const AboutPreview = () => {
  const { t } = useLanguage();

  const values = [
    { icon: Shield, titleKey: "about.value1.title", descKey: "about.value1.desc" },
    { icon: Leaf, titleKey: "about.value2.title", descKey: "about.value2.desc" },
    { icon: Thermometer, titleKey: "about.value3.title", descKey: "about.value3.desc" },
    { icon: Users, titleKey: "about.value4.title", descKey: "about.value4.desc" },
  ];

  return (
    <section id="about" className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Top: Image + Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-24">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-lg overflow-hidden">
              <img
                src={frozenLamb}
                alt="Premium frozen halal lamb"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary rounded-lg flex items-center justify-center">
              <div className="text-center text-primary-foreground">
                <div className="text-3xl font-display font-bold">15+</div>
                <div className="text-xs font-body uppercase tracking-wider">Years</div>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs font-body tracking-[0.3em] uppercase text-primary font-semibold">
              {t("about.badge")}
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mt-4 mb-8">
              {t("about.title")}
            </h2>
            <p className="text-muted-foreground font-body text-lg leading-relaxed mb-6">
              {t("about.p1")}
            </p>
            <p className="text-muted-foreground font-body text-base leading-relaxed mb-6">
              {t("about.p2")}
            </p>
            <p className="text-muted-foreground font-body text-base leading-relaxed mb-8">
              {t("about.p3")}
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-primary font-body font-semibold text-sm tracking-wider uppercase hover:gap-3 transition-all"
            >
              {t("about.cta")}
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>

        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-24"
        >
          <h3 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
            {t("about.mission.title")}
          </h3>
          <p className="text-muted-foreground font-body text-lg leading-relaxed">
            {t("about.mission.desc")}
          </p>
        </motion.div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          {values.map((item, index) => (
            <motion.div
              key={item.titleKey}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <item.icon className="w-7 h-7 text-primary" />
              </div>
              <h4 className="font-display font-semibold text-foreground text-lg mb-2">
                {t(item.titleKey)}
              </h4>
              <p className="text-muted-foreground font-body text-sm leading-relaxed">
                {t(item.descKey)}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom: Reversed image + text */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <h3 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
              {t("about.process.title")}
            </h3>
            <p className="text-muted-foreground font-body text-base leading-relaxed mb-4">
              {t("about.process.p1")}
            </p>
            <p className="text-muted-foreground font-body text-base leading-relaxed mb-4">
              {t("about.process.p2")}
            </p>
            <p className="text-muted-foreground font-body text-base leading-relaxed">
              {t("about.process.p3")}
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <div className="aspect-[4/3] rounded-lg overflow-hidden">
              <img
                src={frozenBeef}
                alt="Our flash-freezing process"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
