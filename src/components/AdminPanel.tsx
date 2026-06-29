import React, { useState, useMemo } from 'react';
import {
  X,
  ShieldAlert,
  Lock,
  Trash2,
  Edit2,
  Plus,
  CheckCircle,
  AlertTriangle,
  Search,
  Tag,
  Image as ImageIcon,
  Check,
  Eye,
  EyeOff,
  Package,
  Layers,
  Sparkles,
  DollarSign
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product } from '../types';
import { formatPrice } from './Products';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onAddProduct: (product: Omit<Product, 'id'>) => void;
  onEditProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
}

export default function AdminPanel({
  isOpen,
  onClose,
  products,
  onAddProduct,
  onEditProduct,
  onDeleteProduct
}: AdminPanelProps) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('ayb_admin_auth') === 'true';
    } catch {
      return false;
    }
  });
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  // Search and filter inside products dashboard
  const [dashboardSearch, setDashboardSearch] = useState('');
  const [dashboardCategory, setDashboardCategory] = useState<'all' | 'laptops' | 'accessories' | 'housewares'>('all');

  // Form State for Create / Edit Product
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form input fields
  const [formName, setFormName] = useState('');
  const [formCategory, setFormCategory] = useState<'laptops' | 'accessories' | 'housewares'>('laptops');
  const [formPrice, setFormPrice] = useState('');
  const [formOriginalPrice, setFormOriginalPrice] = useState('');
  const [formImage, setFormImage] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formSpecs, setFormSpecs] = useState<string[]>(['']);
  const [formInStock, setFormInStock] = useState(true);
  const [formIsFeatured, setFormIsFeatured] = useState(false);
  const [formTag, setFormTag] = useState('');

  // Delete Confirmation State
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin123') {
      setIsAuthenticated(true);
      setLoginError(null);
      setPassword('');
      try {
        sessionStorage.setItem('ayb_admin_auth', 'true');
      } catch (err) {
        console.error(err);
      }
    } else {
      setLoginError('Invalid Administrator PIN. Access Denied.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    try {
      sessionStorage.removeItem('ayb_admin_auth');
    } catch (err) {
      console.error(err);
    }
  };

  // Open Form for Adding
  const openAddForm = () => {
    setEditingProduct(null);
    setFormName('');
    setFormCategory('laptops');
    setFormPrice('');
    setFormOriginalPrice('');
    setFormImage('');
    setFormDescription('');
    setFormSpecs(['']);
    setFormInStock(true);
    setFormIsFeatured(false);
    setFormTag('');
    setIsFormOpen(true);
  };

  // Open Form for Editing
  const openEditForm = (product: Product) => {
    setEditingProduct(product);
    setFormName(product.name);
    setFormCategory(product.category);
    setFormPrice(product.price.toString());
    setFormOriginalPrice(product.originalPrice ? product.originalPrice.toString() : '');
    setFormImage(product.image);
    setFormDescription(product.description);
    setFormSpecs(product.specs.length > 0 ? [...product.specs] : ['']);
    setFormInStock(product.inStock);
    setFormIsFeatured(!!product.isFeatured);
    setFormTag(product.tag || '');
    setIsFormOpen(true);
  };

  // Spec list helpers
  const handleSpecChange = (index: number, value: string) => {
    const updated = [...formSpecs];
    updated[index] = value;
    setFormSpecs(updated);
  };

  const addSpecField = () => {
    setFormSpecs([...formSpecs, '']);
  };

  const removeSpecField = (index: number) => {
    if (formSpecs.length === 1) return;
    setFormSpecs(formSpecs.filter((_, i) => i !== index));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formName.trim() || !formPrice.trim() || !formDescription.trim()) {
      alert('Please fill out all required fields.');
      return;
    }

    const priceNum = parseFloat(formPrice);
    const origPriceNum = formOriginalPrice.trim() ? parseFloat(formOriginalPrice) : undefined;

    if (isNaN(priceNum) || priceNum <= 0) {
      alert('Please enter a valid price.');
      return;
    }

    // Default placeholder image based on category if empty
    let imgUrl = formImage.trim();
    if (!imgUrl) {
      if (formCategory === 'laptops') {
        imgUrl = 'https://images.unsplash.com/photo-1496181130207-d33279644ba4?auto=format&fit=crop&q=80&w=800';
      } else if (formCategory === 'accessories') {
        imgUrl = 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&q=80&w=800';
      } else {
        imgUrl = 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&q=80&w=800';
      }
    }

    // Filter out empty specs
    const cleanedSpecs = formSpecs.map(s => s.trim()).filter(s => s !== '');

    const productPayload = {
      name: formName.trim(),
      category: formCategory,
      price: priceNum,
      originalPrice: origPriceNum,
      image: imgUrl,
      description: formDescription.trim(),
      specs: cleanedSpecs.length > 0 ? cleanedSpecs : ['Premium standard selection'],
      inStock: formInStock,
      isFeatured: formIsFeatured,
      tag: formTag.trim() || undefined,
      rating: editingProduct ? editingProduct.rating : 5.0, // Default for new products
      reviewsCount: editingProduct ? editingProduct.reviewsCount : 0 // Default for new products
    };

    if (editingProduct) {
      onEditProduct({
        ...productPayload,
        id: editingProduct.id
      });
    } else {
      onAddProduct(productPayload);
    }

    setIsFormOpen(false);
  };

  // Filter products list
  const filteredList = useMemo(() => {
    return products.filter(p => {
      const matchSearch = p.name.toLowerCase().includes(dashboardSearch.toLowerCase()) || 
                          p.description.toLowerCase().includes(dashboardSearch.toLowerCase());
      const matchCat = dashboardCategory === 'all' || p.category === dashboardCategory;
      return matchSearch && matchCat;
    });
  }, [products, dashboardSearch, dashboardCategory]);

  // Statistics calculation
  const stats = useMemo(() => {
    const total = products.length;
    const outOfStock = products.filter(p => !p.inStock).length;
    const avgPrice = total > 0 ? products.reduce((sum, p) => sum + p.price, 0) / total : 0;
    const categoriesCount = new Set(products.map(p => p.category)).size;

    return { total, outOfStock, avgPrice, categoriesCount };
  }, [products]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          {/* Backdrop overlay */}
          <motion.div
            id="admin-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal Card */}
          <motion.div
            id="admin-modal-card"
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', damping: 25, stiffness: 280 }}
            className="bg-[#0a1226] border border-white/10 w-full max-w-5xl shadow-2xl relative p-6 sm:p-8 z-10 overflow-hidden min-h-[500px]"
          >
            {/* Header Lock Icon / Decors */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-brand-gold via-amber-400 to-brand-gold" />

            <button
              id="admin-modal-close"
              onClick={onClose}
              className="absolute top-4 right-4 text-white/40 hover:text-brand-gold p-2 hover:bg-white/5 rounded-sm cursor-pointer transition-all border border-white/5"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Non-Authenticated: PIN Screen */}
            {!isAuthenticated ? (
              <div className="max-w-md mx-auto py-12 px-2 flex flex-col items-center text-center space-y-6">
                <div className="bg-brand-gold/10 p-4 rounded-full border border-brand-gold/20 text-brand-gold animate-pulse">
                  <Lock className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-serif text-white italic">Administrator Console</h3>
                  <p className="text-xs text-white/50 mt-1.5 leading-relaxed">
                    AYB Essentials Restricted Portal. Enter your secure authorization PIN to manage catalog inventory.
                  </p>
                </div>

                <form onSubmit={handleLogin} className="w-full space-y-4">
                  <div className="relative">
                    <input
                      id="admin-pin-input"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter Password (admin123)"
                      required
                      className="w-full bg-[#050b18] border border-white/10 text-white rounded-none py-3 px-4 text-sm font-sans tracking-widest text-center focus:outline-none focus:border-brand-gold transition-colors"
                    />
                    <button
                      type="button"
                      id="toggle-pin-visibility"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>

                  {loginError && (
                    <motion.p
                      id="pin-error-msg"
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-xs text-rose-400 font-bold flex items-center justify-center gap-1.5"
                    >
                      <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0" />
                      <span>{loginError}</span>
                    </motion.p>
                  )}

                  <button
                    type="submit"
                    id="submit-pin-btn"
                    className="w-full bg-brand-gold hover:bg-brand-gold-dark text-brand-blue-dark font-bold py-3 px-4 text-xs uppercase tracking-widest cursor-pointer transition-colors"
                  >
                    Authorize Session
                  </button>
                </form>
              </div>
            ) : (
              /* Authenticated Dashboard Panel */
              <div className="space-y-6">
                {/* Dashboard Title Bar */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/5">
                  <div>
                    <div className="flex items-center space-x-2 text-[10px] text-brand-gold font-bold uppercase tracking-widest font-serif">
                      <Check className="w-3.5 h-3.5" />
                      <span>Authorized Administrator Portal</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-serif italic text-white leading-tight">
                      Inventory Catalog Management
                    </h3>
                  </div>

                  <div className="flex items-center space-x-3">
                    <button
                      id="admin-add-product-btn"
                      onClick={openAddForm}
                      className="bg-brand-gold hover:bg-brand-gold-dark text-brand-blue-dark font-bold py-2.5 px-4 text-xs uppercase tracking-wider cursor-pointer transition-colors inline-flex items-center space-x-1.5"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add Product</span>
                    </button>
                    <button
                      id="admin-logout-btn"
                      onClick={handleLogout}
                      className="border border-white/10 hover:border-rose-400 hover:text-rose-400 text-white/60 font-semibold py-2 px-3 text-xs uppercase tracking-wider rounded-none cursor-pointer transition-colors"
                    >
                      Lock Portal
                    </button>
                  </div>
                </div>

                {/* Dashboard Metrics Strip */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-[#050b18] border border-white/5 p-4 relative overflow-hidden flex flex-col justify-between h-20">
                    <span className="text-[9px] uppercase tracking-wider font-bold text-white/40">Total Catalog</span>
                    <span className="text-2xl font-serif italic text-white">{stats.total} <span className="text-[10px] not-italic font-sans text-brand-gold">items</span></span>
                    <Package className="absolute bottom-2 right-2 text-white/5 w-12 h-12 pointer-events-none" />
                  </div>
                  <div className="bg-[#050b18] border border-white/5 p-4 relative overflow-hidden flex flex-col justify-between h-20">
                    <span className="text-[9px] uppercase tracking-wider font-bold text-white/40">Out of Stock</span>
                    <span className={`text-2xl font-serif italic ${stats.outOfStock > 0 ? 'text-rose-400' : 'text-emerald-400'}`}>
                      {stats.outOfStock} <span className="text-[10px] not-italic font-sans">units</span>
                    </span>
                    <AlertTriangle className="absolute bottom-2 right-2 text-white/5 w-12 h-12 pointer-events-none" />
                  </div>
                  <div className="bg-[#050b18] border border-white/5 p-4 relative overflow-hidden flex flex-col justify-between h-20">
                    <span className="text-[9px] uppercase tracking-wider font-bold text-white/40">Avg Unit Price</span>
                    <span className="text-sm font-serif font-bold text-brand-gold">{formatPrice(stats.avgPrice)}</span>
                    <DollarSign className="absolute bottom-2 right-2 text-white/5 w-12 h-12 pointer-events-none" />
                  </div>
                  <div className="bg-[#050b18] border border-white/5 p-4 relative overflow-hidden flex flex-col justify-between h-20">
                    <span className="text-[9px] uppercase tracking-wider font-bold text-white/40">Categories Active</span>
                    <span className="text-2xl font-serif italic text-white">{stats.categoriesCount} <span className="text-[10px] not-italic font-sans text-white/40">groups</span></span>
                    <Layers className="absolute bottom-2 right-2 text-white/5 w-12 h-12 pointer-events-none" />
                  </div>
                </div>

                {/* Main Product Table Area */}
                <div className="space-y-4">
                  {/* Search, Filter Tools */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 w-4 h-4" />
                      <input
                        id="admin-search-input"
                        type="text"
                        value={dashboardSearch}
                        onChange={(e) => setDashboardSearch(e.target.value)}
                        placeholder="Search products in dashboard..."
                        className="w-full bg-[#050b18] border border-white/10 rounded-none py-2 px-3 pl-9 text-xs text-white placeholder-white/30 focus:outline-none focus:border-brand-gold"
                      />
                    </div>
                    <div className="flex items-center space-x-2">
                      {['all', 'laptops', 'accessories', 'housewares'].map((cat) => (
                        <button
                          key={cat}
                          id={`admin-filter-${cat}`}
                          onClick={() => setDashboardCategory(cat as any)}
                          className={`text-[10px] uppercase font-bold py-2 px-3 transition-all cursor-pointer ${
                            dashboardCategory === cat
                              ? 'bg-brand-gold text-brand-blue-dark'
                              : 'bg-[#050b18] text-white/60 hover:text-white border border-white/5'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* List Table */}
                  <div className="overflow-x-auto border border-white/10 bg-[#050b18]">
                    <table className="w-full text-left border-collapse table-fixed min-w-[700px]">
                      <thead>
                        <tr className="border-b border-white/10 bg-[#0a1226]">
                          <th className="w-[120px] p-3 text-[10px] uppercase tracking-wider font-bold text-white/40">Image</th>
                          <th className="w-[220px] p-3 text-[10px] uppercase tracking-wider font-bold text-white/40">Product Details</th>
                          <th className="w-[120px] p-3 text-[10px] uppercase tracking-wider font-bold text-white/40 text-center">Price (NGN)</th>
                          <th className="w-[100px] p-3 text-[10px] uppercase tracking-wider font-bold text-white/40 text-center">Category</th>
                          <th className="w-[100px] p-3 text-[10px] uppercase tracking-wider font-bold text-white/40 text-center">Status</th>
                          <th className="w-[120px] p-3 text-[10px] uppercase tracking-wider font-bold text-white/40 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5 text-xs text-white/80">
                        {filteredList.length > 0 ? (
                          filteredList.map((product) => (
                            <tr key={product.id} className="hover:bg-[#0a1226]/40 transition-colors">
                              {/* Image Column */}
                              <td className="p-3">
                                <img
                                  src={product.image}
                                  alt={product.name}
                                  className="w-12 h-12 object-cover border border-white/5 rounded-sm"
                                  referrerPolicy="no-referrer"
                                />
                              </td>
                              {/* Details Column */}
                              <td className="p-3">
                                <div className="space-y-0.5">
                                  <p className="font-serif italic font-semibold text-white line-clamp-1">{product.name}</p>
                                  <div className="flex items-center space-x-1.5 text-[9px] text-white/50">
                                    <span>ID: {product.id}</span>
                                    {product.tag && (
                                      <span className="bg-brand-gold/10 text-brand-gold px-1 py-0.2 border border-brand-gold/10">
                                        {product.tag}
                                      </span>
                                    )}
                                    {product.isFeatured && (
                                      <span className="text-amber-400">★ Featured</span>
                                    )}
                                  </div>
                                </div>
                              </td>
                              {/* Price Column */}
                              <td className="p-3 text-center">
                                <span className="font-serif text-brand-gold font-bold">
                                  {formatPrice(product.price)}
                                </span>
                                {product.originalPrice && (
                                  <span className="block text-[10px] text-white/30 line-through">
                                    {formatPrice(product.originalPrice)}
                                  </span>
                                )}
                              </td>
                              {/* Category Column */}
                              <td className="p-3 text-center uppercase tracking-wider text-[9px] font-bold text-white/60">
                                {product.category}
                              </td>
                              {/* Stock status */}
                              <td className="p-3 text-center">
                                <span className={`inline-flex items-center text-[9px] font-bold px-1.5 py-0.5 border ${
                                  product.inStock
                                    ? 'text-emerald-400 bg-emerald-500/5 border-emerald-500/15'
                                    : 'text-rose-400 bg-rose-500/5 border-rose-500/15'
                                }`}>
                                  {product.inStock ? 'IN STOCK' : 'OUT'}
                                </span>
                              </td>
                              {/* Action buttons */}
                              <td className="p-3 text-right">
                                <div className="flex items-center justify-end space-x-1.5">
                                  <button
                                    id={`admin-edit-btn-${product.id}`}
                                    onClick={() => openEditForm(product)}
                                    className="p-1.5 text-white/60 hover:text-brand-gold hover:bg-white/5 border border-white/5 hover:border-brand-gold/20 rounded-sm cursor-pointer transition-all"
                                    title="Edit Product"
                                  >
                                    <Edit2 className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    id={`admin-delete-btn-${product.id}`}
                                    onClick={() => setConfirmDeleteId(product.id)}
                                    className="p-1.5 text-white/60 hover:text-rose-400 hover:bg-white/5 border border-white/5 hover:border-rose-400/20 rounded-sm cursor-pointer transition-all"
                                    title="Delete Product"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan={6} className="p-10 text-center text-white/40">
                              No products found in catalog matching the query.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* Dynamic Product Form Modal (Add / Edit UI Overlay) */}
            <AnimatePresence>
              {isFormOpen && (
                <div className="absolute inset-0 z-30 bg-[#050b18]/95 backdrop-blur-md flex flex-col">
                  {/* Form Header */}
                  <div className="p-6 border-b border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-serif italic text-brand-gold block font-bold uppercase tracking-widest">
                        Catalog Form Configuration
                      </span>
                      <h4 className="text-lg text-white font-serif italic mt-0.5">
                        {editingProduct ? `Edit Model Details: ${editingProduct.name}` : 'Introduce New Collection Item'}
                      </h4>
                    </div>
                    <button
                      id="close-form-btn"
                      onClick={() => setIsFormOpen(false)}
                      className="text-white/40 hover:text-white p-1.5 hover:bg-white/5 border border-white/5 cursor-pointer rounded-sm"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Form fields Container */}
                  <form onSubmit={handleFormSubmit} className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      {/* Name */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-bold tracking-wider text-white/50 block">Product Name *</label>
                        <input
                          id="form-name-input"
                          type="text"
                          value={formName}
                          onChange={(e) => setFormName(e.target.value)}
                          placeholder="e.g. Premium Ultra Gaming Book"
                          required
                          className="w-full bg-[#0a1226] border border-white/10 focus:border-brand-gold text-white text-xs p-3 focus:outline-none"
                        />
                      </div>

                      {/* Category */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-bold tracking-wider text-white/50 block">Product Category *</label>
                        <select
                          id="form-category-select"
                          value={formCategory}
                          onChange={(e) => setFormCategory(e.target.value as any)}
                          className="w-full bg-[#0a1226] border border-white/10 focus:border-brand-gold text-white text-xs p-3 focus:outline-none"
                        >
                          <option value="laptops">Premium Laptops</option>
                          <option value="accessories">Computer Accessories</option>
                          <option value="housewares">Modern Housewares</option>
                        </select>
                      </div>

                      {/* Price */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-bold tracking-wider text-white/50 block">Unit Sale Price (NGN) *</label>
                        <input
                          id="form-price-input"
                          type="number"
                          value={formPrice}
                          onChange={(e) => setFormPrice(e.target.value)}
                          placeholder="e.g. 450000"
                          required
                          min="1"
                          className="w-full bg-[#0a1226] border border-white/10 focus:border-brand-gold text-white text-xs p-3 focus:outline-none font-mono"
                        />
                      </div>

                      {/* Original Price */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-bold tracking-wider text-white/50 block">Original / Compare-at Price (NGN, Optional)</label>
                        <input
                          id="form-original-price-input"
                          type="number"
                          value={formOriginalPrice}
                          onChange={(e) => setFormOriginalPrice(e.target.value)}
                          placeholder="e.g. 480000"
                          min="1"
                          className="w-full bg-[#0a1226] border border-white/10 focus:border-brand-gold text-white text-xs p-3 focus:outline-none font-mono"
                        />
                      </div>

                      {/* Image URL */}
                      <div className="space-y-1.5 md:col-span-2">
                        <label className="text-[10px] uppercase font-bold tracking-wider text-white/50 block flex justify-between">
                          <span>Product Image URL (Optional - leaves defaults if empty)</span>
                          <span className="text-[9px] text-brand-gold uppercase">Unsplash supported</span>
                        </label>
                        <div className="relative">
                          <ImageIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 w-4 h-4" />
                          <input
                            id="form-image-input"
                            type="text"
                            value={formImage}
                            onChange={(e) => setFormImage(e.target.value)}
                            placeholder="e.g. https://images.unsplash.com/photo-..."
                            className="w-full bg-[#0a1226] border border-white/10 focus:border-brand-gold text-white text-xs p-3 pl-10 focus:outline-none"
                          />
                        </div>
                      </div>

                      {/* Description */}
                      <div className="space-y-1.5 md:col-span-2">
                        <label className="text-[10px] uppercase font-bold tracking-wider text-white/50 block">Detailed Specifications & Marketing Description *</label>
                        <textarea
                          id="form-description-input"
                          value={formDescription}
                          onChange={(e) => setFormDescription(e.target.value)}
                          placeholder="Provide a comprehensive marketing copy describing specifications, performance indices, or quality standard checks."
                          rows={4}
                          required
                          className="w-full bg-[#0a1226] border border-white/10 focus:border-brand-gold text-white text-xs p-3 focus:outline-none leading-relaxed"
                        />
                      </div>

                      {/* Tags & Settings Toggle row */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-bold tracking-wider text-white/50 block">Product Status Tag (Optional)</label>
                        <div className="relative">
                          <Tag className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 w-4 h-4" />
                          <input
                            id="form-tag-input"
                            type="text"
                            value={formTag}
                            onChange={(e) => setFormTag(e.target.value)}
                            placeholder="e.g. Best Seller, New, Limited Deal"
                            className="w-full bg-[#0a1226] border border-white/10 focus:border-brand-gold text-white text-xs p-3 pl-10 focus:outline-none"
                          />
                        </div>
                      </div>

                      {/* Stock Checkboxes */}
                      <div className="flex items-center space-x-6 h-full pt-4">
                        <label className="flex items-center space-x-2 cursor-pointer group">
                          <input
                            id="form-instock-checkbox"
                            type="checkbox"
                            checked={formInStock}
                            onChange={(e) => setFormInStock(e.target.checked)}
                            className="w-4 h-4 rounded-none bg-[#0a1226] border-white/20 text-brand-gold focus:ring-0 cursor-pointer"
                          />
                          <span className="text-[10px] uppercase font-bold text-white/60 group-hover:text-white transition-colors">In Stock Availability</span>
                        </label>

                        <label className="flex items-center space-x-2 cursor-pointer group">
                          <input
                            id="form-featured-checkbox"
                            type="checkbox"
                            checked={formIsFeatured}
                            onChange={(e) => setFormIsFeatured(e.target.checked)}
                            className="w-4 h-4 rounded-none bg-[#0a1226] border-white/20 text-brand-gold focus:ring-0 cursor-pointer"
                          />
                          <span className="text-[10px] uppercase font-bold text-white/60 group-hover:text-white transition-colors">Featured Storefront</span>
                        </label>
                      </div>

                      {/* Technical Specs Array Manager */}
                      <div className="md:col-span-2 space-y-2 border-t border-white/5 pt-4">
                        <div className="flex items-center justify-between">
                          <label className="text-[10px] uppercase font-bold tracking-wider text-white/50">Core Technical Specifications (One spec per line)</label>
                          <button
                            type="button"
                            id="add-spec-field-btn"
                            onClick={addSpecField}
                            className="text-[9px] uppercase font-bold text-brand-gold hover:text-brand-gold-dark border border-brand-gold/20 hover:border-brand-gold/40 px-2 py-0.5 rounded-sm transition-colors cursor-pointer"
                          >
                            + Add Spec Row
                          </button>
                        </div>
                        
                        <div className="space-y-2.5">
                          {formSpecs.map((spec, sIdx) => (
                            <div key={sIdx} className="flex items-center space-x-2">
                              <span className="font-mono text-[10px] text-white/30">#{sIdx + 1}</span>
                              <input
                                id={`spec-input-${sIdx}`}
                                type="text"
                                value={spec}
                                onChange={(e) => handleSpecChange(sIdx, e.target.value)}
                                placeholder="e.g. Intel Core i7 12th Gen"
                                className="flex-1 bg-[#0a1226] border border-white/10 focus:border-brand-gold text-white text-xs p-2.5 focus:outline-none"
                              />
                              <button
                                type="button"
                                id={`remove-spec-btn-${sIdx}`}
                                onClick={() => removeSpecField(sIdx)}
                                disabled={formSpecs.length === 1}
                                className="p-2 text-white/40 hover:text-rose-400 border border-white/5 hover:border-rose-400/20 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Action buttons footer */}
                    <div className="flex items-center justify-end space-x-3 pt-6 border-t border-white/5">
                      <button
                        type="button"
                        id="cancel-form-btn"
                        onClick={() => setIsFormOpen(false)}
                        className="border border-white/10 hover:border-white/20 text-white/70 py-2.5 px-5 text-[10px] uppercase tracking-wider cursor-pointer font-bold"
                      >
                        Cancel Setup
                      </button>
                      <button
                        type="submit"
                        id="save-form-btn"
                        className="bg-brand-gold hover:bg-brand-gold-dark text-brand-blue-dark py-2.5 px-6 text-[10px] uppercase tracking-widest font-bold cursor-pointer transition-colors"
                      >
                        {editingProduct ? 'Commit Updates' : 'Add To Inventory'}
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </AnimatePresence>

            {/* Confirm Delete Alert Modal popup */}
            <AnimatePresence>
              {confirmDeleteId && (
                <div className="absolute inset-0 z-40 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
                  <motion.div
                    id="confirm-delete-card"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    className="bg-[#050b18] border border-rose-500/30 p-6 max-w-sm w-full text-center space-y-4"
                  >
                    <div className="bg-rose-500/10 p-3 rounded-full border border-rose-500/20 text-rose-500 inline-block">
                      <AlertTriangle className="w-6 h-6 animate-bounce" />
                    </div>
                    <div>
                      <h4 className="text-white font-serif italic text-base">Purge Product From Catalog?</h4>
                      <p className="text-xs text-white/50 mt-1 leading-relaxed">
                        This operation is irreversible. This product will be purged from active categories, wishlist counts, and the storefront catalog immediately.
                      </p>
                    </div>
                    <div className="flex items-center justify-center space-x-3 pt-2">
                      <button
                        id="cancel-delete-btn"
                        onClick={() => setConfirmDeleteId(null)}
                        className="border border-white/10 hover:border-white/20 text-white/70 py-2 px-4 text-[10px] uppercase tracking-wider cursor-pointer font-bold"
                      >
                        Abort
                      </button>
                      <button
                        id="confirm-delete-btn"
                        onClick={() => {
                          onDeleteProduct(confirmDeleteId);
                          setConfirmDeleteId(null);
                        }}
                        className="bg-rose-500 hover:bg-rose-600 text-white py-2 px-4 text-[10px] uppercase tracking-wider font-bold cursor-pointer"
                      >
                        Purge Product
                      </button>
                    </div>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
