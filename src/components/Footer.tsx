import { useLang } from "@/contexts/LanguageContext";
import { Instagram, Phone, Mail } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  const { t } = useLang();

  return (
    <footer className="border-t border-border bg-card py-12">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <img src={logo} alt="Lithy Media Coverage" className="h-[80px] w-auto object-contain mb-4" />
            <p className="text-muted-foreground text-sm leading-relaxed">
              {t(
                "Premium wedding media coverage in Egypt. Capturing your most beautiful moments.",
                "تغطية إعلامية فاخرة للأفراح في مصر. نوثق أجمل لحظاتك."
              )}
            </p>
          </div>
          <div>
            <h4 className="text-foreground font-semibold mb-4 text-sm uppercase tracking-wider">
              {t("Quick Links", "روابط سريعة")}
            </h4>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <a href="/packages" className="hover:text-primary transition-colors">{t("Packages", "الباقات")}</a>
              <a href="/portfolio" className="hover:text-primary transition-colors">{t("Portfolio", "أعمالنا")}</a>
              <a href="/booking" className="hover:text-primary transition-colors">{t("Book Now", "احجز الآن")}</a>
            </div>
          </div>
          <div>
            <h4 className="text-foreground font-semibold mb-4 text-sm uppercase tracking-wider">
              {t("Contact", "تواصل معنا")}
            </h4>
            <div className="flex flex-col gap-3 text-sm text-muted-foreground">
              <a href="https://www.instagram.com/lithy_media_coverage?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Instagram className="w-4 h-4" /> Instagram
              </a>
              <a href="https://wa.me/201025442511" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Phone className="w-4 h-4" /> WhatsApp
              </a>
              <a href="mailto:info@luxefilms.com" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Mail className="w-4 h-4" /> info@luxefilms.com
              </a>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-border text-center text-xs text-muted-foreground">
          © 2026 LUXE FILMS. {t("All rights reserved.", "جميع الحقوق محفوظة.")}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
