import { ArrowDown, Play } from "lucide-react";
import { CONFIG } from "../config";

export default function Hero() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={CONFIG.heroImage}
          alt="Fotografia profissional"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      {/* Animated particles / bokeh effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-amber-400/20 animate-pulse"
            style={{
              width: `${40 + i * 20}px`,
              height: `${40 + i * 20}px`,
              top: `${15 + i * 13}%`,
              left: `${10 + i * 15}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${3 + i}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <p className="text-amber-400 font-medium tracking-[0.3em] uppercase text-sm mb-6 animate-fade-in">
          {CONFIG.subtitle}
        </p>

        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold text-white mb-6 leading-tight tracking-tight">
          {CONFIG.photographerName}
        </h1>

        <div className="w-24 h-[2px] bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mb-8" />

        <p className="text-xl sm:text-2xl md:text-3xl text-white/80 font-light italic mb-12 max-w-3xl mx-auto leading-relaxed">
          &ldquo;{CONFIG.tagline}&rdquo;
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={() => scrollTo("#portfolio")}
            className="group flex items-center gap-3 bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all hover:scale-105 shadow-2xl shadow-amber-600/30"
          >
            <Play className="w-5 h-5 group-hover:scale-110 transition-transform" />
            Ver Portfólio
          </button>
          <button
            onClick={() => scrollTo("#contato")}
            className="flex items-center gap-3 border-2 border-white/40 hover:border-white text-white px-8 py-4 rounded-full text-lg font-semibold transition-all hover:bg-white/10"
          >
            Fale Comigo
          </button>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="absolute bottom-20 left-0 right-0 z-10">
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: CONFIG.experience, label: "Anos de Experiência" },
              { value: CONFIG.photosDelivered, label: "Fotos Entregues" },
              { value: CONFIG.happyClients, label: "Clientes Felizes" },
              { value: CONFIG.awards, label: "Prêmios" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-3xl sm:text-4xl font-extrabold text-amber-400">
                  {stat.value}
                </p>
                <p className="text-white/70 text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => scrollTo("#sobre")}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-white/60 hover:text-white animate-bounce transition-colors"
      >
        <ArrowDown className="w-6 h-6" />
      </button>
    </section>
  );
}
