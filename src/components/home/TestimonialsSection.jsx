import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
  {
    text: "Les fruits séchés de Fruits Frais d'Antsirabe sont incroyables ! Le goût est naturel et intense. Je recommande vivement !",
    author: "Ny Aina R.",
    rating: 5
  },
  {
    text: "Les écorces d'agrumes confites sont un vrai game-changer pour ma pâtisserie. Qualité premium et joliment emballées !",
    author: "Fanja A.",
    rating: 5
  },
  {
    text: "Le jus de mangue est tout simplement le meilleur que j'ai goûté. Pur, frais et sans additifs. Bravo !",
    author: "Tiana M.",
    rating: 5
  },
  {
    text: "Commande rapide, produits excellents. Les chips de banane sont devenues le snack préféré de toute la famille.",
    author: "Hery V.",
    rating: 5
  }
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 md:py-28 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-green-600 font-semibold text-sm uppercase tracking-widest">Témoignages</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 text-gray-900">
            Ce Que Disent Nos <span className="italic text-green-700">Clients</span>
          </h2>
        </motion.div>

        <div className="relative">
          <div className="bg-[#faf8f4] rounded-3xl p-8 md:p-12 min-h-[250px] flex items-center justify-center relative overflow-hidden">
            {/* Leaf decorations */}
            <div className="absolute top-0 left-0 w-32 h-32 opacity-5">
              <svg viewBox="0 0 100 100"><path d="M10,80 Q50,10 90,80" fill="none" stroke="#2d8a4e" strokeWidth="2"/></svg>
            </div>
            <div className="absolute bottom-0 right-0 w-32 h-32 opacity-5 rotate-180">
              <svg viewBox="0 0 100 100"><path d="M10,80 Q50,10 90,80" fill="none" stroke="#2d8a4e" strokeWidth="2"/></svg>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="text-center max-w-2xl"
              >
                <div className="flex items-center justify-center gap-1 mb-6">
                  {[...Array(testimonials[current].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 text-lg md:text-xl leading-relaxed italic mb-6">
                  "{testimonials[current].text}"
                </p>
                <p className="text-green-700 font-semibold">
                  — {testimonials[current].author}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Nav buttons */}
          <button
            onClick={() => setCurrent((current - 1 + testimonials.length) % testimonials.length)}
            className="absolute left-0 md:-left-5 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-gray-50 transition"
          >
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>
          <button
            onClick={() => setCurrent((current + 1) % testimonials.length)}
            className="absolute right-0 md:-right-5 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-gray-50 transition"
          >
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </button>

          {/* Dots */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  i === current ? 'bg-green-700 w-6' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}