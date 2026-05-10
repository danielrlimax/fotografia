import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { WhatsAppIcon } from "./Icons";
import { CONFIG } from "../config";

export default function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);
  const [tooltip, setTooltip] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (visible) {
      const t = setTimeout(() => setTooltip(true), 4000);
      return () => clearTimeout(t);
    }
  }, [visible]);

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-2 sm:gap-3 safe-bottom">
      {/* Tooltip bubble – hidden on very small screens */}
      {tooltip && (
        <div className="relative bg-white shadow-2xl rounded-2xl p-3 sm:p-4 max-w-[220px] sm:max-w-[260px] animate-fade-in border border-gray-100">
          <button
            onClick={() => setTooltip(false)}
            className="absolute -top-2 -right-2 bg-gray-200 hover:bg-gray-300 rounded-full p-1 transition-colors"
          >
            <X className="w-3 h-3 text-gray-600" />
          </button>
          <p className="text-gray-800 text-xs sm:text-sm font-medium mb-1">
            Olá! Posso ajudar?
          </p>
          <p className="text-gray-500 text-[10px] sm:text-xs mb-2 sm:mb-3">
            Tire suas dúvidas ou solicite um orçamento pelo WhatsApp.
          </p>
          <a
            href={`https://wa.me/${CONFIG.phone.replace(/\+/g, "")}?text=Olá! Vim pelo site e gostaria de mais informações.`}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center bg-green-500 hover:bg-green-600 text-white text-xs sm:text-sm font-semibold py-2 px-3 sm:px-4 rounded-lg transition-colors"
          >
            Iniciar Conversa
          </a>
          {/* Arrow */}
          <div className="absolute -bottom-2 right-5 sm:right-6 w-4 h-4 bg-white border-r border-b border-gray-100 rotate-45" />
        </div>
      )}

      {/* WhatsApp Button */}
      <a
        href={`https://wa.me/${CONFIG.phone.replace(/\+/g, "")}?text=Olá! Vim pelo site e gostaria de mais informações.`}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative w-14 h-14 sm:w-16 sm:h-16 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-2xl shadow-green-500/30 transition-all hover:scale-110"
      >
        {/* Pulse effect */}
        <span className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-20" />
        <WhatsAppIcon className="w-7 h-7 sm:w-8 sm:h-8 text-white relative z-10" />
      </a>
    </div>
  );
}
