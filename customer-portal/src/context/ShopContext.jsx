import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';

const ShopContext = createContext();

// Language dictionary for Sunnah Circle
const translations = {
  bn: {
    brandName: 'সুন্নাহ সার্কেল',
    tagline: 'শতভাগ খাঁটি, হালাল ও ইসলামিক লাইফস্টাইল মার্কেটপ্লেস',
    searchPlaceholder: 'সুন্নাহ সার্কেলে খুঁজুন (খেজুর, মধু, আতর, পাঞ্জাবি, জায়নামাজ)...',
    categories: 'ক্যাটাগরি সমূহ',
    flashDeals: 'সুন্নাহ সার্কেল স্পেশাল ডিলস',
    justForYou: 'আপনার জন্য বাছাইকৃত বরকতময় পণ্য',
    allProducts: 'সকল পণ্যসম্ভার',
    cart: 'শপিং ব্যাগ',
    checkout: 'অর্ডার সম্পন্ন করুন',
    addToCart: 'ব্যাগে যোগ করুন',
    buyNow: 'এখনই কিনুন',
    trackOrder: 'অর্ডার ট্র্যাকিং',
    login: 'লগইন',
    register: 'রেজিস্ট্রেশন',
    logout: 'লগআউট',
    sellerCenter: 'মার্চেন্ট সেলার সেন্টার',
    customerCare: 'সাহায্য ও সহযোগিতা',
    freeDelivery: 'ফ্রি হোম ডেলিভারি',
    halalGuarantee: '১০০% খাঁটি ও হালাল গ্যারান্টি',
    easyReturn: '১৪ দিনের সহজ রিটার্ন পলিসি',
    safePayment: 'নিরাপদ পেমেন্ট গেটওয়ে',
    subtotal: 'মোট মূল্য',
    shipping: 'ডেলিভারি চার্জ',
    total: 'সর্বমোট',
    orderSummary: 'অর্ডার সারাংশ',
    itemsLeft: 'টি বাকি আছে',
    endingIn: 'অফারের সময় বাকি',
    reviews: 'গ্রাহক পর্যালোচনা',
    inStock: 'স্টকে আছে',
    outOfStock: 'স্টক শেষ'
  },
  en: {
    brandName: 'Sunnah Circle',
    tagline: 'Authentic, Halal & Islamic Lifestyle Multi-Vendor Marketplace',
    searchPlaceholder: 'Search in Sunnah Circle (Ajwa, Honey, Oud, Thobes)...',
    categories: 'Categories',
    flashDeals: 'Sunnah Circle Special Deals',
    justForYou: 'Handpicked Sunnah Essentials',
    allProducts: 'All Products',
    cart: 'Shopping Cart',
    checkout: 'Checkout Now',
    addToCart: 'Add to Cart',
    buyNow: 'Buy Now',
    trackOrder: 'Track Order',
    login: 'Login',
    register: 'Sign Up',
    logout: 'Logout',
    sellerCenter: 'Become a Seller',
    customerCare: 'Customer Support',
    freeDelivery: 'Free Home Delivery',
    halalGuarantee: '100% Halal & Authentic',
    easyReturn: '14 Days Easy Return',
    safePayment: 'Secure Encrypted Payments',
    subtotal: 'Subtotal',
    shipping: 'Shipping Fee',
    total: 'Total',
    orderSummary: 'Order Summary',
    itemsLeft: 'items left',
    endingIn: 'Ending in',
    reviews: 'Customer Reviews',
    inStock: 'In Stock',
    outOfStock: 'Out of Stock'
  }
};

export const ShopProvider = ({ children }) => {
  // Products & Categories
  const [products, setProducts] = useState([]);
  const [flashDeals, setFlashDeals] = useState([]);
  const [categories, setCategories] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);

  // Cart & Wishlist
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('sunnah_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('sunnah_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // User Auth
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('sunnah_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState(() => localStorage.getItem('sunnah_token') || null);

  // UI States
  const [language, setLanguage] = useState('bn');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isTrackingOpen, setIsTrackingOpen] = useState(false);
  const [trackingOrderNumber, setTrackingOrderNumber] = useState('');
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isOrderHistoryOpen, setIsOrderHistoryOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedVendor, setSelectedVendor] = useState('all');

  // Coupon state
  const [coupon, setCoupon] = useState(() => {
    try {
      const saved = localStorage.getItem('sunnah_coupon');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Shipping city
  const [shippingCity, setShippingCity] = useState('Dhaka');

  // Floating Toasts
  const [toasts, setToasts] = useState([]);

  const showToast = (message, type = 'success') => {
    const id = Date.now() + Math.random().toString();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3500);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Load initial data
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [prodRes, flashRes, catRes, venRes] = await Promise.all([
        api.getProducts(),
        api.getFlashDeals(),
        api.getCategories(),
        api.getVendors().catch(() => ({ vendors: [] }))
      ]);
      setProducts(prodRes.products || []);
      setFlashDeals(flashRes.products || []);
      setCategories(catRes.categories || []);
      setVendors(venRes.vendors || []);
    } catch (err) {
      console.error('Failed to load shop data:', err);
    } finally {
      setLoading(false);
    }
  };

  // Persist cart
  useEffect(() => {
    localStorage.setItem('sunnah_cart', JSON.stringify(cart));
  }, [cart]);

  // Persist wishlist
  useEffect(() => {
    localStorage.setItem('sunnah_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Persist coupon
  useEffect(() => {
    if (coupon) {
      localStorage.setItem('sunnah_coupon', JSON.stringify(coupon));
    } else {
      localStorage.removeItem('sunnah_coupon');
    }
  }, [coupon]);

  // Cart operations
  const addToCart = (product, quantity = 1) => {
    const maxStock = product.stock !== undefined ? product.stock : 99;
    if (maxStock <= 0) {
      showToast(`দুঃখিত, '${product.title}' বর্তমানে স্টক আউট।`, 'error');
      return;
    }

    let reachedMax = false;
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      const currentQty = existing ? existing.quantity : 0;
      const targetQty = currentQty + quantity;

      if (targetQty > maxStock) {
        reachedMax = true;
        if (existing) {
          return prev.map(item => item.id === product.id ? { ...item, quantity: maxStock } : item);
        }
        return [...prev, { ...product, quantity: maxStock }];
      }

      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: targetQty } : item
        );
      }
      return [...prev, { ...product, quantity }];
    });

    if (navigator.vibrate) navigator.vibrate(40);
    if (reachedMax) {
      showToast(`'${product.title}' এর সর্বোচ্চ স্টক (${maxStock} টি) ব্যাগে নেওয়া হয়েছে।`, 'warning');
    } else {
      showToast(`'${product.title}' ব্যাগে যোগ করা হয়েছে! 🛒`, 'success');
    }
  };

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(item => item.id !== productId));
    showToast('পণ্যটি ব্যাগ থেকে সরানো হয়েছে।', 'info');
  };

  const updateQuantity = (productId, delta) => {
    setCart(prev =>
      prev.map(item => {
        if (item.id === productId) {
          const newQty = item.quantity + delta;
          const maxStock = item.stock !== undefined ? item.stock : 99;
          if (newQty > maxStock) {
            showToast(`স্টকে সর্বোচ্চ ${maxStock} টি উপলব্ধ রয়েছে।`, 'warning');
            return { ...item, quantity: maxStock };
          }
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      }).filter(Boolean)
    );
  };

  const clearCart = () => {
    setCart([]);
    setCoupon(null);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + ((item.discount_price || item.price) * item.quantity), 0);
  
  // Shipping calculation: Free on ৳2000+, Dhaka=৳60, Outside Dhaka=৳100
  const isFreeShipping = cartSubtotal >= 2000;
  const shippingFee = cart.length > 0 ? (isFreeShipping ? 0 : (shippingCity === 'Dhaka' ? 60 : 100)) : 0;

  // Coupon calculation with minimum subtotal check
  let couponDiscount = 0;
  if (coupon && cartSubtotal > 0) {
    if (coupon.code === 'SUNNAH2026') {
      if (cartSubtotal >= 1000) {
        couponDiscount = Math.min(cartSubtotal, 200);
      }
    } else if (coupon.code === 'BARAKAH10') {
      couponDiscount = Math.min(300, Math.round(cartSubtotal * 0.10));
    } else if (coupon.code === 'TECHSUNNAH') {
      if (cartSubtotal >= 1500) {
        couponDiscount = Math.min(500, Math.round(cartSubtotal * 0.15));
      }
    }
  }

  const cartTotal = Math.max(0, cartSubtotal + shippingFee - couponDiscount);

  const applyCoupon = (code) => {
    const cleanCode = (code || '').trim().toUpperCase();
    if (!cleanCode) return { success: false, message: 'কুপন কোড লিখুন।' };

    if (cleanCode === 'SUNNAH2026') {
      if (cartSubtotal < 1000) {
        return { success: false, message: 'SUNNAH2026 কুপন ব্যবহারের জন্য সর্বনিম্ন ৳১,০০০ টাকার অর্ডার প্রয়োজন।' };
      }
      const c = { code: 'SUNNAH2026', discount: 200, label: 'সুন্নাহ স্পেশাল ছাড় (-৳২০০)' };
      setCoupon(c);
      showToast('কুপন SUNNAH2026 প্রয়োগ করা হয়েছে! -৳২০০ ছাড় 🎉', 'success');
      return { success: true, message: 'কুপন সফলভাবে প্রয়োগ হয়েছে!' };
    }

    if (cleanCode === 'BARAKAH10') {
      const c = { code: 'BARAKAH10', discount: 10, label: '১০% বরকতময় ছাড়' };
      setCoupon(c);
      showToast('কুপন BARAKAH10 প্রয়োগ করা হয়েছে! ১০% ছাড় 🎉', 'success');
      return { success: true, message: 'কুপন সফলভাবে প্রয়োগ হয়েছে!' };
    }

    if (cleanCode === 'TECHSUNNAH') {
      if (cartSubtotal < 1500) {
        return { success: false, message: 'TECHSUNNAH কুপন ব্যবহারের জন্য সর্বনিম্ন ৳১,৫০০ টাকার অর্ডার প্রয়োজন।' };
      }
      const c = { code: 'TECHSUNNAH', discount: 15, label: 'সুন্নাহ টেক ইনোভেশন ছাড় (১৫%)' };
      setCoupon(c);
      showToast('কুপন TECHSUNNAH প্রয়োগ করা হয়েছে! ১৫% ছাড় 🎉', 'success');
      return { success: true, message: 'কুপন সফলভাবে প্রয়োগ হয়েছে!' };
    }

    return { success: false, message: 'অকার্যকর কুপন কোড। SUNNAH2026, BARAKAH10 বা TECHSUNNAH চেষ্টা করুন।' };
  };

  const removeCoupon = () => {
    setCoupon(null);
    showToast('কুপন প্রত্যাহার করা হয়েছে।', 'info');
  };

  // Wishlist operations
  const toggleWishlist = (product) => {
    setWishlist(prev => {
      const exists = prev.some(item => item.id === product.id);
      if (exists) {
        showToast(`'${product.title}' উইশলিস্ট থেকে সরানো হয়েছে।`, 'info');
        return prev.filter(item => item.id !== product.id);
      }
      if (navigator.vibrate) navigator.vibrate([30, 50, 30]);
      showToast(`'${product.title}' পছন্দের তালিকায় যোগ করা হয়েছে! ❤️`, 'success');
      return [...prev, product];
    });
  };

  const isWishlisted = (productId) => wishlist.some(item => item.id === productId);

  // Quick Open tracking helper
  const openTracking = (orderNum = '') => {
    if (orderNum) setTrackingOrderNumber(orderNum);
    setIsTrackingOpen(true);
  };

  // Auth operations
  const handleLogin = (userData, userToken) => {
    setUser(userData);
    setToken(userToken);
    localStorage.setItem('sunnah_user', JSON.stringify(userData));
    localStorage.setItem('sunnah_token', userToken);
    setIsAuthModalOpen(false);
    showToast(`স্বাগতম, ${userData.name}! লগইন সফল হয়েছে।`, 'success');
  };

  const handleLogout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('sunnah_user');
    localStorage.removeItem('sunnah_token');
    showToast('সফলভাবে লগআউট হয়েছেন।', 'info');
  };

  const t = translations[language] || translations.bn;

  return (
    <ShopContext.Provider value={{
      // Data
      products,
      flashDeals,
      categories,
      loading,
      loadData,

      // Cart
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartCount,
      cartSubtotal,
      shippingCity,
      setShippingCity,
      shippingFee,
      isFreeShipping,
      cartTotal,

      // Coupon
      coupon,
      couponDiscount,
      applyCoupon,
      removeCoupon,

      // Wishlist
      wishlist,
      toggleWishlist,
      isWishlisted,
      isWishlistOpen,
      setIsWishlistOpen,

      // Order History & Tracking
      isOrderHistoryOpen,
      setIsOrderHistoryOpen,
      isTrackingOpen,
      setIsTrackingOpen,
      trackingOrderNumber,
      setTrackingOrderNumber,
      openTracking,

      // User
      user,
      token,
      login: handleLogin,
      logout: handleLogout,

      // UI
      language,
      setLanguage,
      t,
      isCartOpen,
      setIsCartOpen,
      isCheckoutOpen,
      setIsCheckoutOpen,
      isAuthModalOpen,
      setIsAuthModalOpen,
      selectedProduct,
      setSelectedProduct,
      searchQuery,
      setSearchQuery,
      selectedCategory,
      setSelectedCategory,
      vendors,
      selectedVendor,
      setSelectedVendor,

      // Toasts
      toasts,
      showToast,
      removeToast
    }}>
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) throw new Error('useShop must be used within ShopProvider');
  return context;
};
