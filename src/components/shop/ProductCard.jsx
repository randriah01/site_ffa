import React, { useState } from 'react';
import { Heart, ShoppingCart, Eye } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../../utils';
import { useCart } from './CartContext';
import { motion } from 'framer-motion';

const categoryLabels = {
  fruits_seches: { label: 'Fruits Séchés', emoji: '🍌', color: 'bg-amber-100 text-amber-800' },
  fruits_confits: { label: 'Fruits Confits', emoji: '🍓', color: 'bg-rose-100 text-rose-800' },
  jus_frais: { label: 'Jus Frais', emoji: '🥭', color: 'bg-orange-100 text-orange-800' }
};

export default function ProductCard({ product, index = 0 }) {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const [isHovered, setIsHovered] = useState(false);
  const [addedAnimation, setAddedAnimation] = useState(false);
  const cat = categoryLabels[product.category] || {};

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 600);
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
    >
      <Link to={createPageUrl('ProductDetail') + `?id=${product.id}`}>
        <div 
          className="fruit-card group relative bg-white rounded-2xl overflow-hidden transition-all duration-500 border border-gray-100"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Image */}
          <div className="relative overflow-hidden aspect-square bg-gray-50">
            <img
              src={product.image_url}
              alt={product.name}
              className="fruit-image w-full h-full object-cover transition-transform duration-700"
            />
            
            {/* Badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-1.5">
              {product.is_bestseller && (
                <Badge className="bg-green-600 text-white text-xs font-semibold px-2.5 py-1 shadow-md">
                  BEST SELLER
                </Badge>
              )}
              {product.is_new && (
                <Badge className="bg-orange-500 text-white text-xs font-semibold px-2.5 py-1 shadow-md">
                  NOUVEAU
                </Badge>
              )}
            </div>

            {/* Wishlist button */}
            <button
              onClick={handleToggleWishlist}
              className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 shadow-md
                ${isInWishlist(product.id) ? 'bg-red-500 text-white' : 'bg-white/90 text-gray-500 hover:bg-red-50 hover:text-red-500'}
                ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'}
              `}
            >
              <Heart className="w-4 h-4" fill={isInWishlist(product.id) ? 'white' : 'none'} />
            </button>

            {/* Add to cart overlay */}
            <div className={`absolute bottom-0 left-0 right-0 p-3 transition-all duration-400 ${isHovered ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}>
              <Button 
                onClick={handleAddToCart}
                className={`w-full rounded-xl font-semibold transition-all duration-300 ${addedAnimation ? 'bg-green-600 scale-95' : 'bg-green-700 hover:bg-green-800'}`}
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                {addedAnimation ? 'Ajouté !' : 'Ajouter au Panier'}
              </Button>
            </div>
          </div>

          {/* Info */}
          <div className="p-4">
            <div className="flex items-center gap-1.5 mb-1.5">
              <span className="text-xs">{cat.emoji}</span>
              <span className={`text-xs font-medium uppercase tracking-wide ${product.category === 'fruits_seches' ? 'text-amber-700' : product.category === 'fruits_confits' ? 'text-rose-700' : 'text-orange-700'}`}>
                {cat.label}
              </span>
            </div>
            <h3 className="font-semibold text-gray-900 text-sm leading-tight mb-1 line-clamp-1">{product.name}</h3>
            <p className="text-xs text-gray-500 line-clamp-1 mb-3">{product.description}</p>
            <div className="flex items-end justify-between">
              <span className="text-lg font-bold text-green-700">{product.price?.toLocaleString()} Ar</span>
              <span className="text-xs text-gray-400">{product.weight}</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}