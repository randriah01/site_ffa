import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../../utils';
import { motion } from 'framer-motion';

const CTA_BG = "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6995ee63aa3a1a15a993d685/59212974c_slices-apple-citrus-fruit-plum-grape-blue-berries-sunlight.jpg";

export default function CTASection() {
  return (
    <section className="relative py-24 md:py-32 px-4 overflow-hidden">
      <div className="absolute inset-0">
        <img src={CTA_BG} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-green-900/80 via-green-800/70 to-yellow-700/60" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-white/80 text-xs font-medium tracking-widest uppercase mb-4">
            De la nature à votre table
          </p>
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-2" style={{ fontFamily: 'Inter, system-ui, sans-serif', fontStyle: 'normal', letterSpacing: '-0.5px' }}>
            Commandez Maintenant &
          </h2>
          <h2 className="text-2xl md:text-4xl font-bold mb-6" style={{ fontFamily: 'Inter, system-ui, sans-serif', fontStyle: 'normal', color: '#e8a838', letterSpacing: '-0.5px' }}>
            Goûtez la Fraîcheur
          </h2>
          <Link to={createPageUrl('Shop')}>
            <Button className="h-12 px-8 rounded-full bg-white text-green-800 hover:bg-gray-100 font-semibold text-sm shadow-xl transition-all duration-300 hover:scale-105">
              Commander Maintenant
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}