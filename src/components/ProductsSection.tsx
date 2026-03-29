import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import frozenBeef from "@/assets/frozen-beef.jpg";
import premiumSteaks from "@/assets/premium-steaks.jpg";
import frozenLamb from "@/assets/frozen-lamb.jpg";
import frozenMince from "@/assets/frozen-mince.jpg";

const products = [
  { nameKey: "products.beef", descKey: "products.beef.desc", image: frozenBeef },
  { nameKey: "products.chicken", descKey: "products.chicken.desc", image: premiumSteaks },
  { nameKey: "products.lamb", descKey: "products.lamb.desc", image: frozenLamb },
  { nameKey: "products.mince", descKey: "products.mince.desc", image: frozenMince },
];

const ProductsSection = () => {
  const { t } = useLanguage();

  return (
    <section id="products" className="py-24 lg:py-32 bg-gradient-section">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-body tracking-[0.3em] uppercase text-primary font-semibold">
            {t("products.badge")}
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground mt-4 mb-6">
            {t("products.title")}
          </h2>
          <p className="text-muted-foreground font-body text-lg max-w-2xl mx-auto">
            {t("products.subtitle")}
          </p>
        </motion.div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {products.map((product, index) => (
            <motion.div
              key={product.nameKey}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-lg aspect-square mb-4">
                <img
                  src={product.image}
                  alt={t(product.nameKey)}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-warm-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <h3 className="text-xl font-display font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                {t(product.nameKey)}
              </h3>
              <p className="text-muted-foreground font-body text-sm leading-relaxed">
                {t(product.descKey)}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA / extra info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-card border border-border rounded-lg p-8 md:p-12 text-center max-w-3xl mx-auto"
        >
          <h3 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-4">
            {t("products.cta.title")}
          </h3>
          <p className="text-muted-foreground font-body leading-relaxed mb-6">
            {t("products.cta.desc")}
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-body font-semibold text-sm tracking-wider uppercase rounded-sm hover:bg-maroon-light transition-colors"
          >
            {t("products.cta.button")}
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductsSection;
