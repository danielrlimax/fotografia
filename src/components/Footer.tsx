import { Camera, Heart, ArrowUp, Mail, Phone, MapPin } from "lucide-react";
import { CONFIG } from "../config";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-10 sm:py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-3 sm:mb-4">
              <Camera className="w-5 h-5 sm:w-6 sm:h-6 text-amber-500" />
              <span className="text-lg sm:text-xl font-bold">
                {CONFIG.brandName}
              </span>
            </div>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-5 sm:mb-6">
              {CONFIG.tagline}. Fotografia profissional com paixão e dedicação em cada clique.
            </p>
            {/* Social icons */}
            <div className="flex gap-3">
              {[
                { href: CONFIG.instagram, label: "Instagram", path: "M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" },
                { href: CONFIG.facebook, label: "Facebook", path: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" },
                { href: CONFIG.youtube, label: "YouTube", path: "M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z M9.75 15.02l5.75-3.27-5.75-3.27v6.54z" },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 sm:w-10 sm:h-10 bg-white/5 hover:bg-amber-500 rounded-full flex items-center justify-center text-gray-400 hover:text-white transition-all"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-3 sm:mb-4 uppercase tracking-wider text-xs sm:text-sm">
              Navegação
            </h4>
            <ul className="space-y-2 sm:space-y-3">
              {[
                { label: "Início", href: "#inicio" },
                { label: "Sobre", href: "#sobre" },
                { label: "Portfólio", href: "#portfolio" },
                { label: "Serviços", href: "#servicos" },
                { label: "Depoimentos", href: "#depoimentos" },
                { label: "Contato", href: "#contato" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      document
                        .querySelector(link.href)
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="text-gray-400 hover:text-amber-400 text-xs sm:text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-white mb-3 sm:mb-4 uppercase tracking-wider text-xs sm:text-sm">
              Serviços
            </h4>
            <ul className="space-y-2 sm:space-y-3">
              {CONFIG.services.map((s, i) => (
                <li key={i}>
                  <span className="text-gray-400 text-xs sm:text-sm">{s.title}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-3 sm:mb-4 uppercase tracking-wider text-xs sm:text-sm">
              Contato
            </h4>
            <ul className="space-y-3 sm:space-y-4">
              <li>
                <a
                  href={`https://wa.me/${CONFIG.phone.replace(/\+/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 sm:gap-3 text-gray-400 hover:text-amber-400 text-xs sm:text-sm transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
                  {CONFIG.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONFIG.email}`}
                  className="flex items-center gap-2 sm:gap-3 text-gray-400 hover:text-amber-400 text-xs sm:text-sm transition-colors break-all"
                >
                  <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
                  {CONFIG.email}
                </a>
              </li>
              <li>
                <div className="flex items-start gap-2 sm:gap-3 text-gray-400 text-xs sm:text-sm">
                  <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0 mt-0.5" />
                  <span>
                    {CONFIG.address}
                    <br />
                    {CONFIG.city} - {CONFIG.state}
                    <br />
                    CEP: {CONFIG.cep}
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5 safe-bottom">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-4 sm:py-6 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          <p className="text-gray-500 text-xs sm:text-sm text-center sm:text-left">
            &copy; {currentYear} {CONFIG.brandName}. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-1 text-gray-500 text-xs sm:text-sm">
            <span>Feito com</span>
            <Heart className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-red-500 fill-red-500" />
            <span>por {CONFIG.photographerName}</span>
          </div>
          <button
            onClick={scrollToTop}
            className="w-9 h-9 sm:w-10 sm:h-10 bg-white/5 hover:bg-amber-500 rounded-full flex items-center justify-center text-gray-400 hover:text-white transition-all"
            aria-label="Voltar ao topo"
          >
            <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
