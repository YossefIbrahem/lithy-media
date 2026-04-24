import { useLang } from "@/contexts/LanguageContext";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Globe } from "lucide-react";
import { useState } from "react";
import logo from "@/assets/logo.png";

const Navbar = () => {
  const { t, toggleLang, lang } = useLang();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const links = [
    { to: "/", label: t("Home", "الرئيسية") },
    { to: "/packages", label: t("Packages", "الباقات") },
    { to: "/portfolio", label: t("Portfolio", "أعمالنا") },
    { to: "/booking", label: t("Book Now", "احجز الآن") },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/40 backdrop-blur-lg border-b border-primary/10 shadow-lg">
      <div className="container flex items-center justify-between h-16">
        <Link to="/" className="h-[64px] w-[72px]">
          <img src={logo} alt="Lithy Media Coverage" className="h-full w-auto object-contain" />
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm font-medium tracking-wide uppercase transition-colors ${
                location.pathname === link.to ? "text-primary" : "text-muted-foreground hover:text-primary"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <button
            onClick={toggleLang}
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors border border-border rounded-full px-3 py-1"
          >
            <Globe className="w-3.5 h-3.5" />
            {lang === "en" ? "عربي" : "EN"}
          </button>
        </div>

        {/* Mobile */}
        <div className="md:hidden flex items-center gap-3">
          <button onClick={toggleLang} className="text-muted-foreground hover:text-primary transition-colors">
            <Globe className="w-5 h-5" />
          </button>
          <button onClick={() => setMenuOpen(!menuOpen)} className="text-foreground">
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-background border-b border-border">
          <div className="container py-4 flex flex-col gap-4">
            {links.map(link => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className={`text-sm font-medium tracking-wide uppercase transition-colors ${
                  location.pathname === link.to ? "text-primary" : "text-muted-foreground hover:text-primary"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
