import { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { CONFIG } from "../config";

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const testimonials = CONFIG.testimonials;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const navigate = (dir: number) => {
    setCurrent((prev) => (prev + dir + testimonials.length) % testimonials.length);
  };

  return (
    <section id="depoimentos" className="py-24 bg-gray-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-72 h-72 bg-amber-500 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-amber-400 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-amber-400 font-medium tracking-[0.3em] uppercase text-sm mb-3">
            O que dizem sobre mim
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Depoimentos
          </h2>
          <div className="w-16 h-[2px] bg-amber-500 mx-auto" />
        </div>

        {/* Main Testimonial Carousel */}
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 sm:p-12">
            <Quote className="w-12 h-12 text-amber-500/30 absolute top-8 left-8" />

            <div className="text-center pt-8">
              {/* Stars */}
              <div className="flex justify-center gap-1 mb-6">
                {[...Array(testimonials[current].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
                ))}
              </div>

              {/* Text */}
              <p className="text-xl sm:text-2xl text-white/90 font-light italic leading-relaxed mb-8 min-h-[100px]">
                "{testimonials[current].text}"
              </p>

              {/* Author */}
              <div className="flex items-center justify-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-white font-bold text-lg">
                  {testimonials[current].name.charAt(0)}
                </div>
                <div className="text-left">
                  <p className="text-white font-semibold text-lg">
                    {testimonials[current].name}
                  </p>
                  <p className="text-amber-400 text-sm">
                    {testimonials[current].role}
                  </p>
                </div>
              </div>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={() => navigate(-1)}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white p-2 transition-colors"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>
            <button
              onClick={() => navigate(1)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white p-2 transition-colors"
            >
              <ChevronRight className="w-8 h-8" />
            </button>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  i === current
                    ? "bg-amber-400 w-8"
                    : "bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Mini testimonial cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-16">
          {testimonials.slice(0, 3).map((t, i) => (
            <div
              key={i}
              className={`bg-white/5 border border-white/10 rounded-xl p-6 cursor-pointer transition-all hover:bg-white/10 ${
                i === current ? "ring-2 ring-amber-500" : ""
              }`}
              onClick={() => setCurrent(i)}
            >
              <div className="flex gap-1 mb-3">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} className="w-3 h-3 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <p className="text-white/60 text-sm line-clamp-3 mb-3">
                "{t.text}"
              </p>
              <p className="text-white text-sm font-semibold">{t.name}</p>
              <p className="text-amber-400 text-xs">{t.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
