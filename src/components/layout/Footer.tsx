import { ArrowUp } from "lucide-react";
import Logo from "../ui/Logo";

function Footer() {
  const currentYear = new Date().getFullYear();

  const links = [
    { label: "المميزات", href: "#features" },
    { label: "كيف يعمل", href: "#how-it-works" },
    { label: "التحميل", href: "#download" },
  ];

  return (
    <footer className="bg-purple-light/40 border-t border-secondary/10">

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Footer Main Content */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 py-6">

          {/* Logo */}
          <Logo className="h-11 sm:h-14" />

          {/* Navigation Links */}
          <nav
            aria-label="روابط تذييل الصفحة"
            className="flex flex-wrap items-center justify-center gap-5 sm:gap-8"
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-primary/80 hover:text-secondary transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

        </div>

        {/* Footer Bottom */}
        <div className="border-t border-secondary/15 py-4 flex flex-col md:flex-row items-center justify-between gap-3">

          {/* Copyright */}
          <p className="text-xs text-primary/70 text-center">
            © {currentYear} عون — جميع الحقوق محفوظة.
          </p>

          {/* Back To Top */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0 })}
            className="flex items-center gap-2 text-sm font-medium text-secondary hover:text-primary transition-colors"
          >
            <ArrowUp size={16} />
            العودة للأعلى
          </button>

        </div>

      </div>

    </footer>
  );
}

export default Footer;