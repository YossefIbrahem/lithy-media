import { useLang } from "@/contexts/LanguageContext";
import { Check } from "lucide-react";

interface PackageDetail {
  en: string;
  ar: string;
}

interface PackageData {
  nameEn: string;
  nameAr: string;
  descEn: string;
  descAr: string;
  subPackages?: {
    nameEn: string;
    nameAr: string;
    details: PackageDetail[];
    priceEn: string;
    priceAr: string;
    noteEn?: string;
    noteAr?: string;
  }[];
  details?: PackageDetail[];
  highlights?: PackageDetail[];
  featured?: boolean;
}

const packages: PackageData[] = [
  {
    nameEn: "Mobile Media Coverage",
    nameAr: "تغطية بالموبايل",
    descEn: "Using iPhone cameras with professional stabilization, lighting, and audio equipment to capture social media–ready content.",
    descAr: "تصوير بكاميرات آيفون مع معدات استقرار ولايتينج وصوت احترافية لمحتوى جاهز للسوشيال ميديا.",
    subPackages: [
      {
        nameEn: "Half Day Package",
        nameAr: "باقة نصف يوم",
        details: [
          { en: "Coverage: up to 6 hours", ar: "مدة التغطية: حتى 6 ساعات" },
          { en: "High-quality mobile photo & video coverage", ar: "تصوير فيديو وصور بالموبايل بجودة عالية" },
          { en: "From 3 to 5 Reels", ar: "من 3 إلى 5 ريلز" },
          { en: "Online delivery within 7 days", ar: "تسليم أونلاين خلال 7 أيام" },
        ],
        priceEn: "4,000 EGP",
        priceAr: "٤٬٠٠٠ ج.م",
        noteEn: "Transportation not included",
        noteAr: "لا يشمل الانتقال",
      },
      {
        nameEn: "Full Day Package",
        nameAr: "باقة يوم كامل",
        details: [
          { en: "Coverage: up to 12 hours", ar: "مدة التغطية: حتى 12 ساعة" },
          { en: "High-quality mobile photo & video coverage", ar: "تصوير فيديو وصور بالموبايل بجودة عالية" },
          { en: "From 4 to 7 Reels", ar: "من 4 إلى 7 ريلز" },
          { en: "Online delivery within 7 days", ar: "تسليم أونلاين خلال 7 أيام" },
        ],
        priceEn: "6,000 EGP",
        priceAr: "٦٬٠٠٠ ج.م",
        noteEn: "Transportation not included",
        noteAr: "لا يشمل الانتقال",
      },
       {
        nameEn: "Professional Camera Half Day Package",
        nameAr: "باقة كاميرا احترافية نصف يوم",
        details: [
          { en: "Coverage: up to 6 hours", ar: "مدة التغطية: حتى 6 ساعات" },
          { en: "High-quality Professional Camera photography & Videography", ar: "تصوير فيديو وصور احترافية بكاميرات احترافيه و بجودة عالية" },

          { en: "From 4 to 7 Reels", ar: "من 4 إلى 7 ريلز" },
        ],
        priceEn: "9,000 EGP",
        priceAr: "٩٬٠٠٠ ج.م",
        noteEn: "Transportation not included",
        noteAr: "لا يشمل الانتقال",
      },
        {
        nameEn: "Professional Camera Full Day Package",
        nameAr: "باقة كاميرا احترافية يوم كامل",
        details: [
          { en: "Coverage: up to 12 hours", ar: "مدة التغطية: حتى 12 ساعة" },
          { en: "High-quality Professional Camera photography & Videography", ar: "تصوير فيديو وصور احترافية بكاميرات احترافيه و بجودة عالية" },

          { en: "From 4 to 7 Reels", ar: "من 4 إلى 7 ريلز" },
        ],
        priceEn: "12,000 EGP",
        priceAr: "١٢٬٠٠٠ ج.م",
        noteEn: "Transportation not included",
        noteAr: "لا يشمل الانتقال",
      },
        
    ],
  },
  {
    nameEn: "Professional Photography",
    nameAr: "تصوير فوتوغرافي احترافي",
    descEn: "Using professional Canon & Sony cameras with studio-grade lenses and lighting.",
    descAr: "تصوير بكاميرات كانون وسوني احترافية مع عدسات وإضاءة استوديو.",
    details: [
      { en: "Canon R6 / R5 or Sony A7IV cameras", ar: "كاميرات Canon R6 / R5 أو Sony A7IV" },
      { en: "24-70mm & 70-200mm professional lenses", ar: "عدسات احترافية 24-70mm و 70-200mm" },
      { en: "Studio-grade lighting", ar: "إضاءة بمستوى الاستوديو" },
      { en: "200–400 edited photos", ar: "من 200 إلى 400 صورة معدّلة" },
      { en: "Online gallery delivery", ar: "تسليم عبر معرض أونلاين" },
    ],
  },
  // {
  //   nameEn: "Cinematic Videography",
  //   nameAr: "تصوير سينمائي",
  //   descEn: "Professional cinematic wedding video production with color grading and music editing.",
  //   descAr: "إنتاج فيديو زفاف سينمائي احترافي مع تصحيح ألوان ومونتاج موسيقي.",
  //   details: [
  //     { en: "Sony FX3 / A7SIII cameras", ar: "كاميرات Sony FX3 / A7SIII" },
  //     { en: "Professional gimbals", ar: "جيمبال احترافي" },
  //     { en: "Drone footage (optional)", ar: "تصوير بالدرون (اختياري)" },
  //     { en: "3–5 minute highlight film", ar: "فيلم هايلايت 3-5 دقائق" },
  //     { en: "Full wedding video", ar: "فيديو الزفاف الكامل" },
  //     { en: "Professional color grading", ar: "تصحيح ألوان احترافي" },
  //   ],
  // },
  {
    nameEn: "Full Wedding Package",
    nameAr: "باقة الزفاف الكاملة",
    descEn: "The ultimate package: mobile coverage, professional photography, and cinematic videography all in one.",
    descAr: "الباقة المتكاملة: تغطية موبايل وتصوير فوتوغرافي وسينمائي في باقة واحدة.",
    featured: true,
    highlights: [
      { en: "Mobile media coverage", ar: "تغطية بالموبايل" },
      { en: "Professional photography", ar: "تصوير فوتوغرافي احترافي" },
      { en: "Cinematic videography", ar: "تصوير سينمائي" },
      { en: "Professional wedding photos", ar: "صور زفاف احترافية" },
      { en: "Cinematic highlight video", ar: "فيديو هايلايت سينمائي" },
      { en: "Social media reels", ar: "ريلز سوشيال ميديا" },
      { en: "Same-day Instagram content", ar: "محتوى إنستجرام في نفس اليوم" },
    ],
  },
];

const PackagesPage = () => {
  const { t } = useLang();

  return (
    <div className="pt-24 pb-20 bg-background min-h-screen">
      <div className="container">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4 text-foreground">
            {t("Our Packages", "باقاتنا")}
          </h1>
          <div className="w-16 h-0.5 bg-gold-gradient mx-auto mb-4" />
          <p className="text-muted-foreground max-w-xl mx-auto">
            {t(
              "Choose the perfect package for your special day",
              "اختار الباقة المثالية ليومك المميز"
            )}
          </p>
        </div>

        <div className="space-y-12">
          {packages.map((pkg, i) => (
            <div
              key={i}
              className={`border rounded-lg overflow-hidden ${
                pkg.featured ? "border-primary/50 ring-1 ring-primary/20" : "border-border"
              }`}
            >
              {pkg.featured && (
                <div className="bg-gold-gradient px-4 py-2 text-center">
                  <span className="text-primary-foreground text-xs font-bold uppercase tracking-wider">
                    {t("Most Popular", "الأكثر طلباً")}
                  </span>
                </div>
              )}
              <div className="p-8 bg-card">
                <h2 className="text-2xl md:text-3xl font-display font-bold mb-2 text-foreground">
                  {t(pkg.nameEn, pkg.nameAr)}
                </h2>
                <p className="text-muted-foreground mb-6">{t(pkg.descEn, pkg.descAr)}</p>

                {pkg.subPackages && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {pkg.subPackages.map((sub, j) => (
                      <div key={j} className="bg-secondary/50 border border-border rounded-lg p-6">
                        <h3 className="font-display text-xl font-semibold mb-4 text-foreground">
                          {t(sub.nameEn, sub.nameAr)}
                        </h3>
                        <div className="space-y-2.5 mb-6">
                          {sub.details.map((d, k) => (
                            <div key={k} className="flex items-start gap-2.5 text-sm">
                              <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                              <div>
                                <span className="text-foreground">{t(d.en, d.ar)}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="border-t border-border pt-4">
                          <p className="text-2xl font-bold text-gold-gradient font-display">
                            {t(sub.priceEn, sub.priceAr)}
                          </p>
                          {sub.noteEn && (
                            <p className="text-xs text-muted-foreground mt-1">
                              {t(sub.noteEn, sub.noteAr!)}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {pkg.details && (
                  <div className="space-y-2.5">
                    {pkg.details.map((d, k) => (
                      <div key={k} className="flex items-start gap-2.5 text-sm">
                        <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                        <span className="text-foreground">{t(d.en, d.ar)}</span>
                      </div>
                    ))}
                  </div>
                )}

                {pkg.highlights && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {pkg.highlights.map((d, k) => (
                      <div key={k} className="flex items-start gap-2.5 text-sm">
                        <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                        <span className="text-foreground">{t(d.en, d.ar)}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="/booking"
            className="bg-gold-gradient text-primary-foreground px-10 py-4 rounded-full font-semibold text-sm uppercase tracking-wider hover:opacity-90 transition-opacity inline-block"
          >
            {t("Book Your Date", "احجز موعدك")}
          </a>
        </div>
      </div>
    </div>
  );
};

export default PackagesPage;
