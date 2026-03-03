import React from 'react';
import { Leaf, Sun, Heart, Award } from 'lucide-react';
import { motion } from 'framer-motion';
import FooterSection from '../components/home/FooterSection';

const LOGO_URL = "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_68e52c504919a51dfeff8fe5/4aab19968_IMG-20241213-WA0006-removebg-preview.png";
const ABOUT_IMG = "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6995ee63aa3a1a15a993d685/c8f2f380c_22d571be-b904-45e9-b73a-ec203670f2dd.jpg";

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6995ee63aa3a1a15a993d685/28524534d_slices-apple-citrus-fruit-plum-grape-blue-berries-sunlight.jpg"
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-white/75" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <img src={LOGO_URL} alt="Logo" className="w-24 h-24 object-contain mx-auto mb-6" />
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
              Fruits Frais <span className="italic text-green-700">d'Antsirabe</span>
            </h1>
            <p className="text-gray-700 text-lg max-w-2xl mx-auto leading-relaxed">
              Spécialiste en transformation de fruits tropicaux depuis Antsirabe, Madagascar.
              Nous sélectionnons les meilleurs fruits locaux pour créer des produits naturels d'exception.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <img src={ABOUT_IMG} alt="Our Story" className="rounded-3xl w-full aspect-[3/4] object-cover shadow-2xl" />
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <span className="text-green-600 font-semibold text-sm uppercase tracking-widest">Notre Histoire</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-6 text-gray-900">
              De la Ferme à <span className="italic text-green-700">Votre Table</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Fondée à Antsirabe, au cœur de Madagascar, notre entreprise est née d'une passion
              pour les fruits tropicaux et d'un engagement envers la qualité naturelle.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Nous travaillons directement avec les agriculteurs locaux pour sélectionner les fruits
              les plus mûrs et les plus savoureux. Chaque produit est préparé artisanalement,
              sans additifs artificiels, pour préserver toute la richesse des saveurs tropicales.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Notre mission est simple : offrir le meilleur de la nature malgache au monde entier,
              tout en soutenant les communautés locales et en respectant l'environnement.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 bg-[#faf8f4]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-green-600 font-semibold text-sm uppercase tracking-widest">Nos Valeurs</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-3 text-gray-900">
              Ce Qui Nous <span className="italic text-green-700">Anime</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Leaf, title: 'Naturel', desc: 'Ingrédients 100% naturels sans aucun additif', color: 'bg-green-50 text-green-600' },
              { icon: Sun, title: 'Artisanal', desc: 'Préparation artisanale et séchage au soleil', color: 'bg-amber-50 text-amber-600' },
              { icon: Heart, title: 'Local', desc: 'Soutien aux agriculteurs de la région', color: 'bg-rose-50 text-rose-600' },
              { icon: Award, title: 'Excellence', desc: 'Standards de qualité les plus élevés', color: 'bg-blue-50 text-blue-600' },
            ].map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`w-14 h-14 ${v.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                  <v.icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold mb-2">{v.title}</h3>
                <p className="text-gray-500 text-sm">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <FooterSection />
    </div>
  );
}