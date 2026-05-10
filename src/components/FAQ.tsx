import { useState } from "react";
import { ChevronDown, MessageCircle } from "lucide-react";
import { WhatsAppIcon } from "./Icons";
import { CONFIG } from "../config";

function FAQItem({
  question,
  answer,
  isOpen,
  toggle,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  toggle: () => void;
}) {
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden transition-all hover:shadow-md">
      <button
        onClick={toggle}
        className="w-full flex items-center justify-between p-6 text-left bg-white hover:bg-amber-50/50 transition-colors"
      >
        <span className="font-semibold text-gray-900 pr-4">{question}</span>
        <ChevronDown
          className={`w-5 h-5 text-amber-600 flex-shrink-0 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="p-6 pt-0 bg-white">
          <div className="border-t border-gray-100 pt-4">
            <p className="text-gray-600 leading-relaxed">{answer}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-amber-600 font-medium tracking-[0.3em] uppercase text-sm mb-3">
            Dúvidas frequentes
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            Perguntas Frequentes
          </h2>
          <div className="w-16 h-[2px] bg-amber-500 mx-auto mb-6" />
          <p className="text-gray-500 max-w-xl mx-auto text-lg">
            Tire suas dúvidas sobre meus serviços. Se não encontrar o que
            procura, entre em contato!
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {CONFIG.faq.map((item, i) => (
            <FAQItem
              key={i}
              question={item.question}
              answer={item.answer}
              isOpen={openIndex === i}
              toggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>

        {/* Still have questions */}
        <div className="mt-12 text-center bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">
          <MessageCircle className="w-10 h-10 text-amber-500 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-gray-900 mb-2">
            Ainda tem dúvidas?
          </h3>
          <p className="text-gray-500 mb-6">
            Estou pronta para responder todas as suas perguntas pessoalmente.
          </p>
          <a
            href={`https://wa.me/${CONFIG.phone.replace(/\+/g, "")}?text=Olá! Tenho algumas dúvidas sobre seus serviços de fotografia.`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-8 py-3.5 rounded-full font-semibold transition-all hover:scale-105 shadow-lg"
          >
            <WhatsAppIcon className="w-5 h-5" />
            Pergunte no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
