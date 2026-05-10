import { Mail } from "lucide-react";
import { WhatsAppIcon } from "./Icons";
import { CONFIG } from "../config";

export default function CallToAction() {
  return (
    <section className="relative py-16 sm:py-20 md:py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=1920&q=80"
          alt="Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/60" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-6 text-center">
        <p className="text-amber-400 font-medium tracking-[0.2em] sm:tracking-[0.3em] uppercase text-xs sm:text-sm mb-3 sm:mb-4">
          Não perca mais nenhum momento
        </p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-4 sm:mb-6 leading-tight">
          Pronto para eternizar
          <br />
          <span className="text-amber-400">seus momentos?</span>
        </h2>
        <p className="text-white/70 text-sm sm:text-lg md:text-xl max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed">
          Cada segundo que passa é um momento único que nunca mais se repetirá.
          Vamos juntos criar memórias que durarão para sempre.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
          <a
            href={`https://wa.me/${CONFIG.phone.replace(/\+/g, "")}?text=Olá! Quero agendar uma sessão fotográfica!`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 sm:px-10 py-3.5 sm:py-4 rounded-full text-base sm:text-lg font-bold transition-all hover:scale-105 shadow-2xl shadow-green-500/30"
          >
            <WhatsAppIcon className="w-5 h-5" />
            WhatsApp Direto
          </a>
          <a
            href={`mailto:${CONFIG.email}?subject=Orçamento Fotografia`}
            className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border-2 border-white/30 text-white px-6 sm:px-10 py-3.5 sm:py-4 rounded-full text-base sm:text-lg font-bold transition-all backdrop-blur-sm"
          >
            <Mail className="w-5 h-5" />
            Enviar E-mail
          </a>
        </div>
      </div>
    </section>
  );
}
