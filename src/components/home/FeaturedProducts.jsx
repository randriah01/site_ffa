import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../../utils';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import ProductCard from '../shop/ProductCard';
import { motion } from 'framer-motion';

export default function FeaturedProducts() {
  const { data: products = [], isLoading } = useQuery({
    queryKey: ['featured-products'],
    queryFn: () => base44.entities.Product.filter({ is_bestseller: true }, '-created_date', 4),
  });

  if (isLoading) {
    return (
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[1,2,3,4].map(i => (
              <div key={i} className="animate-pulse bg-gray-100 rounded-2xl aspect-square" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 md:py-28 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-end justify-between mb-12"
        >
          <div>
            <span className="text-orange-500 font-semibold text-sm uppercase tracking-widest">Best Sellers</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-3 text-gray-900">
              Produits <span className="italic text-green-700">Vedettes</span>
            </h2>
          </div>
          <Link to={createPageUrl('Shop')} className="hidden md:flex items-center gap-1 text-gray-600 hover:text-green-700 font-medium transition-colors">
            Voir Tout <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        <div className="md:hidden text-center mt-8">
          <Link to={createPageUrl('Shop')} className="inline-flex items-center gap-1 text-green-700 font-semibold">
            Voir Tout <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}