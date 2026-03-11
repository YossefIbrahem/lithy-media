import { useLang } from "@/contexts/LanguageContext";
import { Camera } from "lucide-react";

const categories = [
  { en: "Weddings", ar: "أفراح" },
  { en: "Engagement", ar: "خطوبة" },
  { en: "Couple Sessions", ar: "جلسات تصوير" },
  { en: "Reels", ar: "ريلز" },
];

const PortfolioPage = () => {
  const { t } = useLang();

  return (
    <div className="pt-24 pb-20 bg-background min-h-screen">
      <div className="container">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4 text-foreground">
            {t("Portfolio", "أعمالنا")}
          </h1>
          <div className="w-16 h-0.5 bg-gold-gradient mx-auto mb-4" />
          <p className="text-muted-foreground">
            {t("Browse our latest work", "تصفح أحدث أعمالنا")}
          </p>
        </div>

        {categories.map((cat, ci) => (
          <div key={ci} className="mb-16">
            <h2 className="text-2xl font-display font-bold mb-6 text-foreground">
              {t(cat.en, cat.ar)}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="aspect-square bg-card border border-border rounded-lg flex items-center justify-center"
                >
                  <div className="text-center">
                    <Camera className="w-8 h-8 text-primary/30 mx-auto mb-2" />
                    <p className="text-xs text-muted-foreground">
                      {t("Add Instagram embed", "أضف منشور إنستجرام")}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PortfolioPage;
