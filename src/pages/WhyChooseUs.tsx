import Header from "@/components/Header";
import WhyChooseUs from "@/components/WhyChooseUs";
import Footer from "@/components/Footer";
import { useLanguage } from "@/contexts/LanguageContext";

const WhyChooseUsPage = () => {
  const { dir } = useLanguage();

  return (
    <div dir={dir} className="min-h-screen bg-background">
      <Header />
      <main>
        <WhyChooseUs />
      </main>
      <Footer />
    </div>
  );
};

export default WhyChooseUsPage;
