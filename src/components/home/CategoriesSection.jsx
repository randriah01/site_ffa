import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../../utils';
import { motion } from 'framer-motion';

const COLLECTION_IMAGES = [
  "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6995ee63aa3a1a15a993d685/1eda23058_IMG_0055.png",
  "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6995ee63aa3a1a15a993d685/b328abd3a_ballotin-de-fruits-confits-220g.jpg",
  "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6995ee63aa3a1a15a993d685/dd2292c56_orange-juice-cup-table-close-up.jpg"
];

const categories = [
  {
    key: 'fruits_seches',
    title: 'Fruits Séchés',
    desc: 'Fruits tropicaux soigneusement séchés au soleil, riches en saveurs naturelles concentrées',
    image: COLLECTION_IMAGES[0],
    emoji: '🍍'
  },
  {
    key: 'fruits_confits',
    title: 'Fruits Confits',
    desc: 'Fruits confits artisanaux préparés selon des recettes traditionnelles et des ingrédients premium',
    image: COLLECTION_IMAGES[1],
    emoji: '🍓'
  },
  {
    key: 'jus_frais',
    title: 'Jus Frais',
    desc: 'Jus frais pressés à froid à partir de fruits tropicaux locaux soigneusement sélectionnés',
    image: COLLECTION_IMAGES[2],
    emoji: '🥭'
  }
];

export default function CategoriesSection() {
  return (
    <section className="py-20 md:py-28 px-4 bg-[#faf8f4]">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-green-600 font-semibold text-sm uppercase tracking-widest">Nos Catégories</span>
          <h2 className="text-4xl md:text-5xl font-bold italic mt-3 text-gray-900" style={{ fontFamily: 'Georgia, serif', letterSpacing: '-0.5px' }}>
            Explorez Nos <span className="text-green-700">Collections</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.key}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <Link to={createPageUrl('Shop') + `?category=${cat.key}`}>
                <div className="group cursor-pointer">
                  <div className="relative overflow-hidden rounded-2xl aspect-[4/3] mb-5">
                    <img 
                      src={cat.image} 
                      alt={cat.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1.5 text-sm font-medium flex items-center gap-1.5">
                      <span>{cat.emoji}</span>
                      {cat.title}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{cat.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-3">{cat.desc}</p>
                  <span className="inline-flex items-center text-green-700 font-semibold text-sm group-hover:gap-2 gap-1 transition-all duration-300">
                    Voir les Produits
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}