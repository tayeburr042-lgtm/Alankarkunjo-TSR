import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Trash2, Plus, Minus, Tag, ArrowRight, ShoppingBag } from 'lucide-react';
import { useStore } from '../data/store';

export function CartPage() {
  const { cart, removeFromCart, updateQty, cartTotal, coupon, couponDiscount, applyCoupon, removeCoupon } = useStore();
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');
  const navigate = useNavigate();

  const discount = Math.round(cartTotal * (couponDiscount / 100));
  const shipping = cartTotal >= 500 ? 0 : 60;
  const finalTotal = cartTotal - discount + shipping;

  const handleCoupon = () => {
    if (!couponInput.trim()) return;
    const ok = applyCoupon(couponInput);
    if (ok) {
      setCouponSuccess(`✅ "${couponInput.toUpperCase()}" কুপন সফলভাবে প্রয়োগ হয়েছে! ${couponDiscount}% ছাড় পাচ্ছেন।`);
      setCouponError('');
    } else {
      setCouponError('❌ অবৈধ কুপন কোড। সঠিক কোড দিন।');
      setCouponSuccess('');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-[#FFF8F3] flex items-center justify-center">
        <div className="text-center py-20">
          <ShoppingBag size={64} className="text-[#B76E79]/30 mx-auto mb-4" />
          <h2 className="text-[#3D1F0F] font-bold mb-2" style={{ fontSize: '1.4rem' }}>আপনার কার্ট খালি</h2>
          <p className="text-[#9C6E63] text-sm mb-6">আপনার পছন্দের চুড়ি ও গয়না কার্টে যোগ করুন</p>
          <Link to="/products"
            className="inline-flex items-center gap-2 bg-[#B76E79] text-white px-8 py-3 rounded-full hover:bg-[#a05d6a] transition-colors">
            <ShoppingBag size={18} /> কেনাকাটা শুরু করুন
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFF8F3]">
      <div className="bg-gradient-to-r from-[#B76E79] to-[#D4956A] py-8 text-center">
        <h1 className="text-white" style={{ fontSize: '1.6rem', fontWeight: 700 }}>আপনার কার্ট</h1>
        <p className="text-white/80 text-sm">{cart.length}টি পণ্য কার্টে আছে</p>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map(item => (
              <div key={`${item.product.id}-${item.color}-${item.size}`}
                className="bg-white rounded-2xl p-4 shadow-sm border border-[#B76E79]/10 flex gap-4">
                <Link to={`/product/${item.product.id}`}>
                  <img src={item.product.images[0]} alt={item.product.name}
                    className="w-24 h-24 rounded-xl object-cover bg-[#FFF0F5]" />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link to={`/product/${item.product.id}`}
                    className="text-[#3D1F0F] font-medium text-sm hover:text-[#B76E79] line-clamp-2 mb-1 block">
                    {item.product.name}
                  </Link>
                  <p className="text-[#9C6E63] text-xs mb-1">রঙ: {item.color} | সাইজ: {item.size}</p>
                  <p className="text-[#B76E79] font-bold mb-3">৳{item.product.price.toLocaleString('bn-BD')}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center border border-[#B76E79]/20 rounded-lg overflow-hidden">
                      <button onClick={() => updateQty(item.product.id, item.quantity - 1)}
                        className="px-3 py-1.5 text-[#B76E79] hover:bg-[#FFE4EC] transition-colors">
                        <Minus size={14} />
                      </button>
                      <span className="px-3 py-1.5 text-[#3D1F0F] text-sm font-medium min-w-[2.5rem] text-center">
                        {item.quantity}
                      </span>
                      <button onClick={() => updateQty(item.product.id, item.quantity + 1)}
                        className="px-3 py-1.5 text-[#B76E79] hover:bg-[#FFE4EC] transition-colors">
                        <Plus size={14} />
                      </button>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[#3D1F0F] font-semibold text-sm">
                        ৳{(item.product.price * item.quantity).toLocaleString('bn-BD')}
                      </span>
                      <button onClick={() => removeFromCart(item.product.id)}
                        className="text-red-400 hover:text-red-500 transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Continue Shopping */}
            <Link to="/products"
              className="inline-flex items-center gap-2 text-[#B76E79] text-sm hover:text-[#a05d6a] transition-colors mt-2">
              ← কেনাকাটা চালিয়ে যান
            </Link>
          </div>

          {/* Summary */}
          <div>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#B76E79]/10 sticky top-24">
              <h3 className="text-[#3D1F0F] font-bold mb-5" style={{ fontSize: '1.1rem' }}>অর্ডার সারাংশ</h3>

              {/* Coupon */}
              <div className="mb-5">
                <p className="text-[#3D1F0F] text-sm font-medium mb-2">কুপন কোড</p>
                {coupon ? (
                  <div className="flex items-center justify-between bg-green-50 border border-green-200 rounded-xl px-4 py-2.5">
                    <span className="text-green-700 text-sm font-medium">{coupon} ({couponDiscount}% ছাড়)</span>
                    <button onClick={removeCoupon} className="text-red-400 hover:text-red-500 text-xs">সরান</button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9C6E63]" />
                      <input
                        value={couponInput}
                        onChange={e => setCouponInput(e.target.value)}
                        placeholder="কুপন কোড লিখুন"
                        className="w-full pl-8 pr-3 py-2.5 border border-[#B76E79]/20 rounded-xl text-sm focus:outline-none focus:border-[#B76E79]"
                      />
                    </div>
                    <button onClick={handleCoupon}
                      className="bg-[#B76E79] text-white px-4 py-2.5 rounded-xl text-sm hover:bg-[#a05d6a] transition-colors">
                      প্রয়োগ
                    </button>
                  </div>
                )}
                {couponError && <p className="text-red-500 text-xs mt-1">{couponError}</p>}
                {couponSuccess && <p className="text-green-600 text-xs mt-1">{couponSuccess}</p>}
                <p className="text-[#9C6E63] text-xs mt-1">কুপন: TSR10, EID2025, PUJA20, WELCOME5</p>
              </div>

              <div className="space-y-3 mb-5">
                {[
                  ['সাবটোটাল', `৳${cartTotal.toLocaleString('bn-BD')}`],
                  ['ডেলিভারি চার্জ', shipping === 0 ? 'ফ্রি' : `৳${shipping}`],
                  ...(discount > 0 ? [['কুপন ছাড়', `-৳${discount.toLocaleString('bn-BD')}`]] : []),
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between text-sm">
                    <span className="text-[#9C6E63]">{label}</span>
                    <span className={`text-[#3D1F0F] ${label === 'কুপন ছাড়' ? 'text-green-600' : ''}`}>{value}</span>
                  </div>
                ))}
                <div className="border-t border-[#B76E79]/10 pt-3 flex justify-between font-bold">
                  <span className="text-[#3D1F0F]">মোট</span>
                  <span className="text-[#B76E79]" style={{ fontSize: '1.1rem' }}>৳{finalTotal.toLocaleString('bn-BD')}</span>
                </div>
              </div>

              {cartTotal < 500 && (
                <p className="text-[#9C6E63] text-xs bg-[#FFF0F5] p-3 rounded-xl mb-4">
                  ৳{(500 - cartTotal).toLocaleString('bn-BD')} এর পণ্য আরও যোগ করলে ফ্রি শিপিং পাবেন!
                </p>
              )}

              <button onClick={() => navigate('/checkout')}
                className="w-full flex items-center justify-center gap-2 bg-[#B76E79] text-white py-4 rounded-full font-medium hover:bg-[#a05d6a] transition-colors">
                চেকআউট করুন <ArrowRight size={18} />
              </button>

              <div className="mt-4 flex justify-center gap-2 flex-wrap">
                {['bKash', 'Nagad', 'Rocket', 'COD'].map(m => (
                  <span key={m} className="text-xs bg-[#FFF0F5] text-[#9C6E63] px-2 py-1 rounded-lg">{m}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
