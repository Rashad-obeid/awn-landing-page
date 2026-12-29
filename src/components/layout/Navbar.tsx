import { useState } from "react";
import { Menu, X, Download } from "lucide-react";
import Logo from "../ui/Logo";
function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const links = [
    { label: "المميزات", href: "#features" },
    { label: "كيف يعمل", href: "#how-it-works" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-background/75 backdrop-blur-md">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-[1fr_auto_1fr] items-center h-20">
          <a
            href="#home"
            className="justify-self-start flex flex-col items-center"
          >
            <div className="justify-self-start">
              <Logo className="h-12 sm:h-14" />
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-10">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-base font-semibold text-primary hover:text-secondary transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Download Button */}
          <a
            href="#download"
            className="hidden md:inline-flex justify-self-end items-center justify-center gap-2 rounded-full bg-accent px-7 py-3 font-semibold text-primary hover:bg-accent/85 transition-colors duration-300"
          >
            <Download size={20} />
            حمّل التطبيق
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="md:hidden justify-self-end p-2 text-primary"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div id="mobile-menu" className="md:hidden flex flex-col gap-4 pb-5">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="py-2 font-medium text-primary hover:text-secondary"
              >
                {link.label}
              </a>
            ))}

            <a
              href="#download"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-primary"
            >
              <Download size={20} />
              حمّل التطبيق
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
