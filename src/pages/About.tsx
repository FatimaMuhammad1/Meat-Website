import Header from "@/components/Header";
import AboutPreview from "@/components/AboutPreview";
import Footer from "@/components/Footer";
import { useLanguage } from "@/contexts/LanguageContext";

const About = () => {
  const { dir } = useLanguage();

  return (
    <div dir={dir} className="min-h-screen bg-background">
      <Header />
      <main>
        <AboutPreview />
      </main>
      <Footer />
    </div>
  );
};

export default About;
