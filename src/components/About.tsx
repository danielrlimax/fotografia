import { Award, Heart, Aperture, Star, MessageSquare } from "lucide-react";
import { InstagramIcon } from "./Icons";
import { CONFIG } from "../config";

export default function About() {
  return (
    <section id="sobre" className="py-16 sm:py-20 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-16">
          <p className="text-amber-600 font-medium tracking-[0.2em] sm:tracking-[0.3em] uppercase text-xs sm:text-sm mb-2 sm:mb-3">
            Conheça meu trabalho
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-3 sm:mb-4">
            Sobre Mim
          </h2>
          <div className="w-12 sm:w-16 h-[2px] bg-amber-500 mx-auto" />
        </div>

        <div className="grid lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative group">
            <div className="absolute -inset-3 sm:-inset-4 bg-gradient-to-br from-amber-200 to-amber-400 rounded-2xl opacity-20 group-hover:opacity-30 transition-opacity blur-xl" />
            <div className="relative">
              <img
                src={CONFIG.aboutImage}
                alt={CONFIG.photographerName}
                className="w-full h-[350px] sm:h-[450px] md:h-[500px] lg:h-[600px] object-cover rounded-2xl shadow-2xl"
              />
              {/* Floating badge */}
              <div className="absolute -bottom-4 -right-2 sm:-bottom-6 sm:-right-6 bg-amber-600 text-white p-4 sm:p-6 rounded-xl sm:rounded-2xl shadow-xl">
                <p className="text-2xl sm:text-3xl font-extrabold">{CONFIG.experience}</p>
                <p className="text-xs sm:text-sm text-amber-100">Anos de<br/>Experiência</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-5 sm:space-y-6">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
              {CONFIG.aboutTitle}
            </h3>
            <p className="text-gray-600 leading-relaxed text-base sm:text-lg">
              {CONFIG.aboutText}
            </p>
            <p className="text-gray-600 leading-relaxed text-base sm:text-lg">
              {CONFIG.aboutText2}
            </p>

            {/* Features */}
            <div className="grid grid-cols-1 min-[400px]:grid-cols-2 gap-3 sm:gap-4 pt-2 sm:pt-4">
              {[
                { icon: Award, text: "Premiado nacionalmente" },
                { icon: Heart, text: "Atendimento humanizado" },
                { icon: Aperture, text: "Equipamento profissional" },
                { icon: Star, text: "5 estrelas no Google" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-amber-50 rounded-xl">
                  <item.icon className="w-5 h-5 text-amber-600 flex-shrink-0" />
                  <span className="text-gray-700 text-sm font-medium">{item.text}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4 sm:pt-6">
              <a
                href={`https://wa.me/${CONFIG.phone.replace(/\+/g, "")}?text=Olá! Vi seu portfólio e gostaria de conversar sobre uma sessão fotográfica.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-6 sm:px-8 py-3 sm:py-3.5 rounded-full font-semibold transition-all hover:scale-105 shadow-lg text-sm sm:text-base"
              >
                <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5" />
                Vamos Conversar
              </a>
              <a
                href={CONFIG.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border-2 border-gray-300 hover:border-amber-500 text-gray-700 hover:text-amber-600 px-6 sm:px-8 py-3 sm:py-3.5 rounded-full font-semibold transition-all text-sm sm:text-base"
              >
                <InstagramIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
