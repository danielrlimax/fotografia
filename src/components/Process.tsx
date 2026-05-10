import { MessageSquare, Calendar, Camera, Image, Rocket } from "lucide-react";
import { CONFIG } from "../config";

const steps = [
  {
    icon: MessageSquare,
    step: "01",
    title: "Primeiro Contato",
    description:
      "Entre em contato pelo WhatsApp ou formulário. Conversamos sobre suas expectativas, estilo desejado e detalhes do projeto.",
  },
  {
    icon: Calendar,
    step: "02",
    title: "Planejamento",
    description:
      "Definimos data, horário, locação e todos os detalhes da sessão. Envio um guia completo de preparação.",
  },
  {
    icon: Camera,
    step: "03",
    title: "A Sessão",
    description:
      "Dia de criar arte! Conduzo a sessão com direção profissional, garantindo que você se sinta confortável e natural.",
  },
  {
    icon: Image,
    step: "04",
    title: "Entrega",
    description:
      "Cada foto é cuidadosamente editada. Você recebe uma galeria online privada com suas imagens em alta resolução.",
  },
];

export default function Process() {
  return (
    <section className="py-16 sm:py-20 md:py-24 bg-amber-50/50">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-16">
          <p className="text-amber-600 font-medium tracking-[0.2em] sm:tracking-[0.3em] uppercase text-xs sm:text-sm mb-2 sm:mb-3">
            Simples e transparente
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-3 sm:mb-4">
            Como Funciona
          </h2>
          <div className="w-12 sm:w-16 h-[2px] bg-amber-500 mx-auto mb-4 sm:mb-6" />
          <p className="text-gray-500 max-w-2xl mx-auto text-sm sm:text-base md:text-lg">
            Do primeiro contato à entrega das fotos, cada etapa é pensada para
            oferecer a melhor experiência possível.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {steps.map((step, i) => (
            <div key={i} className="relative group">
              {/* Connector line – visible only on large screens */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-[80%] h-[2px] bg-gradient-to-r from-amber-300 to-amber-100" />
              )}

              <div className="relative bg-white rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 text-center border border-gray-100">
                {/* Step Number */}
                <span className="absolute -top-3 -right-3 w-9 h-9 sm:w-10 sm:h-10 bg-amber-600 text-white rounded-full flex items-center justify-center text-xs sm:text-sm font-bold shadow-lg">
                  {step.step}
                </span>

                {/* Icon */}
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-amber-100 group-hover:bg-amber-200 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-5 transition-colors">
                  <step.icon className="w-7 h-7 sm:w-8 sm:h-8 text-amber-600" />
                </div>

                {/* Content */}
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-10 sm:mt-12">
          <a
            href={`https://wa.me/${CONFIG.phone.replace(/\+/g, "")}?text=Olá! Gostaria de agendar uma sessão fotográfica. Pode me ajudar?`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-semibold text-base sm:text-lg transition-all hover:scale-105 shadow-lg"
          >
            <Rocket className="w-4 h-4 sm:w-5 sm:h-5" />
            Começar Agora
          </a>
        </div>
      </div>
    </section>
  );
}
