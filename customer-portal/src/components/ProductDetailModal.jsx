import React, { useState, useEffect } from 'react';
import { 
  X, Star, ShoppingBag, Zap, ShieldCheck, 
  Truck, RotateCcw, Store, Check, Heart, Sparkles, MessageSquare, Send, Loader2 
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { api } from '../services/api';

export default function ProductDetailModal() {
  const { 
    selectedProduct, 
    setSelectedProduct, 
    addToCart, 
    setIsCheckoutOpen,
    toggleWishlist,
    isWishlisted,
    user,
    token,
    showToast,
    loadData,
    t,
    language 
  } = useShop();

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [reviews, setReviews] = useState([]);
  const [loadingReviews, setLoadingReviews] = useState(false);

  // New review form
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewerName, setReviewerName] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);
  const [activeTab, setActiveTab] = useState('details'); // 'details' | 'reviews'

  useEffect(() => {
    if (selectedProduct) {
      setSelectedImageIndex(0);
      setQuantity(1);
      setActiveTab('details');
      fetchDetails();
    }
  }, [selectedProduct?.id]);

  const fetchDetails = async () => {
    if (!selectedProduct) return;
    try {
      setLoadingReviews(true);
      const res = await api.getProductBySlug(selectedProduct.slug || selectedProduct.id);
      if (res.product?.reviews) {
        setReviews(res.product.reviews);
      }
    } catch (e) {
      console.error('Failed to load reviews:', e);
    } finally {
      setLoadingReviews(false);
    }
  };

  if (!selectedProduct) return null;

  const images = typeof selectedProduct.images === 'string' 
    ? JSON.parse(selectedProduct.images) 
    : (selectedProduct.images || []);
  const activeImage = images[selectedImageIndex] || images[0] || 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800';

  const isFavorite = isWishlisted(selectedProduct.id);
  const isOutOfStock = selectedProduct.stock <= 0;
  const maxAvailable = Math.max(1, selectedProduct.stock || 1);

  const discountPercent = selectedProduct.discount_price 
    ? Math.round(((selectedProduct.price - selectedProduct.discount_price) / selectedProduct.price) * 100)
    : 0;

  const handleBuyNow = () => {
    if (isOutOfStock) return;
    addToCart(selectedProduct, quantity);
    setSelectedProduct(null);
    setIsCheckoutOpen(true);
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;

    try {
      setSubmittingReview(true);
      const res = await api.submitReview(selectedProduct.id, {
        rating: reviewRating,
        comment: reviewComment.trim(),
        user_name: user?.name || reviewerName.trim() || 'Verified Customer'
      }, token);

      setReviews(prev => [res.review, ...prev]);
      setReviewComment('');
      showToast('আপনার মূল্যায়ন সফলভাবে যুক্ত হয়েছে! জাযাকাল্লাহু খাইরান।', 'success');
      loadData(); // refresh product rating
    } catch (err) {
      showToast(err.message || 'রিভিউ সাবমিট করতে সমস্যা হয়েছে', 'error');
    } finally {
      setSubmittingReview(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div 
        className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-emerald-950/10 relative my-auto max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={() => setSelectedProduct(null)}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors shadow-sm"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="overflow-y-auto p-5 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {/* Left: Image Gallery */}
            <div className="flex flex-col gap-3">
              <div className="aspect-square rounded-2xl overflow-hidden bg-slate-50 border border-emerald-100 relative">
                <img 
                  src={activeImage} 
                  alt={selectedProduct.title}
                  onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800'; }}
                  className="w-full h-full object-cover object-center"
                />
                {discountPercent > 0 && (
                  <span className="absolute top-3 left-3 bg-amber-500 text-slate-950 font-black text-xs px-2.5 py-1 rounded-md shadow-md">
                    -{discountPercent}% OFF
                  </span>
                )}
                {selectedProduct.is_flash_sale === 1 && (
                  <span className="absolute bottom-3 left-3 bg-gradient-to-r from-emerald-800 to-teal-800 text-white font-bold text-xs px-2.5 py-1 rounded-md shadow-md flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4 text-amber-300" /> সুন্নাহ সার্কেল স্পেশাল
                  </span>
                )}
              </div>

              {/* Thumbnails */}
              {images.length > 1 && (
                <div className="flex gap-2.5 overflow-x-auto pb-1">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImageIndex(idx)}
                      className={`w-16 h-16 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all ${
                        idx === selectedImageIndex ? 'border-emerald-600 ring-2 ring-emerald-600/20 scale-105' : 'border-slate-200 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="thumb" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Info, Price, Actions */}
            <div className="flex flex-col justify-between">
              <div>
                {/* Store Badge */}
                <div className="flex items-center gap-2 mb-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
                    <Store className="w-3.5 h-3.5" />
                    {selectedProduct.store_name || 'Sunnah Circle Official'}
                  </span>
                  <span className="text-xs text-slate-400 font-mono font-medium">SKU: {selectedProduct.sku || 'SNC-001'}</span>
                </div>

                {/* Title */}
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug mb-2 font-sans">
                  {selectedProduct.title}
                </h2>

                {/* Rating & Stock */}
                <div className="flex items-center gap-4 text-xs mb-4">
                  <div className="flex items-center text-amber-500 font-bold">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400 mr-1" />
                    <span>{selectedProduct.rating || '5.0'}</span>
                    <button 
                      onClick={() => setActiveTab('reviews')}
                      className="text-emerald-700 underline font-normal ml-1 hover:text-emerald-800"
                    >
                      ({reviews.length || selectedProduct.review_count || 0} পর্যালোচনা)
                    </button>
                  </div>
                  <span className="text-slate-300">|</span>
                  {isOutOfStock ? (
                    <span className="text-rose-600 font-bold bg-rose-50 px-2 py-0.5 rounded-full">
                      স্টক শেষ (Out of Stock)
                    </span>
                  ) : (
                    <span className="text-emerald-700 font-bold flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> {t.inStock} ({selectedProduct.stock} পিস মজুত)
                    </span>
                  )}
                </div>

                {/* Pricing Box */}
                <div className="bg-emerald-50/70 p-4 rounded-2xl border border-emerald-100 mb-4">
                  <div className="flex items-baseline gap-3">
                    <span className="text-2xl sm:text-3xl font-black text-emerald-900">
                      ৳{(selectedProduct.discount_price || selectedProduct.price).toLocaleString()}
                    </span>
                    {selectedProduct.discount_price && (
                      <span className="text-sm text-slate-400 line-through">
                        ৳{selectedProduct.price.toLocaleString()}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-emerald-800 mt-1 font-medium">
                    ১০০% খাঁটি ও হালাল গ্যারান্টি • ফ্রি হোম ডেলিভারি ৳২,০০০+ অর্ডারে
                  </p>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                  {selectedProduct.description}
                </p>

                {/* Guarantees */}
                <div className="grid grid-cols-3 gap-2 py-3 border-y border-emerald-100 text-center mb-5 text-[11px] text-slate-700 font-medium">
                  <div className="flex flex-col items-center">
                    <ShieldCheck className="w-4 h-4 text-emerald-700 mb-1" />
                    <span>১০০% খাঁটি পণ্য</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <Truck className="w-4 h-4 text-amber-600 mb-1" />
                    <span>দ্রুত ডেলিভারি</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <RotateCcw className="w-4 h-4 text-teal-700 mb-1" />
                    <span>১৪ দিনের রিটার্ন</span>
                  </div>
                </div>

                {/* Quantity Selector */}
                {!isOutOfStock && (
                  <div className="flex items-center gap-3 mb-5">
                    <span className="text-xs font-bold text-slate-700">পরিমাণ:</span>
                    <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-8 h-8 flex items-center justify-center text-slate-600 hover:bg-slate-200 font-bold"
                      >
                        -
                      </button>
                      <span className="w-10 text-center text-xs font-bold text-slate-800">
                        {quantity}
                      </span>
                      <button
                        onClick={() => setQuantity(Math.min(maxAvailable, quantity + 1))}
                        className="w-8 h-8 flex items-center justify-center text-slate-600 hover:bg-slate-200 font-bold"
                      >
                        +
                      </button>
                    </div>
                    <span className="text-[10px] text-slate-400">সর্বোচ্চ {maxAvailable} টি</span>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={() => {
                    addToCart(selectedProduct, quantity);
                    setSelectedProduct(null);
                  }}
                  disabled={isOutOfStock}
                  className="flex-1 py-3 px-4 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-emerald-900 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{isOutOfStock ? 'স্টক শেষ' : t.addToCart}</span>
                </button>

                <button
                  onClick={handleBuyNow}
                  disabled={isOutOfStock}
                  className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-700 via-emerald-800 to-teal-800 hover:from-emerald-800 hover:to-teal-900 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/20 transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>{t.buyNow}</span>
                </button>

                <button
                  onClick={() => toggleWishlist(selectedProduct)}
                  className={`p-3 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors ${
                    isFavorite ? 'text-rose-600 bg-rose-50 border-rose-200' : 'text-slate-500'
                  }`}
                  title="Wishlist"
                >
                  <Heart className={`w-5 h-5 ${isFavorite ? 'fill-rose-600' : ''}`} />
                </button>
              </div>
            </div>
          </div>

          {/* Reviews & Social Proof Section */}
          <div className="pt-6 border-t border-slate-100 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-emerald-700" />
                <span>গ্রাহক পর্যালোচনা ও মতামত ({reviews.length})</span>
              </h3>
            </div>

            {/* Write a Review Box */}
            <form onSubmit={handleReviewSubmit} className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 space-y-3">
              <p className="text-xs font-bold text-slate-800">আপনার মতামত লিখুন:</p>
              
              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-600">রেটিং:</span>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setReviewRating(star)}
                      className="p-1 focus:outline-none"
                    >
                      <Star className={`w-4 h-4 ${star <= reviewRating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`} />
                    </button>
                  ))}
                </div>
              </div>

              {!user && (
                <input
                  type="text"
                  value={reviewerName}
                  onChange={(e) => setReviewerName(e.target.value)}
                  placeholder="আপনার নাম (ঐচ্ছিক)"
                  className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs outline-none focus:border-emerald-600"
                />
              )}

              <textarea
                rows="2"
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                required
                placeholder="পণ্যটির গুণমান, প্যাকেজিং বা ব্যবহার সম্পর্কে আপনার অভিজ্ঞতা শেয়ার করুন..."
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs outline-none focus:border-emerald-600"
              />

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={submittingReview || !reviewComment.trim()}
                  className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded-xl shadow-sm flex items-center gap-1.5 disabled:opacity-50 transition-all"
                >
                  {submittingReview ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
                  <span>রিভিউ জমা দিন</span>
                </button>
              </div>
            </form>

            {/* Reviews List */}
            <div className="space-y-3">
              {reviews.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-4">
                  এখনও কোনো পর্যালোচনা দেওয়া হয়নি। প্রথম পর্যালোচনা দিন!
                </p>
              ) : (
                reviews.map((rev) => (
                  <div key={rev.id} className="p-3 bg-white rounded-xl border border-slate-100 shadow-2xs space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-800">{rev.user_name}</span>
                      <div className="flex items-center text-amber-500">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star 
                            key={s} 
                            className={`w-3 h-3 ${s <= Math.round(Number(rev.rating) || 5) ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`} 
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{rev.comment}</p>
                    <span className="text-[10px] text-slate-400 block">
                      {rev.created_at ? new Date(rev.created_at).toLocaleDateString('bn-BD') : 'আজ'}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
