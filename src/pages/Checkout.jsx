import React, { useState } from 'react';
import { useCart } from '../components/shop/CartContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { base44 } from '@/api/base44Client';
import { ShoppingBag, Check, ArrowLeft, CreditCard, Smartphone, Package } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { motion } from 'framer-motion';

const PAYMENT_METHODS = [
  { id: 'card', label: 'Pay by Card', icon: CreditCard, color: 'border-blue-400 bg-blue-50' },
  { id: 'mobile_money', label: 'Mobile Money', icon: Smartphone, color: 'border-green-400 bg-green-50' },
  { id: 'on_delivery', label: 'Pay on Delivery', icon: Package, color: 'border-orange-400 bg-orange-50' },
];

export default function Checkout() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const [form, setForm] = useState({ full_name: '', phone: '', shipping_address: '' });
  const [paymentMethod, setPaymentMethod] = useState('');
  const [cardForm, setCardForm] = useState({ holder: '', number: '', expiry: '', cvv: '' });
  const [mobileConfirmed, setMobileConfirmed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const buildWhatsAppMessage = () => {
    const items = cartItems.map(i => `  • ${i.product_name} x${i.quantity} = ${(i.product_price * i.quantity).toLocaleString()} Ar`).join('\n');
    const paymentLabels = { card: 'Carte bancaire', mobile_money: 'Mobile Money', on_delivery: 'Paiement à la livraison' };
    return encodeURIComponent(
`🛒 *NOUVELLE COMMANDE - Fruits Frais d'Antsirabe*

👤 *Client:* ${form.full_name}
📞 *Téléphone:* ${form.phone}
📍 *Adresse:* ${form.shipping_address}

📦 *Produits commandés:*
${items}

💰 *Total:* ${cartTotal.toLocaleString()} Ar
💳 *Paiement:* ${paymentLabels[paymentMethod] || paymentMethod}

Merci pour votre commande ! 🍊🌿`
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!paymentMethod) { alert('Veuillez choisir un mode de paiement.'); return; }
    if (paymentMethod === 'mobile_money' && !mobileConfirmed) {
      alert('Veuillez confirmer que vous avez effectué le paiement Mobile Money.');
      return;
    }
    setSubmitting(true);

    await base44.entities.Order.create({
      items: cartItems.map(i => ({
        product_id: i.product_id,
        product_name: i.product_name,
        quantity: i.quantity,
        price: i.product_price
      })),
      total: cartTotal,
      full_name: form.full_name,
      phone: form.phone,
      shipping_address: form.shipping_address,
      status: 'pending'
    });

    // Send WhatsApp
    const msg = buildWhatsAppMessage();
    window.open(`https://wa.me/261349172434?text=${msg}`, '_blank');

    clearCart();
    setSuccess(true);
    setSubmitting(false);
  };

  if (success) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center max-w-md">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-3">Order Confirmed!</h1>
          <p className="text-gray-500 mb-8">Thank you! Your order has been sent via WhatsApp. We'll contact you shortly.</p>
          <Link to={createPageUrl('Shop')}>
            <Button className="bg-green-700 hover:bg-green-800 rounded-xl h-12 px-8">Continue Shopping</Button>
          </Link>
        </motion.div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="text-center">
          <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">Your cart is empty</h2>
          <Link to={createPageUrl('Shop')}><Button className="bg-green-700 hover:bg-green-800 rounded-xl mt-4">Visit Shop</Button></Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Link to={createPageUrl('Shop')} className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 mb-8">
        <ArrowLeft className="w-4 h-4" /> Back to Shop
      </Link>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

      <div className="grid md:grid-cols-5 gap-8">
        <form onSubmit={handleSubmit} className="md:col-span-3 space-y-6">
          {/* Contact info */}
          <div className="space-y-4">
            <h2 className="font-semibold text-lg text-gray-800">Delivery Information</h2>
            <div>
              <Label>Full Name *</Label>
              <Input required value={form.full_name} onChange={e => setForm({...form, full_name: e.target.value})} className="mt-1.5 rounded-xl h-11" placeholder="Your full name" />
            </div>
            <div>
              <Label>Phone *</Label>
              <Input required value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className="mt-1.5 rounded-xl h-11" placeholder="+261 34 00 000 00" />
            </div>
            <div>
              <Label>Delivery Address *</Label>
              <Textarea required value={form.shipping_address} onChange={e => setForm({...form, shipping_address: e.target.value})} className="mt-1.5 rounded-xl" placeholder="Your full address" rows={3} />
            </div>
          </div>

          {/* Payment method */}
          <div className="space-y-3">
            <h2 className="font-semibold text-lg text-gray-800">Payment Method</h2>
            <div className="grid grid-cols-1 gap-3">
              {PAYMENT_METHODS.map(m => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setPaymentMethod(m.id)}
                  className={`flex items-center gap-4 p-4 rounded-xl border-2 transition-all duration-300 text-left ${paymentMethod === m.id ? m.color + ' border-current scale-[1.01] shadow-md' : 'border-gray-200 bg-white hover:border-gray-300'}`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${paymentMethod === m.id ? 'bg-white' : 'bg-gray-100'}`}>
                    <m.icon className="w-5 h-5" />
                  </div>
                  <span className="font-semibold">{m.label}</span>
                  {paymentMethod === m.id && <Check className="w-4 h-4 ml-auto text-green-600" />}
                </button>
              ))}
            </div>

            {/* Card form */}
            {paymentMethod === 'card' && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="bg-blue-50 border border-blue-200 rounded-2xl p-4 space-y-3">
                <h3 className="font-semibold text-blue-800">Card Details</h3>
                <Input required placeholder="Card holder name" value={cardForm.holder} onChange={e => setCardForm({...cardForm, holder: e.target.value})} className="rounded-xl h-10 bg-white" />
                <Input required placeholder="Card number (1234 5678 9012 3456)" value={cardForm.number} onChange={e => setCardForm({...cardForm, number: e.target.value})} className="rounded-xl h-10 bg-white" />
                <div className="grid grid-cols-2 gap-3">
                  <Input required placeholder="MM/YY" value={cardForm.expiry} onChange={e => setCardForm({...cardForm, expiry: e.target.value})} className="rounded-xl h-10 bg-white" />
                  <Input required placeholder="CVV" value={cardForm.cvv} onChange={e => setCardForm({...cardForm, cvv: e.target.value})} className="rounded-xl h-10 bg-white" />
                </div>
              </motion.div>
            )}

            {/* Mobile money */}
            {paymentMethod === 'mobile_money' && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="bg-green-50 border border-green-200 rounded-2xl p-4 space-y-3">
                <h3 className="font-semibold text-green-800">Mobile Money Payment</h3>
                <div className="bg-white rounded-xl p-3 text-sm">
                  <p className="text-gray-500 mb-1">Send payment to:</p>
                  <p className="font-bold text-green-800 text-lg">034 91 724 34</p>
                  <p className="text-gray-600 font-medium">RANDRIANTSEHENO Jessiah</p>
                </div>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" checked={mobileConfirmed} onChange={e => setMobileConfirmed(e.target.checked)} className="mt-1 w-4 h-4 accent-green-600" />
                  <span className="text-sm text-gray-700">I confirm I have completed the Mobile Money payment</span>
                </label>
              </motion.div>
            )}

            {paymentMethod === 'on_delivery' && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="bg-orange-50 border border-orange-200 rounded-2xl p-4">
                <p className="text-orange-800 text-sm font-medium">💰 You will pay when your order is delivered. Our team will contact you to confirm delivery details.</p>
              </motion.div>
            )}
          </div>

          <Button type="submit" disabled={submitting} className="w-full h-14 rounded-2xl bg-green-700 hover:bg-green-800 font-semibold text-base">
            {submitting ? 'Processing...' : `Confirm Order — ${cartTotal.toLocaleString()} Ar`}
          </Button>
          <p className="text-xs text-center text-gray-400">Your order will be sent via WhatsApp for confirmation</p>
        </form>

        {/* Summary */}
        <div className="md:col-span-2">
          <div className="bg-gray-50 rounded-2xl p-5 sticky top-24">
            <h3 className="font-semibold text-gray-900 mb-4">Order Summary</h3>
            <div className="space-y-3">
              {cartItems.map(item => (
                <div key={item.product_id} className="flex gap-3">
                  <img src={item.product_image} alt="" className="w-14 h-14 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 line-clamp-1">{item.product_name}</p>
                    <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                  </div>
                  <span className="text-sm font-semibold text-gray-900 shrink-0">{(item.product_price * item.quantity).toLocaleString()} Ar</span>
                </div>
              ))}
            </div>
            <div className="border-t mt-4 pt-4 flex justify-between items-center">
              <span className="font-semibold text-gray-900">Total</span>
              <span className="text-xl font-bold text-green-700">{cartTotal.toLocaleString()} Ar</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}