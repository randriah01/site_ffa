import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, Heart, Minus, Plus, ChevronLeft, ArrowLeft, Check } from 'lucide-react';
import { useCart } from '../components/shop/CartContext';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { motion } from 'framer-motion';
import ProductCard from '../components/shop/ProductCard';
import FooterSection from '../components/home/FooterSection';

const categoryLabels = {
  fruits_seches: { label: 'Fruits Séchés', emoji: '🍌' },
  fruits_confits: { label: 'Fruits Confits', emoji: '🍓' },
  jus_frais: { label: 'Jus Frais', emoji: '🥭' }
};

export default function ProductDetail() {
  const params = new URLSearchParams(window.location.search);
  const productId = params.get('id');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addToCart, toggleWishlist, isInWishlist } = useCart();

  const { data: product, isLoading } = useQuery({
    queryKey: ['product', productId],
    queryFn: async () => {
      const products = await base44.entities.Product.filter({ id: productId });
      return products[0];
    },
    enabled: !!productId
  });

  const { data: related = [] } = useQuery({
    queryKey: ['related', product?.category],
    queryFn: () => base44.entities.Product.filter({ category: product.category }, '-created_date', 5),
    enabled: !!product?.category
  });

  const relatedProducts = related.filter(p => p.id !== productId).slice(0, 4);

  const handleAdd = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-12">
          <div className="animate-pulse bg-gray-100 rounded-2xl aspect-square" />
          <div className="space-y-4">
            <div className="animate-pulse bg-gray-100 h-8 rounded w-3/4" />
            <div className="animate-pulse bg-gray-100 h-6 rounded w-1/3" />
            <div className="animate-pulse bg-gray-100 h-24 rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-20">
        <h2 className="text-xl font-semibold mb-2">Produit introuvable</h2>
        <Link to={createPageUrl('Shop')} className="text-green-700 font-medium">Retour à la boutique</Link>
      </div>
    );
  }

  const cat = categoryLabels[product.category] || {};
  const totalPrice = product.price * quantity;

  return (
    <div>
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Back */}
        <Link to={createPageUrl('Shop')} className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 mb-8 transition">
          <ArrowLeft className="w-4 h-4" /> Retour à la boutique
        </Link>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
          {/* Image */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden bg-gray-50">
              <img 
                src={product.image_url} 
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {/* Badges */}
            <div className="absolute top-4 left-4 flex gap-2">
              {product.is_bestseller && (
                <Badge className="bg-green-600 text-white">BEST SELLER</Badge>
              )}
              {product.is_new && (
                <Badge className="bg-orange-500 text-white">NOUVEAU</Badge>
              )}
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="flex flex-col"
          >
            <div className="flex items-center gap-1.5 mb-3">
              <span>{cat.emoji}</span>
              <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">{cat.label}</span>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{product.name}</h1>
            <p className="text-2xl font-bold text-green-700 mb-6">{product.price?.toLocaleString()} Ar</p>

            <p className="text-gray-600 leading-relaxed mb-8">{product.description}</p>

            {/* Info */}
            <div className="space-y-4 mb-8">
              {product.ingredients && (
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">Ingrédients</span>
                  <p className="text-gray-900 font-medium mt-0.5">{product.ingredients}</p>
                </div>
              )}
              {product.weight && (
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">Poids / Volume</span>
                  <p className="text-gray-900 font-medium mt-0.5">{product.weight}</p>
                </div>
              )}
            </div>

            {/* Quantity */}
            <div className="mb-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 block mb-2">Quantité</span>
              <div className="flex items-center border rounded-xl w-fit">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-11 h-11 flex items-center justify-center hover:bg-gray-50 transition"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center font-semibold">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-11 h-11 flex items-center justify-center hover:bg-gray-50 transition"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mt-auto">
              <Button 
                onClick={handleAdd}
                className={`flex-1 h-14 rounded-2xl font-semibold text-base transition-all duration-300 ${
                  added ? 'bg-green-600' : 'bg-green-700 hover:bg-green-800'
                }`}
              >
                {added ? (
                  <><Check className="w-5 h-5 mr-2" /> Ajouté !</>
                ) : (
                  <><ShoppingCart className="w-5 h-5 mr-2" /> Ajouter au Panier — {totalPrice.toLocaleString()} Ar</>
                )}
              </Button>
              <Button 
                variant="outline" 
                onClick={() => toggleWishlist(product.id)}
                className={`h-14 w-14 rounded-2xl shrink-0 ${isInWishlist(product.id) ? 'bg-red-50 border-red-200 text-red-500' : ''}`}
              >
                <Heart className="w-5 h-5" fill={isInWishlist(product.id) ? 'currentColor' : 'none'} />
              </Button>
            </div>

            {/* Stock */}
            {product.in_stock !== false && (
              <div className="flex items-center gap-2 mt-4">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-sm text-green-700 font-medium">En stock</span>
              </div>
            )}
          </motion.div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-20 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Produits Similaires</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {relatedProducts.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
      <FooterSection />
    </div>
  );
}