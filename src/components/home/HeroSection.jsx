import React, { useState, useEffect } from 'react';
import { ShoppingCart, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../../utils';
import { motion, AnimatePresence } from 'framer-motion';

const SLIDES = [
  {
    url: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6995ee63aa3a1a15a993d685/ad72d8101_tropical-fruits-background-with-copyspace.jpg",
    align: 'left',
    textColor: 'white',
    accentColor: '#f4a800',
    overlay: 'rgba(0,0,0,0.15)',
  },
  {
    url: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6995ee63aa3a1a15a993d685/5c45f77f6_top-view-selection-organic-lemons-grapefruits.jpg",
    align: 'right',
    textColor: '#1a3a1a',
    accentColor: '#c45200',
    overlay: 'rgba(255,255,255,0.15)',
  },
  {
    url: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6995ee63aa3a1a15a993d685/8ba93ba56_isolated-citrus-fruit-row-against-yellow-background-green-lime-apple-lemon-cumquat-orange-fortunella-peach-nutritious-tropical-fruits-offering-host-vitamins-keep-you-healthy.jpg",
    align: 'bottom',
    textColor: 'white',
    accentColor: '#ffe066',
    overlay: 'rgba(0,0,0,0.22)',
  },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const slide = SLIDES[current];

  const containerClass = slide.align === 'bottom'
    ? 'relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex items-end pb-16 md:pb-20 min-h-[92vh]'
    : slide.align === 'right'
    ? 'relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex justify-end items-center min-h-[92vh]'
    : 'relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex items-center min-h-[92vh]';

  const textBoxClass = slide.align === 'bottom'
    ? 'max-w-2xl'
    : 'max-w-xl';

  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden">
      {/* Slideshow */}
      <AnimatePresence mode="sync">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          <img src={slide.url} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: slide.overlay }} />
        </motion.div>
      </AnimatePresence>

      {/* Slide indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`transition-all duration-500 rounded-full ${i === current ? 'w-8 h-2 bg-white shadow' : 'w-2 h-2 bg-white/50'}`}
          />
        ))}
      </div>

      {/* Content */}
      <div className={containerClass}>
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className={textBoxClass}
          >
            <h1
              className="text-4xl md:text-6xl lg:text-7xl mb-8 leading-tight"
              style={{
                fontFamily: 'Georgia, serif',
                fontStyle: 'italic',
                fontWeight: 300,
                color: slide.textColor,
                letterSpacing: '0px',
                lineHeight: 1.15,
                textShadow: slide.align === 'left' ? '0 2px 30px rgba(0,0,0,0.2)' : 'none',
              }}
            >
              Savourez les fruits{' '}
              <span style={{ color: slide.accentColor }}>autrement</span>
            </h1>

            <div className="flex flex-col sm:flex-row items-start gap-4">
              <Link to={createPageUrl('Shop')}>
                <Button
                  className="h-13 px-8 rounded-full font-semibold text-base shadow-lg transition-all duration-300 hover:scale-105"
                  style={{
                    background: slide.align === 'left' ? '#f97316' : '#166534',
                    color: 'white',
                    border: 'none',
                  }}
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Acheter Maintenant
                </Button>
              </Link>
              <Link to={createPageUrl('Shop')}>
                <Button
                  variant="outline"
                  className="h-13 px-8 rounded-full font-semibold text-base transition-all duration-300 hover:scale-105"
                  style={{
                    borderColor: slide.textColor === 'white' ? 'rgba(255,255,255,0.5)' : slide.accentColor,
                    color: slide.textColor,
                    background: slide.textColor === 'white' ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.6)',
                    backdropFilter: 'blur(8px)',
                  }}
                >
                  Voir les Produits
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}