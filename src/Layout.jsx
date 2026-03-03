import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from './utils';
import { ShoppingCart, Heart, Menu, X } from 'lucide-react';
import { CartProvider, useCart } from './components/shop/CartContext';
import CartDrawer from './components/shop/CartDrawer';
import { motion, AnimatePresence } from 'framer-motion';

const LOGO_URL = "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_68e52c504919a51dfeff8fe5/4aab19968_IMG-20241213-WA0006-removebg-preview.png";

const navLinks = [
  { label: 'Boutique', page: 'Shop' },
  { label: 'Fruits Séchés', page: 'Shop', param: '?category=fruits_seches' },
  { label: 'Fruits Confits', page: 'Shop', param: '?category=fruits_confits' },
  { label: 'Jus Frais', page: 'Shop', param: '?category=jus_frais' },
  { label: 'À Propos', page: 'About' },
];

function NavContent({ children, currentPageName }) {
  const { cartCount, showCartNotification } = useCart();
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const isHome = currentPageName === 'Home';

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${isHome ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-white shadow-sm'}`}>
        <nav className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link to={createPageUrl('Home')} className="flex items-center gap-2.5 shrink-0">
            <img src={LOGO_URL} alt="Fruits Frais" className="w-10 h-10 object-contain" />
            <div className="leading-tight">
              <span className="font-bold text-green-800 text-base">Fruits Frais</span>
              <span className="text-[10px] text-gray-400 block uppercase tracking-wider">D'ANTSIRABE</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map(link => (
              <Link
                key={link.label}
                to={createPageUrl(link.page) + (link.param || '')}
                className="text-sm font-medium text-gray-700 hover:text-green-700 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Link to={createPageUrl('Wishlist')} className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-gray-100 transition text-gray-600">
              <Heart className="w-5 h-5" />
            </Link>
            <button 
              onClick={() => setCartOpen(true)} 
              className="relative w-9 h-9 rounded-full flex items-center justify-center hover:bg-gray-100 transition text-gray-600"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-green-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center"
                >
                  {cartCount}
                </motion.span>
              )}
            </button>
            <button 
              onClick={() => setMobileMenu(!mobileMenu)} 
              className="md:hidden w-9 h-9 rounded-full flex items-center justify-center hover:bg-gray-100 transition text-gray-600"
            >
              {mobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenu && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t overflow-hidden"
            >
              <div className="px-4 py-4 space-y-1">
                {navLinks.map(link => (
                  <Link
                    key={link.label}
                    to={createPageUrl(link.page) + (link.param || '')}
                    onClick={() => setMobileMenu(false)}
                    className="block py-2.5 px-3 rounded-xl text-sm font-medium text-gray-700 hover:bg-green-50 hover:text-green-700 transition"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Cart notification toast */}
        <AnimatePresence>
          {showCartNotification && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-16 right-4 bg-green-600 text-white text-sm font-medium px-4 py-2 rounded-xl shadow-lg z-50"
            >
              ✓ Ajouté au panier !
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main */}
      <main className="flex-1">{children}</main>

      {/* Cart Drawer */}
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />

      {/* Mobile sticky cart button */}
      {cartCount > 0 && currentPageName !== 'Checkout' && (
        <div className="md:hidden fixed bottom-4 left-4 right-4 z-40">
          <button
            onClick={() => setCartOpen(true)}
            className="w-full bg-green-700 text-white rounded-2xl py-3.5 px-5 flex items-center justify-between shadow-xl shadow-green-900/20"
          >
            <div className="flex items-center gap-2">
              <ShoppingCart className="w-5 h-5" />
              <span className="font-semibold">Voir le Panier</span>
            </div>
            <span className="bg-white/20 rounded-full px-3 py-0.5 text-sm font-bold">{cartCount}</span>
          </button>
        </div>
      )}
    </div>
  );
}

export default function Layout({ children, currentPageName }) {
  return (
    <CartProvider>
      <NavContent currentPageName={currentPageName}>{children}</NavContent>
    </CartProvider>
  );
}