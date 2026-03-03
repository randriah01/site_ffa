import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { supabase } from '@/api/base44Client';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ShieldAlert, Plus, Trash2, Package, Check, Upload, Pencil, X, ShoppingBag, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CATEGORIES = [
  { key: 'fruits_seches', label: 'Fruits Séchés' },
  { key: 'fruits_confits', label: 'Fruits Confits' },
  { key: 'jus_frais', label: 'Jus Frais' },
  { key: 'huiles_essentielles', label: 'Huiles Essentielles' },
  { key: 'huiles_vegetales', label: 'Huiles Végétales' },
  { key: 'poudres_naturelles', label: 'Poudres Naturelles' },
  { key: 'epices', label: 'Épices' },
  { key: 'confitures', label: 'Confitures' },
  { key: 'miel', label: 'Miel' },
  { key: 'autres', label: 'Autres' },
];

const STATUS_LABELS = {
  pending: { label: 'En attente', color: 'bg-amber-50 text-amber-700 border-amber-200' },
  confirmed: { label: 'Confirmée', color: 'bg-blue-50 text-blue-700 border-blue-200' },
  shipped: { label: 'Expédiée', color: 'bg-purple-50 text-purple-700 border-purple-200' },
  delivered: { label: 'Livrée', color: 'bg-green-50 text-green-700 border-green-200' },
};

const EMPTY_FORM = {
  name: '', category: '', description: '', price: '',
  stock_quantity: 50, weight: '', image_url: '',
  in_stock: true, is_bestseller: false, is_new: false,
};

export default function Admin() {
  const [user, setUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [activeTab, setActiveTab] = useState('products');

  // Products state
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [uploadingImage, setUploadingImage] = useState(false);

  // Orders state
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState(null);

  useEffect(() => {
    base44.auth.me().then(u => { setUser(u); setAuthChecked(true); }).catch(() => setAuthChecked(true));
  }, []);

  useEffect(() => {
    if (!user || user.role !== 'admin') return;

    // Load products
    base44.entities.Product.list('-created_date', 200).then(data => {
      setProducts(data);
      setLoadingProducts(false);
    });
    const unsubProducts = base44.entities.Product.subscribe((event) => {
      if (event.type === 'create') setProducts(prev => [event.data, ...prev]);
      else if (event.type === 'update') setProducts(prev => prev.map(p => p.id === event.id ? event.data : p));
      else if (event.type === 'delete') setProducts(prev => prev.filter(p => p.id !== event.id));
    });

    // Load orders
    base44.entities.Order.list('-created_date', 200).then(data => {
      setOrders(data);
      setLoadingOrders(false);
    });
    const unsubOrders = base44.entities.Order.subscribe((event) => {
      if (event.type === 'create') setOrders(prev => [event.data, ...prev]);
      else if (event.type === 'update') setOrders(prev => prev.map(o => o.id === event.id ? event.data : o));
      else if (event.type === 'delete') setOrders(prev => prev.filter(o => o.id !== event.id));
    });

    return () => { unsubProducts(); unsubOrders(); };
  }, [user]);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadingImage(true);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${fileExt}`;
      
      const { error: uploadError } = await supabase.storage
        .from('product-images')
        .upload(fileName, file);
      
      if (uploadError) throw uploadError;
      
      const { data } = supabase.storage
        .from('product-images')
        .getPublicUrl(fileName);
      
      setForm(prev => ({ ...prev, image_url: data.publicUrl }));
    } catch (err) {
      console.error('Erreur upload image:', err);
      alert('Erreur lors de l\'upload de l\'image');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleEdit = (product) => {
    setForm({
      name: product.name || '', category: product.category || '',
      description: product.description || '', price: product.price || '',
      stock_quantity: product.stock_quantity ?? 50, weight: product.weight || '',
      image_url: product.image_url || '', in_stock: product.in_stock ?? true,
      is_bestseller: product.is_bestseller ?? false, is_new: product.is_new ?? false,
    });
    setEditingId(product.id);
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = { ...form, price: parseFloat(form.price), stock_quantity: parseInt(form.stock_quantity) };
    if (editingId) {
      await base44.entities.Product.update(editingId, payload);
    } else {
      await base44.entities.Product.create(payload);
    }
    setForm(EMPTY_FORM);
    setSaving(false);
    setSaved(true);
    setShowForm(false);
    setEditingId(null);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleDeleteProduct = async (id) => {
    if (!confirm('Supprimer ce produit définitivement ?')) return;
    await base44.entities.Product.delete(id);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const handleOrderStatus = async (orderId, newStatus) => {
    await base44.entities.Order.update(orderId, { status: newStatus });
  };

  const handleDeleteOrder = async (id) => {
    if (!confirm('Supprimer cette commande ?')) return;
    await base44.entities.Order.delete(id);
  };

  if (!authChecked) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-8 h-8 border-4 border-green-600 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (!user || user.role !== 'admin') return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
      <ShieldAlert className="w-16 h-16 text-red-400 mb-4" />
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Accès Refusé</h2>
      <p className="text-gray-500">Cette page est réservée aux administrateurs uniquement.</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-10">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Tableau de Bord</h1>
          <p className="text-gray-500 text-sm mt-1">Gestion des produits et commandes</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Produits', value: products.length, color: 'text-green-700' },
            { label: 'Commandes', value: orders.length, color: 'text-blue-700' },
            { label: 'En attente', value: orders.filter(o => o.status === 'pending').length, color: 'text-amber-700' },
            { label: 'Livrées', value: orders.filter(o => o.status === 'delivered').length, color: 'text-gray-700' },
          ].map(s => (
            <div key={s.label} className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
              <p className="text-xs text-gray-500 uppercase tracking-wide">{s.label}</p>
              <p className={`text-3xl font-bold mt-1 ${s.color}`}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-gray-100 p-1 rounded-xl mb-6 w-fit">
          <button
            onClick={() => setActiveTab('products')}
            className={`flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'products' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
          >
            <Package className="w-4 h-4" /> Produits
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'orders' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
          >
            <ShoppingBag className="w-4 h-4" /> Commandes
            {orders.filter(o => o.status === 'pending').length > 0 && (
              <span className="bg-amber-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                {orders.filter(o => o.status === 'pending').length}
              </span>
            )}
          </button>
        </div>

        {/* PRODUCTS TAB */}
        {activeTab === 'products' && (
          <>
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-gray-500">{products.length} produit{products.length !== 1 ? 's' : ''}</p>
              <div className="flex items-center gap-3">
                <AnimatePresence>
                  {saved && (
                    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                      className="flex items-center gap-2 bg-green-50 text-green-700 border border-green-200 px-4 py-2 rounded-xl text-sm font-medium">
                      <Check className="w-4 h-4" /> Enregistré
                    </motion.div>
                  )}
                </AnimatePresence>
                <Button onClick={() => { setShowForm(!showForm); setEditingId(null); setForm(EMPTY_FORM); }}
                  className="bg-green-700 hover:bg-green-800 rounded-xl gap-2 shadow-sm">
                  <Plus className="w-4 h-4" /> Nouveau Produit
                </Button>
              </div>
            </div>

            <AnimatePresence>
              {showForm && (
                <motion.form onSubmit={handleSubmit} initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}
                  className="bg-white border border-gray-200 rounded-2xl p-6 mb-6 shadow-sm">
                  <div className="flex items-center justify-between mb-5">
                    <h2 className="font-semibold text-gray-900">{editingId ? 'Modifier le Produit' : 'Nouveau Produit'}</h2>
                    <button type="button" onClick={handleCancel} className="p-1.5 hover:bg-gray-100 rounded-lg transition">
                      <X className="w-4 h-4 text-gray-500" />
                    </button>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-xs font-medium text-gray-600">Nom du produit *</Label>
                      <Input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="mt-1.5 rounded-xl h-10" placeholder="Ex: Mangue séchée" />
                    </div>
                    <div>
                      <Label className="text-xs font-medium text-gray-600">Catégorie *</Label>
                      <Select required value={form.category} onValueChange={v => setForm({...form, category: v})}>
                        <SelectTrigger className="mt-1.5 rounded-xl h-10"><SelectValue placeholder="Sélectionner" /></SelectTrigger>
                        <SelectContent>{CATEGORIES.map(c => <SelectItem key={c.key} value={c.key}>{c.label}</SelectItem>)}</SelectContent>
                      </Select>
                    </div>
                    <div className="md:col-span-2">
                      <Label className="text-xs font-medium text-gray-600">Description</Label>
                      <Textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} className="mt-1.5 rounded-xl" rows={2} placeholder="Description du produit..." />
                    </div>
                    <div>
                      <Label className="text-xs font-medium text-gray-600">Prix (Ariary) *</Label>
                      <Input required type="number" value={form.price} onChange={e => setForm({...form, price: e.target.value})} className="mt-1.5 rounded-xl h-10" placeholder="Ex: 5000" />
                    </div>
                    <div>
                      <Label className="text-xs font-medium text-gray-600">Quantité en stock</Label>
                      <Input type="number" value={form.stock_quantity} onChange={e => setForm({...form, stock_quantity: e.target.value})} className="mt-1.5 rounded-xl h-10" />
                    </div>
                    <div>
                      <Label className="text-xs font-medium text-gray-600">Poids / Volume</Label>
                      <Input value={form.weight} onChange={e => setForm({...form, weight: e.target.value})} className="mt-1.5 rounded-xl h-10" placeholder="Ex: 250g" />
                    </div>
                    <div>
                      <Label className="text-xs font-medium text-gray-600">Image</Label>
                      <label className="mt-1.5 flex items-center gap-3 cursor-pointer border-2 border-dashed border-gray-200 rounded-xl h-10 px-4 hover:border-green-400 transition">
                        <Upload className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-500">{uploadingImage ? 'Chargement...' : form.image_url ? 'Image chargée' : 'Choisir une image'}</span>
                        <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                      </label>
                    </div>
                    <div className="flex items-center gap-6 md:col-span-2">
                      {[{ key: 'is_bestseller', label: 'Best-seller' }, { key: 'is_new', label: 'Nouveau' }, { key: 'in_stock', label: 'En stock' }].map(opt => (
                        <label key={opt.key} className="flex items-center gap-2 cursor-pointer text-sm text-gray-700">
                          <input type="checkbox" checked={form[opt.key]} onChange={e => setForm({...form, [opt.key]: e.target.checked})} className="w-4 h-4 accent-green-600 rounded" />
                          {opt.label}
                        </label>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-3 mt-5 pt-4 border-t border-gray-100">
                    <Button type="submit" disabled={saving} className="bg-green-700 hover:bg-green-800 rounded-xl h-10 px-6 text-sm">
                      {saving ? 'Enregistrement...' : editingId ? 'Mettre à jour' : 'Enregistrer'}
                    </Button>
                    <Button type="button" variant="outline" onClick={handleCancel} className="rounded-xl h-10 text-sm">Annuler</Button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>

            <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
              <div className="grid grid-cols-12 gap-4 px-5 py-3 bg-gray-50 border-b border-gray-100 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                <div className="col-span-1"></div>
                <div className="col-span-4">Produit</div>
                <div className="col-span-2">Catégorie</div>
                <div className="col-span-2">Prix</div>
                <div className="col-span-1">Stock</div>
                <div className="col-span-2 text-right">Actions</div>
              </div>
              {loadingProducts ? (
                <div className="divide-y divide-gray-50">
                  {[1,2,3].map(i => <div key={i} className="h-16 animate-pulse bg-gray-50 mx-4 my-2 rounded-xl" />)}
                </div>
              ) : products.length === 0 ? (
                <div className="text-center py-20 text-gray-400">
                  <Package className="w-12 h-12 mx-auto mb-3 opacity-40" />
                  <p className="text-sm">Aucun produit. Cliquez sur "Nouveau Produit" pour commencer.</p>
                </div>
              ) : (
                <div className="divide-y divide-gray-50">
                  {products.map((p, i) => (
                    <motion.div key={p.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}
                      className="grid grid-cols-12 gap-4 px-5 py-4 items-center hover:bg-gray-50/60 transition-colors">
                      <div className="col-span-1">
                        {p.image_url ? <img src={p.image_url} alt={p.name} className="w-10 h-10 rounded-lg object-cover" />
                          : <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center"><Package className="w-4 h-4 text-gray-400" /></div>}
                      </div>
                      <div className="col-span-4">
                        <p className="font-medium text-gray-900 text-sm">{p.name}</p>
                        <div className="flex gap-1.5 mt-1 flex-wrap">
                          {p.is_bestseller && <span className="bg-amber-50 text-amber-700 text-[10px] px-2 py-0.5 rounded-full border border-amber-200 font-medium">Best-seller</span>}
                          {p.is_new && <span className="bg-green-50 text-green-700 text-[10px] px-2 py-0.5 rounded-full border border-green-200 font-medium">Nouveau</span>}
                          {!p.in_stock && <span className="bg-red-50 text-red-600 text-[10px] px-2 py-0.5 rounded-full border border-red-200 font-medium">Rupture</span>}
                        </div>
                      </div>
                      <div className="col-span-2"><span className="text-xs text-gray-500">{CATEGORIES.find(c => c.key === p.category)?.label || '—'}</span></div>
                      <div className="col-span-2"><span className="text-sm font-semibold text-green-700">{p.price?.toLocaleString()} Ar</span></div>
                      <div className="col-span-1"><span className={`text-sm font-medium ${p.stock_quantity < 10 ? 'text-red-600' : 'text-gray-700'}`}>{p.stock_quantity ?? '—'}</span></div>
                      <div className="col-span-2 flex items-center justify-end gap-1">
                        <button onClick={() => handleEdit(p)} className="p-2 hover:bg-blue-50 rounded-lg transition text-blue-500 hover:text-blue-700"><Pencil className="w-4 h-4" /></button>
                        <button onClick={() => handleDeleteProduct(p.id)} className="p-2 hover:bg-red-50 rounded-lg transition text-red-400 hover:text-red-700"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        {/* ORDERS TAB */}
        {activeTab === 'orders' && (
          <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
            <div className="grid grid-cols-12 gap-3 px-5 py-3 bg-gray-50 border-b border-gray-100 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              <div className="col-span-3">Client</div>
              <div className="col-span-2">Téléphone</div>
              <div className="col-span-2">Total</div>
              <div className="col-span-2">Date</div>
              <div className="col-span-2">Statut</div>
              <div className="col-span-1 text-right">Actions</div>
            </div>

            {loadingOrders ? (
              <div className="p-4 space-y-3">
                {[1,2,3].map(i => <div key={i} className="h-14 bg-gray-50 rounded-xl animate-pulse" />)}
              </div>
            ) : orders.length === 0 ? (
              <div className="text-center py-20 text-gray-400">
                <ShoppingBag className="w-12 h-12 mx-auto mb-3 opacity-40" />
                <p className="text-sm">Aucune commande reçue pour le moment.</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-50">
                {orders.map((order, i) => (
                  <div key={order.id}>
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}
                      className="grid grid-cols-12 gap-3 px-5 py-4 items-center hover:bg-gray-50/60 transition-colors">
                      <div className="col-span-3">
                        <p className="font-medium text-gray-900 text-sm">{order.full_name || '—'}</p>
                        <p className="text-xs text-gray-400 truncate">{order.user_email || ''}</p>
                      </div>
                      <div className="col-span-2">
                        <span className="text-sm text-gray-600">{order.phone || '—'}</span>
                      </div>
                      <div className="col-span-2">
                        <span className="text-sm font-semibold text-green-700">{order.total?.toLocaleString()} Ar</span>
                      </div>
                      <div className="col-span-2">
                        <span className="text-xs text-gray-500">{order.created_date ? new Date(order.created_date).toLocaleDateString('fr-FR') : '—'}</span>
                      </div>
                      <div className="col-span-2">
                        <Select value={order.status} onValueChange={v => handleOrderStatus(order.id, v)}>
                          <SelectTrigger className={`h-7 text-xs rounded-full border px-3 ${STATUS_LABELS[order.status]?.color || ''}`}>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {Object.entries(STATUS_LABELS).map(([key, val]) => (
                              <SelectItem key={key} value={key} className="text-xs">{val.label}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="col-span-1 flex items-center justify-end gap-1">
                        <button onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
                          className="p-1.5 hover:bg-gray-100 rounded-lg transition text-gray-400 hover:text-gray-700">
                          {expandedOrder === order.id ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </button>
                        <button onClick={() => handleDeleteOrder(order.id)} className="p-1.5 hover:bg-red-50 rounded-lg transition text-red-400 hover:text-red-600">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>

                    {/* Expanded order detail */}
                    <AnimatePresence>
                      {expandedOrder === order.id && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden bg-gray-50 border-t border-gray-100 px-5 py-4">
                          <div className="grid md:grid-cols-2 gap-4">
                            <div>
                              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Articles commandés</p>
                              <div className="space-y-2">
                                {(order.items || []).map((item, idx) => (
                                  <div key={idx} className="flex justify-between items-center text-sm">
                                    <span className="text-gray-700">{item.product_name} <span className="text-gray-400">x{item.quantity}</span></span>
                                    <span className="font-medium text-gray-900">{(item.price * item.quantity)?.toLocaleString()} Ar</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                            <div>
                              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Adresse de livraison</p>
                              <p className="text-sm text-gray-700">{order.shipping_address || '—'}</p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}