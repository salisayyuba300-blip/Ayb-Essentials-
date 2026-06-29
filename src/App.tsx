import React, { useState, useEffect } from 'react';
import { ShoppingBag, Star, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Header from './components/Header';
import Hero from './components/Hero';
import Categories from './components/Categories';
import Products from './components/Products';
import WhyChooseUs from './components/WhyChooseUs';
import Reviews from './components/Reviews';
import SpecialOffer from './components/SpecialOffer';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import ProductQuickView from './components/ProductQuickView';
import WishlistDrawer from './components/WishlistDrawer';
import OrderTrackerModal from './components/OrderTrackerModal';
import SpinWheelModal from './components/SpinWheelModal';
import CompareModal from './components/CompareModal';
import AdminPanel from './components/AdminPanel';
import { Product, CartItem } from './types';
import { products as defaultProducts } from './data';


export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const savedCart = localStorage.getItem('ayb_cart');
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'laptops' | 'accessories' | 'housewares'>('all');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [activeSection, setActiveSection] = useState('home');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Dynamic products list state (allows live admin operations)
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const savedProducts = localStorage.getItem('ayb_products');
      return savedProducts ? JSON.parse(savedProducts) : defaultProducts;
    } catch {
      return defaultProducts;
    }
  });

  // Advanced Interactive Features (Wishlist, Compare, Tracker, Spin Wheel, Admin States)
  const [wishlist, setWishlist] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('ayb_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [compareList, setCompareList] = useState<Product[]>([]);

  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isTrackerOpen, setIsTrackerOpen] = useState(false);
  const [isSpinOpen, setIsSpinOpen] = useState(false);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Sync products with localStorage
  useEffect(() => {
    localStorage.setItem('ayb_products', JSON.stringify(products));
  }, [products]);

  // Sync cart state with localStorage
  useEffect(() => {
    localStorage.setItem('ayb_cart', JSON.stringify(cart));
  }, [cart]);

  // Sync wishlist state with localStorage
  useEffect(() => {
    localStorage.setItem('ayb_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Catalog Mutation Handlers
  const handleAddProduct = (newProductData: Omit<Product, 'id'>) => {
    const newId = `prod-${Date.now()}`;
    const newProduct: Product = {
      ...newProductData,
      id: newId
    };
    setProducts((prev) => [newProduct, ...prev]);
    setToastMessage(`Product "${newProduct.name}" added successfully!`);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleEditProduct = (updatedProduct: Product) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p))
    );
    
    // Sync cart quantities and names with fresh values if necessary
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === updatedProduct.id
          ? { ...item, product: updatedProduct }
          : item
      )
    );

    // Sync wishlist item values
    setWishlist((prevWish) =>
      prevWish.map((item) => (item.id === updatedProduct.id ? updatedProduct : item))
    );

    setToastMessage(`Product "${updatedProduct.name}" updated successfully!`);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleDeleteProduct = (productId: string) => {
    const productToDelete = products.find((p) => p.id === productId);
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    
    // Purge deleted item from cart
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));

    // Purge deleted item from wishlist
    setWishlist((prevWish) => prevWish.filter((item) => item.id !== productId));

    // Purge deleted item from comparison showdown list
    setCompareList((prevCompare) => prevCompare.filter((item) => item.id !== productId));

    if (productToDelete) {
      setToastMessage(`Product "${productToDelete.name}" was deleted from inventory.`);
    }
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Interactive toggle and selection helpers
  const handleToggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        setToastMessage(`Removed "${product.name}" from Saved Favorites`);
        return prev.filter((item) => item.id !== product.id);
      } else {
        setToastMessage(`Saved "${product.name}" to Favorites!`);
        return [...prev, product];
      }
    });
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleToggleCompare = (product: Product) => {
    setCompareList((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        return prev.filter((item) => item.id !== product.id);
      } else {
        if (prev.length >= 3) {
          setToastMessage("You can compare up to 3 products at a time.");
          setTimeout(() => setToastMessage(null), 3500);
          return prev;
        }
        return [...prev, product];
      }
    });
  };

  const handleRemoveFromCompare = (productId: string) => {
    setCompareList((prev) => prev.filter((item) => item.id !== productId));
  };

  // Cart total item count helper
  const totalCartCount = cart.reduce((count, item) => count + item.quantity, 0);

  // Smooth Scroll Anchor handler
  const handleScrollTo = (id: string) => {
    // If scrolling to categories, scroll to Categories section
    if (id === 'laptops' || id === 'accessories' || id === 'housewares') {
      setSelectedCategory(id);
      const shopEl = document.getElementById('shop');
      if (shopEl) {
        shopEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setActiveSection(id);
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(id);
    }
  };

  // Scroll active section observer
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120; // sticky header buffer offset

      const sections = [
        { id: 'home', label: 'home' },
        { id: 'categories-section', label: 'shop' }, // fallback/bridge
        { id: 'shop', label: 'shop' },
        { id: 'why-choose-us', label: 'about' },
        { id: 'about', label: 'about' },
        { id: 'contact', label: 'contact' }
      ];

      // If we are at the top of the page, enforce home
      if (window.scrollY < 100) {
        setActiveSection('home');
        return;
      }

      // If at the bottom of the page, highlight contact
      if ((window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight - 100) {
        setActiveSection('contact');
        return;
      }

      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            // Check if shop category should narrow the highlight
            if (section.label === 'shop' && selectedCategory !== 'all') {
              setActiveSection(selectedCategory);
            } else {
              setActiveSection(section.label);
            }
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [selectedCategory]);

  // Cart handlers
  const handleAddToCart = (product: Product) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.product.id === product.id);
      if (existingIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingIndex].quantity += 1;
        return newCart;
      } else {
        return [...prevCart, { product, quantity: 1 }];
      }
    });

    // Trigger visual toast
    setToastMessage(`Added "${product.name}" to cart!`);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleBuyNow = (product: Product) => {
    // Add to cart
    handleAddToCart(product);
    // Immediately slide-out cart drawer
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (productId: string, action: 'add' | 'subtract') => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = action === 'add' ? item.quantity + 1 : item.quantity - 1;
            return { ...item, quantity: newQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0);
    });
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  };

  return (
    <div className="relative min-h-screen bg-brand-blue-dark selection:bg-brand-gold selection:text-brand-blue-dark text-white">
      {/* Sticky Header Navigation with Wishlist, Tracker, and Spin triggers */}
      <Header
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        activeSection={activeSection}
        onScrollTo={handleScrollTo}
        wishlistCount={wishlist.length}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenTracker={() => setIsTrackerOpen(true)}
        onOpenSpin={() => setIsSpinOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="relative overflow-x-hidden">
        {/* 1. Hero Section */}
        <Hero onScrollTo={handleScrollTo} />

        {/* 2. Featured Categories Section */}
        <Categories
          onSelectCategory={(id) => setSelectedCategory(id)}
          onScrollTo={handleScrollTo}
        />

        {/* 3. Featured Products catalog with Saved Wishlist & Compare triggers */}
        <Products
          productsList={products}
          onAddToCart={handleAddToCart}
          onBuyNow={handleBuyNow}
          onQuickView={(product) => setQuickViewProduct(product)}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          wishlist={wishlist}
          onToggleWishlist={handleToggleWishlist}
          compareList={compareList}
          onToggleCompare={handleToggleCompare}
          onOpenCompare={() => setIsCompareOpen(true)}
        />

        {/* 4. Why Choose Us benefits */}
        <WhyChooseUs />

        {/* 5. Special Offer Limited Deals banner */}
        <SpecialOffer onScrollTo={handleScrollTo} />

        {/* 6. Customer Reviews feedback slider */}
        <Reviews />

        {/* 7. Contact Section details & interactive form */}
        <ContactSection />
      </main>

      {/* Footer Section */}
      <Footer
        onScrollTo={handleScrollTo}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      {/* Sliding Cart Drawer Panel */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />

      {/* Product Quick View Pop up modal */}
      <ProductQuickView
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
      />

      {/* WishlistDrawer Side Panel */}
      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistItems={wishlist}
        onRemoveFromWishlist={(id) => {
          const item = wishlist.find(p => p.id === id);
          if (item) handleToggleWishlist(item);
        }}
        onAddToCart={handleAddToCart}
      />

      {/* Order Tracker popup modal */}
      <OrderTrackerModal
        isOpen={isTrackerOpen}
        onClose={() => setIsTrackerOpen(false)}
      />

      {/* Lucky Wheel coupon generator */}
      <SpinWheelModal
        isOpen={isSpinOpen}
        onClose={() => setIsSpinOpen(false)}
      />

      {/* Side-by-side Product Compare Modal */}
      <CompareModal
        isOpen={isCompareOpen}
        onClose={() => setIsCompareOpen(false)}
        comparedProducts={compareList}
        onRemoveFromCompare={handleRemoveFromCompare}
        onAddToCart={handleAddToCart}
      />

      {/* Secure Administrator Panel Modal */}
      <AdminPanel
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        products={products}
        onAddProduct={handleAddProduct}
        onEditProduct={handleEditProduct}
        onDeleteProduct={handleDeleteProduct}
      />

      {/* Interactive Floating Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            id="toast-notification"
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-6 left-6 z-50 bg-brand-blue-dark text-white border border-brand-gold/30 px-5 py-4 rounded-2xl shadow-2xl flex items-center space-x-3.5 max-w-sm"
          >
            <div className="bg-brand-gold/15 p-2 rounded-xl text-brand-gold">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider font-display">Cart Updated</p>
              <p className="text-sm font-bold text-white line-clamp-1">{toastMessage}</p>
            </div>
            <button
              id="toast-view-cart-btn"
              onClick={() => {
                setToastMessage(null);
                setIsCartOpen(true);
              }}
              className="text-xs font-bold text-brand-gold hover:text-white transition-colors cursor-pointer ml-2 whitespace-nowrap bg-brand-blue-light px-3 py-1.5 rounded-lg border border-white/5"
            >
              View Cart
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
