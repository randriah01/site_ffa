import React from 'react';
import { Leaf, Heart, Package, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    icon: Heart,
    title: '100% Naturel',
    desc: "Aucun additif artificiel, conservateur ou colorant. Juste des fruits purs.",
    color: 'bg-green-50 text-green-600'
  },
  {
    icon: Leaf,
    title: 'Localement Sourcé',
    desc: "Tous nos fruits proviennent de fermes locales de confiance dans la région d'Antsirabe.",
    color: 'bg-orange-50 text-orange-600'
  },
  {
    icon: Package,
    title: 'Emballage Éco',
    desc: "Emballages durables et biodégradables pour protéger notre planète.",
    color: 'bg-emerald-50 text-emerald-600'
  },
  {
    icon: Star,
    title: 'Qualité Premium',
    desc: "Cueillis à maturité optimale pour le meilleur goût et la meilleure nutrition.",
    color: 'bg-amber-50 text-amber-600'
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 md:py-28 px-4 bg-[#faf8f4]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-green-600 font-semibold text-sm uppercase tracking-widest">Pourquoi Nous Choisir</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 text-gray-900">
            Une Qualité que Vous <span className="italic text-green-700">Pouvez Goûter</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl p-6 md:p-8 text-center transition-all duration-500 hover:shadow-lg hover:-translate-y-1"
            >
              <div className={`w-14 h-14 ${f.color} rounded-2xl flex items-center justify-center mx-auto mb-5`}>
                <f.icon className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2 text-sm md:text-base">{f.title}</h3>
              <p className="text-gray-500 text-xs md:text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}