import { useLang } from "@/contexts/LanguageContext";
import { useState } from "react";
import { Send } from "lucide-react";

const BookingPage = () => {
  const { t } = useLang();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    eventDate: "",
    eventType: "",
    selectedPackage: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Build WhatsApp message
    const msg = `*New Booking Request*%0A%0AName: ${formData.name}%0APhone: ${formData.phone}%0AEmail: ${formData.email}%0AEvent Date: ${formData.eventDate}%0AEvent Type: ${formData.eventType}%0APackage: ${formData.selectedPackage}%0AMessage: ${formData.message}`;
    window.open(`https://wa.me/201025442511?text=${msg}`, "_blank");
    setSubmitted(true);
  };

  const inputClasses = "w-full bg-secondary border border-border rounded-lg px-4 py-3 text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/50 focus:border-primary/50 transition-colors";

  return (
    <div className="pt-24 pb-20 bg-background min-h-screen">
      <div className="container max-w-2xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4 text-foreground">
            {t("Book Your Date", "احجز موعدك")}
          </h1>
          <div className="w-16 h-0.5 bg-gold-gradient mx-auto mb-4" />
          <p className="text-muted-foreground">
            {t("Fill in the details and we'll get back to you", "املأ البيانات وهنتواصل معاك")}
          </p>
        </div>

        {submitted ? (
          <div className="text-center py-16 bg-card border border-border rounded-lg">
            <div className="text-4xl mb-4">✨</div>
            <h2 className="text-2xl font-display font-bold mb-2 text-foreground">
              {t("Thank you!", "شكراً لك!")}
            </h2>
            <p className="text-muted-foreground">
              {t("We'll contact you soon", "هنتواصل معاك قريباً")}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-card border border-border rounded-lg p-8 space-y-5">
            <div>
              <label className="text-sm text-muted-foreground mb-1.5 block">{t("Name", "الاسم")} *</label>
              <input
                type="text"
                name="name"
                required
                maxLength={100}
                value={formData.name}
                onChange={handleChange}
                className={inputClasses}
                placeholder={t("Your full name", "الاسم بالكامل")}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="text-sm text-muted-foreground mb-1.5 block">{t("Phone / WhatsApp", "الهاتف / واتساب")} *</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  maxLength={20}
                  value={formData.phone}
                  onChange={handleChange}
                  className={inputClasses}
                  placeholder="01xxxxxxxxx"
                />
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-1.5 block">{t("Email", "البريد الإلكتروني")}</label>
                <input
                  type="email"
                  name="email"
                  maxLength={255}
                  value={formData.email}
                  onChange={handleChange}
                  className={inputClasses}
                  placeholder="email@example.com"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="text-sm text-muted-foreground mb-1.5 block">{t("Event Date", "تاريخ المناسبة")} *</label>
                <input
                  type="date"
                  name="eventDate"
                  required
                  value={formData.eventDate}
                  onChange={handleChange}
                  className={inputClasses}
                />
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-1.5 block">{t("Event Type", "نوع المناسبة")} *</label>
                <select
                  name="eventType"
                  required
                  value={formData.eventType}
                  onChange={handleChange}
                  className={inputClasses}
                >
                  <option value="">{t("Select...", "اختار...")}</option>
                  <option value="wedding">{t("Wedding", "فرح")}</option>
                  <option value="engagement">{t("Engagement", "خطوبة")}</option>
                  <option value="couple">{t("Couple Session", "جلسة تصوير")}</option>
                  <option value="other">{t("Other", "أخرى")}</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-sm text-muted-foreground mb-1.5 block">{t("Selected Package", "الباقة المختارة")}</label>
              <select
                name="selectedPackage"
                value={formData.selectedPackage}
                onChange={handleChange}
                className={inputClasses}
              >
                <option value="">{t("Select a package...", "اختار باقة...")}</option>
                <option value="mobile-half">{t("Mobile Coverage - Half Day", "تغطية موبايل - نصف يوم")}</option>
                <option value="mobile-full">{t("Mobile Coverage - Full Day", "تغطية موبايل - يوم كامل")}</option>
                <option value="photography">{t("Professional Photography", "تصوير فوتوغرافي")}</option>
                <option value="videography">{t("Cinematic Videography", "تصوير سينمائي")}</option>
                <option value="full">{t("Full Wedding Package", "باقة الزفاف الكاملة")}</option>
              </select>
            </div>

            <div>
              <label className="text-sm text-muted-foreground mb-1.5 block">{t("Message", "رسالة")}</label>
              <textarea
                name="message"
                rows={4}
                maxLength={1000}
                value={formData.message}
                onChange={handleChange}
                className={inputClasses}
                placeholder={t("Tell us more about your event...", "احكيلنا أكتر عن مناسبتك...")}
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gold-gradient text-primary-foreground py-3.5 rounded-full font-semibold text-sm uppercase tracking-wider hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              {t("Book Your Date", "احجز موعدك")}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default BookingPage;
