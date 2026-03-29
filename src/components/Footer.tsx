import { useLanguage } from "@/contexts/LanguageContext";
import { Mail, Phone, MapPin } from "lucide-react";
import { useState } from "react";

const Footer = () => {
  const { t } = useLanguage();
  const [email, setEmail] = useState("");

  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-display font-bold mb-4">
              FROST<span className="text-maroon-light">HALAL</span>
            </h3>
            <p className="text-background/60 font-body text-sm leading-relaxed">
              {t("footer.tagline")}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-background mb-4 text-lg">
              {t("footer.quicklinks")}
            </h4>
            <ul className="space-y-3">
              {["nav.home", "nav.products", "nav.about", "nav.contact"].map((key) => (
                <li key={key}>
                  <a
                    href={`#${key.split(".")[1] === "home" ? "home" : key.split(".")[1] === "products" ? "products" : key.split(".")[1] === "about" ? "about" : "contact"}`}
                    className="text-background/60 hover:text-maroon-light font-body text-sm transition-colors"
                  >
                    {t(key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display font-semibold text-background mb-4 text-lg">
              {t("footer.contact")}
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-background/60 font-body text-sm">
                <Phone className="w-4 h-4 text-maroon-light flex-shrink-0" />
                {t("footer.phone")}
              </li>
              <li className="flex items-center gap-2 text-background/60 font-body text-sm">
                <Mail className="w-4 h-4 text-maroon-light flex-shrink-0" />
                {t("footer.emailaddr")}
              </li>
              <li className="flex items-center gap-2 text-background/60 font-body text-sm">
                <MapPin className="w-4 h-4 text-maroon-light flex-shrink-0" />
                {t("footer.address")}
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-display font-semibold text-background mb-4 text-lg">
              {t("footer.newsletter")}
            </h4>
            <p className="text-background/60 font-body text-sm mb-4">
              {t("footer.newsletter.desc")}
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setEmail("");
              }}
              className="flex gap-2"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t("footer.email.placeholder")}
                className="flex-1 px-4 py-2.5 bg-background/10 border border-background/20 rounded-sm text-background placeholder:text-background/40 font-body text-sm focus:outline-none focus:border-maroon-light"
              />
              <button
                type="submit"
                className="px-4 py-2.5 bg-primary text-primary-foreground font-body text-sm font-semibold rounded-sm hover:bg-maroon-light transition-colors"
              >
                {t("footer.subscribe")}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-background/10 text-center">
          <p className="text-background/40 font-body text-sm">
            © {new Date().getFullYear()} FrostHalal. {t("footer.rights")}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
