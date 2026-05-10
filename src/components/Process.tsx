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
    <section className="py-24 bg-amber-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-amber-600 font-medium tracking-[0.3em] uppercase text-sm mb-3">
            Simples e transparente
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            Como Funciona
          </h2>
          <div className="w-16 h-[2px] bg-amber-500 mx-auto mb-6" />
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Do primeiro contato à entrega das fotos, cada etapa é pensada para
            oferecer a melhor experiência possível.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="relative group">
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-[80%] h-[2px] bg-gradient-to-r from-amber-300 to-amber-100" />
              )}

              <div className="relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 text-center border border-gray-100">
                {/* Step Number */}
                <span className="absolute -top-3 -right-3 w-10 h-10 bg-amber-600 text-white rounded-full flex items-center justify-center text-sm font-bold shadow-lg">
                  {step.step}
                </span>

                {/* Icon */}
                <div className="w-16 h-16 bg-amber-100 group-hover:bg-amber-200 rounded-2xl flex items-center justify-center mx-auto mb-5 transition-colors">
                  <step.icon className="w-8 h-8 text-amber-600" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href={`https://wa.me/${CONFIG.phone.replace(/\+/g, "")}?text=Olá! Gostaria de agendar uma sessão fotográfica. Pode me ajudar?`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all hover:scale-105 shadow-lg"
          >
            <Rocket className="w-5 h-5" />
            Começar Agora
          </a>
        </div>
      </div>
    </section>
  );
}
