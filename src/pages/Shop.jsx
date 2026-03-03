import React, { useState, useMemo, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import ProductCard from '../components/shop/ProductCard';
import { Search, SlidersHorizontal } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import FooterSection from '../components/home/FooterSection';


const categories = [
  { key: 'all', label: 'All', emoji: '' },
  { key: 'fruits_seches', label: 'Dried Fruits', emoji: '🍌' },
  { key: 'fruits_confits', label: 'Candied Fruits', emoji: '🍓' },
  { key: 'jus_frais', label: 'Fruit Juices', emoji: '🥭' },
  { key: 'huiles_essentielles', label: 'Essential Oils', emoji: '🌸' },
  { key: 'huiles_vegetales', label: 'Vegetable Oils', emoji: '🫒' },
  { key: 'poudres_naturelles', label: 'Natural Powder', emoji: '🌿' },
  { key: 'epices', label: 'Spices', emoji: '🌶️' },
  { key: 'confitures', label: 'Jam', emoji: '🍯' },
  { key: 'miel', label: 'Honey', emoji: '🐝' },
  { key: 'autres', label: 'Other', emoji: '✨' },
];

export default function Shop() {
  const params = new URLSearchParams(window.location.search);
  const initialCat = params.get('category') || 'all';

  const [activeCategory, setActiveCategory] = useState(initialCat);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    base44.entities.Product.list('-created_date', 200).then(data => {
      setProducts(data);
      setIsLoading(false);
    });
    const unsub = base44.entities.Product.subscribe((event) => {
      if (event.type === 'create') setProducts(prev => [event.data, ...prev]);
      else if (event.type === 'update') setProducts(prev => prev.map(p => p.id === event.id ? event.data : p));
      else if (event.type === 'delete') setProducts(prev => prev.filter(p => p.id !== event.id));
    });
    return unsub;
  }, []);

  const filtered = useMemo(() => {
    let result = products;

    if (activeCategory !== 'all') {
      result = result.filter(p => p.category === activeCategory);
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name?.toLowerCase().includes(q) || 
        p.description?.toLowerCase().includes(q)
      );
    }

    switch (sortBy) {
      case 'price_asc': result = [...result].sort((a, b) => a.price - b.price); break;
      case 'price_desc': result = [...result].sort((a, b) => b.price - a.price); break;
      case 'name': result = [...result].sort((a, b) => a.name.localeCompare(b.name)); break;
      default: result = [...result].sort((a, b) => (b.is_bestseller ? 1 : 0) - (a.is_bestseller ? 1 : 0));
    }

    return result;
  }, [products, activeCategory, searchQuery, sortBy]);

  return (
    <div className="min-h-screen">
      {/* Filters Bar */}
      <div className="sticky top-16 z-30 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-6">
            {/* Categories */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-hide">
              {categories.map(cat => (
                <button
                  key={cat.key}
                  onClick={() => setActiveCategory(cat.key)}
                  className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeCategory === cat.key
                      ? 'bg-green-700 text-white shadow-md'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {cat.emoji && <span className="mr-1">{cat.emoji}</span>}
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="flex-1" />

            {/* Search & Sort */}
            <div className="flex items-center gap-3">
              <div className="relative flex-1 md:w-52">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Rechercher..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="pl-9 rounded-xl h-10 text-sm bg-gray-50 border-gray-200"
                />
              </div>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-36 rounded-xl h-10 text-sm bg-gray-50 border-gray-200">
                  <SlidersHorizontal className="w-3.5 h-3.5 mr-1.5 text-gray-400" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">En vedette</SelectItem>
                  <SelectItem value="price_asc">Prix ↑</SelectItem>
                  <SelectItem value="price_desc">Prix ↓</SelectItem>
                  <SelectItem value="name">Nom A-Z</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>

      {/* Products */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <p className="text-sm text-gray-500 mb-6">{filtered.length} produit{filtered.length !== 1 ? 's' : ''}</p>

        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[1,2,3,4,5,6,7,8].map(i => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-100 rounded-2xl aspect-square mb-3" />
                <div className="bg-gray-100 h-4 rounded mb-2 w-3/4" />
                <div className="bg-gray-100 h-3 rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <span className="text-5xl mb-4 block">🍍</span>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Aucun produit trouvé</h3>
            <p className="text-gray-500">Essayez de modifier vos filtres ou votre recherche.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        )}
      </div>

      <FooterSection />
    </div>
  );
}