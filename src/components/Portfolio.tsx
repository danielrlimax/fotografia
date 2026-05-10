import { useState, useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { CONFIG } from "../config";

type Category = keyof typeof CONFIG.portfolio;

const categories: { key: Category; label: string }[] = [
  { key: "casamentos", label: "Casamentos" },
  { key: "retratos", label: "Retratos" },
  { key: "familia", label: "Família" },
  { key: "eventos", label: "Eventos" },
];

export default function Portfolio() {
  const [active, setActive] = useState<Category>("casamentos");
  const [lightbox, setLightbox] = useState<{ src: string; index: number } | null>(null);
  const [showAll, setShowAll] = useState(false);

  const images = CONFIG.portfolio[active];
  const displayed = showAll ? images : images.slice(0, 6);

  const openLightbox = (src: string, index: number) => {
    setLightbox({ src, index });
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setLightbox(null);
    document.body.style.overflow = "";
  };

  const navigate = useCallback(
    (dir: number) => {
      if (!lightbox) return;
      const newIndex = (lightbox.index + dir + images.length) % images.length;
      setLightbox({ src: images[newIndex], index: newIndex });
    },
    [lightbox, images]
  );

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (!lightbox) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") navigate(-1);
      if (e.key === "ArrowRight") navigate(1);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightbox, navigate]);

  return (
    <section id="portfolio" className="py-16 sm:py-20 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <p className="text-amber-600 font-medium tracking-[0.2em] sm:tracking-[0.3em] uppercase text-xs sm:text-sm mb-2 sm:mb-3">
            Meus trabalhos
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-3 sm:mb-4">
            Portfólio
          </h2>
          <div className="w-12 sm:w-16 h-[2px] bg-amber-500 mx-auto mb-4 sm:mb-6" />
          <p className="text-gray-500 max-w-2xl mx-auto text-sm sm:text-base md:text-lg">
            Cada imagem conta uma história. Explore meus trabalhos e descubra como
            posso eternizar seus momentos mais especiais.
          </p>
        </div>

        {/* Category Tabs – horizontally scrollable on mobile */}
        <div className="-mx-5 px-5 sm:mx-0 sm:px-0 mb-8 sm:mb-12">
          <div className="flex sm:flex-wrap sm:justify-center gap-2 sm:gap-3 overflow-x-auto pb-2 sm:pb-0 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => {
                  setActive(cat.key);
                  setShowAll(false);
                }}
                className={`flex-shrink-0 px-5 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all ${
                  active === cat.key
                    ? "bg-amber-600 text-white shadow-lg shadow-amber-200"
                    : "bg-white text-gray-600 hover:text-amber-600 hover:bg-amber-50 border border-gray-200"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-5">
          {displayed.map((src, i) => (
            <div
              key={`${active}-${i}`}
              className="group relative overflow-hidden rounded-xl cursor-pointer aspect-[4/3] shadow-md hover:shadow-2xl transition-all duration-500"
              onClick={() => openLightbox(src, i)}
            >
              <img
                src={src}
                alt={`${active} foto ${i + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                <div className="bg-white/20 backdrop-blur-sm p-3 sm:p-4 rounded-full">
                  <ZoomIn className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
              </div>
              <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                <p className="text-white font-bold text-base sm:text-lg">
                  {categories.find((c) => c.key === active)?.label}
                </p>
                <p className="text-white/70 text-xs sm:text-sm">Foto {i + 1}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Show more */}
        {images.length > 6 && !showAll && (
          <div className="text-center mt-8 sm:mt-10">
            <button
              onClick={() => setShowAll(true)}
              className="bg-white border-2 border-amber-500 text-amber-600 hover:bg-amber-600 hover:text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-full font-semibold transition-all text-sm sm:text-base"
            >
              Ver Mais Fotos
            </button>
          </div>
        )}

        {/* Lightbox */}
        {lightbox && (
          <div
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
            onClick={closeLightbox}
          >
            {/* Close */}
            <button
              onClick={closeLightbox}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 text-white/70 hover:text-white z-10 p-2"
            >
              <X className="w-6 h-6 sm:w-8 sm:h-8" />
            </button>

            {/* Prev */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigate(-1);
              }}
              className="absolute left-1 sm:left-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white z-10 p-1 sm:p-2"
            >
              <ChevronLeft className="w-8 h-8 sm:w-10 sm:h-10" />
            </button>

            {/* Next */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigate(1);
              }}
              className="absolute right-1 sm:right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white z-10 p-1 sm:p-2"
            >
              <ChevronRight className="w-8 h-8 sm:w-10 sm:h-10" />
            </button>

            {/* Image */}
            <img
              src={lightbox.src}
              alt="Foto ampliada"
              className="max-w-[92vw] sm:max-w-[85vw] max-h-[80vh] sm:max-h-[90vh] object-contain rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />

            {/* Counter */}
            <p className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 text-white/50 text-xs sm:text-sm">
              {lightbox.index + 1} / {images.length}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
