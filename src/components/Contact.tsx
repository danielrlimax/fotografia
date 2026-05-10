import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
} from "lucide-react";
import { WhatsAppIcon, InstagramIcon, FacebookIcon, YoutubeIcon } from "./Icons";
import { CONFIG } from "../config";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    date: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Olá! Meu nome é ${formData.name}.%0A%0AEmail: ${formData.email}%0ATelefone: ${formData.phone}%0AServiço: ${formData.service}%0AData desejada: ${formData.date}%0A%0AMensagem: ${formData.message}`;
    window.open(
      `https://wa.me/${CONFIG.phone.replace(/\+/g, "")}?text=${msg}`,
      "_blank"
    );
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  const handleEmailSubmit = () => {
    const subject = encodeURIComponent(
      `Orçamento Fotografia - ${formData.service || "Consulta"}`
    );
    const body = encodeURIComponent(
      `Olá!\n\nMeu nome é ${formData.name}.\n\nTelefone: ${formData.phone}\nServiço desejado: ${formData.service}\nData desejada: ${formData.date}\n\n${formData.message}\n\nAguardo retorno!\nObrigado(a).`
    );
    window.open(`mailto:${CONFIG.email}?subject=${subject}&body=${body}`);
  };

  return (
    <section id="contato" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-amber-600 font-medium tracking-[0.3em] uppercase text-sm mb-3">
            Vamos conversar
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            Entre em Contato
          </h2>
          <div className="w-16 h-[2px] bg-amber-500 mx-auto mb-6" />
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Pronta para capturar seus momentos especiais? Preencha o formulário
            ou entre em contato diretamente. Respondemos em até 2 horas!
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Quick contact cards */}
            <a
              href={`https://wa.me/${CONFIG.phone.replace(/\+/g, "")}?text=Olá! Gostaria de saber mais sobre seus serviços de fotografia.`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 bg-green-50 hover:bg-green-100 border border-green-200 rounded-xl transition-all group"
            >
              <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <WhatsAppIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">WhatsApp</p>
                <p className="text-green-600 text-sm">{CONFIG.phoneDisplay}</p>
              </div>
            </a>

            <a
              href={`tel:${CONFIG.phone}`}
              className="flex items-center gap-4 p-5 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-xl transition-all group"
            >
              <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">Telefone</p>
                <p className="text-blue-600 text-sm">{CONFIG.phoneDisplay}</p>
              </div>
            </a>

            <a
              href={`mailto:${CONFIG.email}`}
              className="flex items-center gap-4 p-5 bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-xl transition-all group"
            >
              <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">E-mail</p>
                <p className="text-amber-600 text-sm">{CONFIG.email}</p>
              </div>
            </a>

            <div className="flex items-center gap-4 p-5 bg-gray-50 border border-gray-200 rounded-xl">
              <div className="w-12 h-12 bg-gray-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">Localização</p>
                <p className="text-gray-500 text-sm">
                  {CONFIG.address}
                  <br />
                  {CONFIG.city} - {CONFIG.state}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-5 bg-purple-50 border border-purple-200 rounded-xl">
              <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">Horário</p>
                <p className="text-purple-600 text-sm">
                  Seg-Sex: 9h às 18h
                  <br />
                  Sáb: 9h às 14h
                </p>
              </div>
            </div>

            {/* Social */}
            <div className="pt-4">
              <p className="text-gray-500 text-sm font-medium mb-3">
                Redes Sociais
              </p>
              <div className="flex gap-3">
                {[
                  { icon: InstagramIcon, href: CONFIG.instagram, color: "hover:bg-pink-500" },
                  { icon: FacebookIcon, href: CONFIG.facebook, color: "hover:bg-blue-600" },
                  { icon: YoutubeIcon, href: CONFIG.youtube, color: "hover:bg-red-600" },
                ].map((social, i) => (
                  <a
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-11 h-11 bg-gray-100 ${social.color} rounded-full flex items-center justify-center text-gray-500 hover:text-white transition-all hover:scale-110`}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="bg-gray-50 rounded-2xl p-8 border border-gray-100"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Solicite seu Orçamento
              </h3>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Nome Completo *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Seu nome"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all bg-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    E-mail *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="seu@email.com"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all bg-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Telefone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="(11) 99999-9999"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all bg-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Serviço Desejado *
                  </label>
                  <select
                    name="service"
                    required
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all bg-white"
                  >
                    <option value="">Selecione...</option>
                    {CONFIG.services.map((s, i) => (
                      <option key={i} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                    <option value="Outro">Outro</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Data Desejada
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all bg-white"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Mensagem *
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Conte-me mais sobre o que você procura..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all resize-none bg-white"
                  />
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 mt-6">
                <button
                  type="submit"
                  className="flex-1 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3.5 rounded-xl font-semibold transition-all hover:scale-[1.02] shadow-lg"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  Enviar via WhatsApp
                </button>
                <button
                  type="button"
                  onClick={handleEmailSubmit}
                  className="flex-1 flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-6 py-3.5 rounded-xl font-semibold transition-all hover:scale-[1.02] shadow-lg"
                >
                  <Send className="w-5 h-5" />
                  Enviar por E-mail
                </button>
              </div>

              {/* Success Message */}
              {sent && (
                <div className="mt-4 flex items-center gap-2 text-green-600 bg-green-50 p-4 rounded-xl">
                  <CheckCircle2 className="w-5 h-5" />
                  <span className="font-medium">
                    Mensagem preparada! Confirme no WhatsApp.
                  </span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
