import React, { useState } from 'react';
import { ArrowRight, Mail, Phone, MapPin } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const LOGO_URL = "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_68e52c504919a51dfeff8fe5/4aab19968_IMG-20241213-WA0006-removebg-preview.png";

export default function FooterSection() {
  const [email, setEmail] = useState('');

  return (
    <footer style={{ background: '#14532d' }}>
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={LOGO_URL} alt="Logo" className="w-12 h-12 object-contain brightness-0 invert" />
              <div>
                <h3 className="font-bold text-lg text-white">Fruits Frais</h3>
                <p className="text-green-100 text-xs uppercase tracking-widest">D'ANTSIRABE · SPÉCIALISTE EN FRUITS</p>
              </div>
            </div>
            <p className="text-green-100 text-sm leading-relaxed max-w-xs">
              Des fruits tropicaux de qualité premium, transformés avec soin et passion à Antsirabe, Madagascar.
            </p>
            {/* Social icons */}
            <div className="flex gap-3 mt-5">
              {[
                { label: 'Facebook', icon: 'f', href: '#' },
                { label: 'Instagram', icon: '▷', href: '#' },
                { label: 'WhatsApp', icon: '✆', href: 'https://wa.me/261349172434' },
              ].map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/20 hover:bg-white/40 rounded-full flex items-center justify-center text-white font-bold transition-all duration-300 hover:scale-110 text-sm">
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-5 text-sm uppercase tracking-wider text-white">Contact</h4>
            <div className="space-y-4">
              <a href="tel:+261349172434" className="flex items-center gap-3 text-green-100 hover:text-white transition text-sm font-medium">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <Phone className="w-4 h-4" />
                </div>
                +261 34 91 724 34
              </a>
              <a href="mailto:contact@fruitsfrais.mg" className="flex items-center gap-3 text-green-100 hover:text-white transition text-sm font-medium">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <Mail className="w-4 h-4" />
                </div>
                fruitfrais.dantsirabe@gmail.com
              </a>
              <div className="flex items-start gap-3 text-green-100 text-sm font-medium">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <span>Ampihavina, en face de la station Galana<br />Antsirabe, Madagascar</span>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold mb-2 text-sm uppercase tracking-wider text-white">Restez Connecté</h4>
            <p className="text-green-100 text-sm mb-4">Recevez nos dernières offres et nouveautés.</p>
            <div className="flex gap-2">
              <Input
                placeholder="Votre email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-white/20 border-white/30 text-white placeholder:text-green-200 rounded-xl h-11"
              />
              <Button className="bg-white hover:bg-green-50 text-green-800 rounded-xl h-11 px-4 shrink-0 font-bold">
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-12 pt-8 text-center">
          <p className="text-green-100 text-sm font-medium">
            © 2026 Fruits Frais d'Antsirabe. Tous droits réservés. 🍊🌿
          </p>
        </div>
      </div>
    </footer>
  );
}