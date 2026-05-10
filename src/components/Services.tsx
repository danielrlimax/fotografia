import {
  Heart,
  Users,
  Baby,
  Camera,
  Building2,
  Sparkles,
} from "lucide-react";
import { WhatsAppIcon } from "./Icons";
import { CONFIG } from "../config";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  heart: Heart,
  users: Users,
  baby: Baby,
  camera: Camera,
  building: Building2,
  sparkles: Sparkles,
};

export default function Services() {
  return (
    <section id="servicos" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-amber-600 font-medium tracking-[0.3em] uppercase text-sm mb-3">
            O que eu ofereço
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            Serviços
          </h2>
          <div className="w-16 h-[2px] bg-amber-500 mx-auto mb-6" />
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Ofereço uma variedade de serviços fotográficos personalizados para
            cada momento especial da sua vida.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CONFIG.services.map((service, i) => {
            const Icon = iconMap[service.icon] || Camera;
            return (
              <div
                key={i}
                className="group relative bg-white border border-gray-100 rounded-2xl p-8 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden"
              >
                {/* Decorative gradient */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                <div className="relative z-10">
                  {/* Icon */}
                  <div className="w-16 h-16 bg-amber-50 group-hover:bg-amber-100 rounded-2xl flex items-center justify-center mb-6 transition-colors">
                    <Icon className="w-8 h-8 text-amber-600" />
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-500 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Price */}
                  <div className="flex items-center justify-between">
                    <span className="text-amber-600 font-semibold text-sm">
                      {service.price}
                    </span>
                    <a
                      href={`https://wa.me/${CONFIG.phone.replace(/\+/g, "")}?text=Olá! Tenho interesse no serviço de ${service.title}. Poderia me passar mais informações?`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-gray-400 group-hover:text-amber-600 transition-colors flex items-center gap-1"
                    >
                      Saiba mais →
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Banner */}
        <div className="mt-16 bg-gradient-to-r from-amber-600 to-amber-700 rounded-2xl p-8 sm:p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white rounded-full translate-y-1/2 -translate-x-1/2" />
          </div>
          <div className="relative z-10">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Não encontrou o que procura?
            </h3>
            <p className="text-amber-100 mb-8 max-w-xl mx-auto text-lg">
              Cada projeto é único! Entre em contato e vamos criar juntos o
              pacote perfeito para você.
            </p>
            <a
              href={`https://wa.me/${CONFIG.phone.replace(/\+/g, "")}?text=Olá! Gostaria de um orçamento personalizado para um projeto fotográfico.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-amber-700 hover:bg-amber-50 px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 shadow-xl"
            >
              <WhatsAppIcon className="w-5 h-5" />
              Solicitar Orçamento Personalizado
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
