import { useState, useEffect } from "react";
import { Menu, X, Camera } from "lucide-react";
import { CONFIG } from "../config";

const navLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Portfólio", href: "#portfolio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "FAQ", href: "#faq" },
  { label: "Contato", href: "#contato" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (href: string) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              handleClick("#inicio");
            }}
            className="flex items-center gap-2 group"
          >
            <Camera
              className={`w-7 h-7 transition-colors ${
                scrolled ? "text-amber-700" : "text-white"
              } group-hover:text-amber-500`}
            />
            <span
              className={`text-xl font-bold tracking-wide transition-colors ${
                scrolled ? "text-gray-900" : "text-white"
              }`}
            >
              {CONFIG.brandName}
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleClick(link.href);
                }}
                className={`text-sm font-medium tracking-wider uppercase transition-colors hover:text-amber-500 ${
                  scrolled ? "text-gray-700" : "text-white/90"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA Desktop */}
          <a
            href={`https://wa.me/${CONFIG.phone.replace(/\+/g, "")}?text=Olá! Gostaria de saber mais sobre seus serviços de fotografia.`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all hover:scale-105 shadow-lg"
          >
            Agendar Sessão
          </a>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              scrolled
                ? "text-gray-700 hover:bg-gray-100"
                : "text-white hover:bg-white/10"
            }`}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-white/95 backdrop-blur-md border-t border-gray-100 shadow-xl">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleClick(link.href);
                }}
                className="block px-4 py-3 text-gray-700 hover:text-amber-600 hover:bg-amber-50 rounded-lg text-sm font-medium tracking-wider uppercase transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={`https://wa.me/${CONFIG.phone.replace(/\+/g, "")}?text=Olá! Gostaria de saber mais sobre seus serviços de fotografia.`}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center mt-4 bg-amber-600 hover:bg-amber-700 text-white px-5 py-3 rounded-full text-sm font-semibold transition-colors"
            >
              Agendar Sessão via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
