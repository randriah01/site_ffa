import React from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { useCart } from '../components/shop/CartContext';
import ProductCard from '../components/shop/ProductCard';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { Button } from '@/components/ui/button';
import FooterSection from '../components/home/FooterSection';

export default function Wishlist() {
  const { wishlist } = useCart();

  const { data: products = [], isLoading } = useQuery({
    queryKey: ['products-all'],
    queryFn: () => base44.entities.Product.list('-created_date', 100),
  });

  const wishlistProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Ma Liste de Souhaits</h1>
        <p className="text-gray-500 mb-8">{wishlistProducts.length} produit{wishlistProducts.length !== 1 ? 's' : ''}</p>

        {wishlistProducts.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Votre liste est vide</h3>
            <p className="text-gray-500 mb-6">Découvrez nos produits et ajoutez vos favoris</p>
            <Link to={createPageUrl('Shop')}>
              <Button className="bg-green-700 hover:bg-green-800 rounded-xl">
                Découvrir la Boutique
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {wishlistProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        )}
      </div>
      <FooterSection />
    </div>
  );
}