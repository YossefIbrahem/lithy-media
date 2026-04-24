import { useLang } from "@/contexts/LanguageContext";
import { Link } from "react-router-dom";
import { Smartphone, Camera, Film, Star } from "lucide-react";
import heroImage from "@/assets/Test.jpg";
import portfolio1 from "@/assets/p2.png";
import portfolio2 from "@/assets/p3.png";
import portfolio3 from "@/assets/p4.png";
import portfolio4 from "@/assets/p5.png";
import portfolio5 from "@/assets/p6.png";
import portfolio6 from "@/assets/p7.png";
import portfolio7 from "@/assets/p8.png";
import portfolio8 from "@/assets/p9.png";
import portfolio9 from "@/assets/p10.png";

const HeroSection = () => {
  const { t } = useLang();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-hero-overlay" />
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-fade-up">
        <div className="mb-6">
          <div className="inline-block px-4 py-1.5 border border-primary/40 rounded-full mb-6">
            <span className="text-primary text-xs uppercase tracking-[0.3em] font-medium">
              {t("Premium Wedding Coverages", "تغطية أفراح فاخرة")}
            </span>
          </div>
        </div>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold leading-tight mb-6 text-foreground">
          {t("Wedding & Engagement", "تغطية أفراح وخطوبة")}
          <br />
          <span className="text-gold-gradient">
            {t("Media Coverage", "إعلامية متميزة")}
          </span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
          {t(
            "Capture your special moments beautifully with cinematic quality",
            "خلّي أجمل لحظاتك تتوثق بأفضل جودة"
          )}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/packages"
            className="bg-gold-gradient text-primary-foreground px-8 py-3.5 rounded-full font-semibold text-sm uppercase tracking-wider hover:opacity-90 transition-opacity"
          >
            {t("View Packages", "عرض الباقات")}
          </Link>
          <Link
            to="/booking"
            className="border border-primary/50 text-primary px-8 py-3.5 rounded-full font-semibold text-sm uppercase tracking-wider hover:bg-primary/10 transition-colors"
          >
            {t("Book Your Date", "احجز موعدك")}
          </Link>
        </div>
      </div>
    </section>
  );
};

const services = [
  { icon: Smartphone, en: "Mobile Media Coverage", ar: "تغطية بالموبايل", descEn: "Social media-ready content with professional iPhone filming", descAr: "محتوى جاهز للسوشيال ميديا بتصوير احترافي بالآيفون" },
  { icon: Camera, en: "Professional Photography", ar: "تصوير فوتوغرافي احترافي", descEn: "High resolution Canon & Sony wedding photography", descAr: "تصوير فوتوغرافي بكاميرات كانون وسوني" },
  { icon: Film, en: "Cinematic Videography", ar: "تصوير سينمائي", descEn: "Professional cinematic wedding video production", descAr: "إنتاج فيديو زفاف سينمائي احترافي" },
  { icon: Star, en: "Full Wedding Package", ar: "باقة الزفاف الكاملة", descEn: "Complete coverage: photo, video & social media", descAr: "تغطية كاملة: صور وفيديو وسوشيال ميديا" },
];

const ServicesSection = () => {
  const { t } = useLang();

  return (
    <section className="py-24 bg-background">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            {t("Our Services", "خدماتنا")}
          </h2>
          <div className="w-16 h-0.5 bg-gold-gradient mx-auto" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <div
              key={i}
              className="bg-card border border-border rounded-lg p-8 text-center hover:border-primary/40 transition-colors group"
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
                <service.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display text-lg font-semibold mb-3 text-foreground">
                {t(service.en, service.ar)}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {t(service.descEn, service.descAr)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const PortfolioSection = () => {
  const { t } = useLang();

  const portfolioImages = [
    portfolio1, portfolio2, portfolio3,
    portfolio4, portfolio5, portfolio6,
    portfolio7, portfolio8, portfolio9,
  ];

  return (
    <section className="py-24 bg-card">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            {t("Our Portfolio", "أعمالنا")}
          </h2>
          <div className="w-16 h-0.5 bg-gold-gradient mx-auto mb-4" />
          <p className="text-muted-foreground">
            {t("Follow us on Instagram for more", "تابعونا على إنستجرام لمزيد من الأعمال")}
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioImages.map((image, i) => (
            <div key={i} className="aspect-square bg-secondary rounded-lg overflow-hidden border border-border hover:border-primary/40 transition-all">
              <img src={image} alt={`Portfolio item ${i + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <a
            href="https://www.instagram.com/lithy_media_coverage?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm font-medium"
          >
            {t("View All on Instagram →", "← شاهد الكل على إنستجرام")}
          </a>
        </div>
      </div>
    </section>
  );
};

const PromoBanner = () => {
  const { t } = useLang();

  return (
    <section className="py-20 bg-background relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gold-gradient animate-shimmer" />
      </div>
      <div className="container relative z-10 text-center">
        <p className="text-primary text-sm uppercase tracking-[0.2em] mb-4 font-medium">
          {t("Limited Time Offer", "عرض لفترة محدودة")}
        </p>
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-4 text-foreground">
          {t(
            "Wedding | Engagement | Couple Sessions 💍",
            "تصوير أفراح | خطوبة | جلسات تصوير 💍"
          )}
        </h2>
        <p className="text-muted-foreground mb-2 text-lg">
          {t(
            "Book your date now — Limited spots available",
            "احجز موعدك الآن — الأماكن محدودة"
          )}
        </p>
        <p className="text-gold-gradient text-2xl md:text-3xl font-display font-bold mb-8">
          {t("Get 25% OFF for a limited time", "خصم 25٪ لفترة محدودة")}
        </p>
        <Link
          to="/booking"
          className="bg-gold-gradient text-primary-foreground px-10 py-4 rounded-full font-semibold text-sm uppercase tracking-wider hover:opacity-90 transition-opacity inline-block"
        >
          {t("Book Now", "احجز الآن")}
        </Link>
      </div>
    </section>
  );
};

const HomePage = () => {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <PortfolioSection />
      <PromoBanner />
    </>
  );
};

export default HomePage;
