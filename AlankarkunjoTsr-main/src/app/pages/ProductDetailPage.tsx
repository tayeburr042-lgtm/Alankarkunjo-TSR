import { useState } from 'react';
import { useParams, Link } from 'react-router';
import { Heart, ShoppingCart, Star, ChevronLeft, ChevronRight, Truck, Shield, RefreshCw, Share2, Check, ZoomIn } from 'lucide-react';
import { products, reviews } from '../data/products';
import { useStore } from '../data/store';
import { ProductCard } from '../components/ProductCard';

export function ProductDetailPage() {
  const { id } = useParams();
  const product = products.find(p => p.id === Number(id));
  const [imgIdx, setImgIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<'desc' | 'spec' | 'review'>('desc');
  const [added, setAdded] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [reviewForm, setReviewForm] = useState({ name: '', rating: 5, comment: '' });
  const { addToCart, toggleWishlist, isInWishlist } = useStore();

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FFF8F3]">
        <div className="text-center">
          <p className="text-4xl mb-4">😕</p>
          <p className="text-[#3D1F0F] font-semibold mb-2">পণ্যটি পাওয়া যায়নি</p>
          <Link to="/products" className="text-[#B76E79] text-sm">সব পণ্য দেখুন</Link>
        </div>
      </div>
    );
  }

  const inWish = isInWishlist(product.id);
  const productReviews = reviews.filter(r => r.productId === product.id);
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, selectedColor || product.colors[0], selectedSize || product.sizes[0], qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#FFF8F3]">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center gap-2 text-sm text-[#9C6E63]">
          <Link to="/" className="hover:text-[#B76E79]">হোম</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-[#B76E79]">পণ্য</Link>
          <span>/</span>
          <span className="text-[#3D1F0F] line-clamp-1">{product.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-12">
        <div className="grid md:grid-cols-2 gap-10">
          {/* Images */}
          <div>
            <div className="relative bg-[#FFF0F5] rounded-3xl overflow-hidden aspect-square mb-3 group cursor-zoom-in"
              onClick={() => setZoomed(!zoomed)}>
              <img
                src={product.images[imgIdx]}
                alt={product.name}
                className={`w-full h-full object-cover transition-transform duration-300 ${zoomed ? 'scale-150' : 'scale-100 group-hover:scale-105'}`}
              />
              <button className="absolute top-4 right-4 bg-white/80 p-2 rounded-full">
                <ZoomIn size={16} className="text-[#B76E79]" />
              </button>

              {product.images.length > 1 && (
                <>
                  <button onClick={e => { e.stopPropagation(); setImgIdx(i => Math.max(0, i - 1)); }}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/80 rounded-full flex items-center justify-center hover:bg-white">
                    <ChevronLeft size={16} />
                  </button>
                  <button onClick={e => { e.stopPropagation(); setImgIdx(i => Math.min(product.images.length - 1, i + 1)); }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/80 rounded-full flex items-center justify-center hover:bg-white">
                    <ChevronRight size={16} />
                  </button>
                </>
              )}
            </div>
            <div className="flex gap-2">
              {product.images.map((img, i) => (
                <button key={i} onClick={() => setImgIdx(i)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-colors ${i === imgIdx ? 'border-[#B76E79]' : 'border-transparent'}`}>
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            {/* Badges */}
            <div className="flex gap-2 mb-3 flex-wrap">
              {product.isNew && <span className="bg-[#B76E79] text-white text-xs px-3 py-1 rounded-full">নতুন</span>}
              {product.isBestSeller && <span className="bg-[#D4956A] text-white text-xs px-3 py-1 rounded-full">বেস্ট সেলার</span>}
              {product.isLimited && <span className="bg-[#3D1F0F] text-white text-xs px-3 py-1 rounded-full">সীমিত সংস্করণ</span>}
            </div>

            <h1 className="text-[#3D1F0F] mb-3" style={{ fontSize: '1.5rem', fontWeight: 700 }}>{product.name}</h1>

            <div className="flex items-center gap-3 mb-4">
              <div className="flex">
                {[1,2,3,4,5].map(s => (
                  <Star key={s} size={16}
                    className={s <= Math.round(product.rating) ? 'text-[#D4956A]' : 'text-gray-200'}
                    fill={s <= Math.round(product.rating) ? 'currentColor' : 'none'} />
                ))}
              </div>
              <span className="text-[#3D1F0F] font-medium">{product.rating}</span>
              <span className="text-[#9C6E63] text-sm">({product.reviews} রিভিউ)</span>
            </div>

            <div className="flex items-baseline gap-3 mb-5">
              <span className="text-[#B76E79]" style={{ fontSize: '2rem', fontWeight: 700 }}>
                ৳{product.price.toLocaleString('bn-BD')}
              </span>
              {product.originalPrice > product.price && (
                <>
                  <span className="text-[#9C6E63] line-through text-lg">৳{product.originalPrice.toLocaleString('bn-BD')}</span>
                  <span className="bg-red-100 text-red-600 text-sm px-2 py-0.5 rounded-full">{product.discount}% ছাড়</span>
                </>
              )}
            </div>

            <p className="text-[#9C6E63] leading-relaxed mb-5 text-sm">{product.description}</p>

            {/* Color */}
            <div className="mb-4">
              <p className="text-[#3D1F0F] font-medium mb-2 text-sm">রঙ নির্বাচন করুন:</p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map(c => (
                  <button key={c}
                    onClick={() => setSelectedColor(c)}
                    className={`px-4 py-2 rounded-full border text-sm transition-colors ${
                      (selectedColor || product.colors[0]) === c
                        ? 'border-[#B76E79] bg-[#FFE4EC] text-[#B76E79]'
                        : 'border-[#B76E79]/20 text-[#3D1F0F] hover:border-[#B76E79]/50'
                    }`}>
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Size */}
            <div className="mb-5">
              <p className="text-[#3D1F0F] font-medium mb-2 text-sm">সাইজ নির্বাচন করুন:</p>
              <div className="flex gap-2">
                {product.sizes.map(s => (
                  <button key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`w-12 h-12 rounded-xl border font-medium text-sm transition-colors ${
                      (selectedSize || product.sizes[0]) === s
                        ? 'border-[#B76E79] bg-[#B76E79] text-white'
                        : 'border-[#B76E79]/20 text-[#3D1F0F] hover:border-[#B76E79]/50'
                    }`}>
                    {s}
                  </button>
                ))}
              </div>
              <p className="text-[#9C6E63] text-xs mt-2">S=২.২", M=২.৪", L=২.৬", XL=২.৮"</p>
            </div>

            {/* Qty */}
            <div className="flex items-center gap-4 mb-5">
              <p className="text-[#3D1F0F] font-medium text-sm">পরিমাণ:</p>
              <div className="flex items-center border border-[#B76E79]/20 rounded-xl overflow-hidden">
                <button onClick={() => setQty(q => Math.max(1, q - 1))}
                  className="px-4 py-2 text-[#B76E79] hover:bg-[#FFE4EC] transition-colors font-bold">−</button>
                <span className="px-4 py-2 text-[#3D1F0F] font-medium min-w-[3rem] text-center">{qty}</span>
                <button onClick={() => setQty(q => Math.min(product.stock, q + 1))}
                  className="px-4 py-2 text-[#B76E79] hover:bg-[#FFE4EC] transition-colors font-bold">+</button>
              </div>
              <span className="text-[#9C6E63] text-xs">স্টকে: {product.stock}টি</span>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mb-6">
              <button onClick={handleAddToCart}
                disabled={product.stock === 0}
                className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-full font-medium transition-all ${
                  added ? 'bg-green-500 text-white' : 'bg-[#B76E79] hover:bg-[#a05d6a] text-white'
                }`}>
                {added ? <><Check size={18} /> কার্টে যোগ হয়েছে!</> : <><ShoppingCart size={18} /> কার্টে যোগ করুন</>}
              </button>
              <button onClick={() => toggleWishlist(product)}
                className={`p-3.5 rounded-full border-2 transition-colors ${
                  inWish ? 'border-[#B76E79] bg-[#B76E79] text-white' : 'border-[#B76E79]/30 text-[#B76E79] hover:border-[#B76E79]'
                }`}>
                <Heart size={20} fill={inWish ? 'currentColor' : 'none'} />
              </button>
              <button className="p-3.5 rounded-full border-2 border-[#B76E79]/30 text-[#B76E79] hover:border-[#B76E79] transition-colors">
                <Share2 size={20} />
              </button>
            </div>

            <Link to="/checkout"
              onClick={() => addToCart(product, selectedColor || product.colors[0], selectedSize || product.sizes[0], qty)}
              className="block w-full text-center py-3.5 rounded-full border-2 border-[#B76E79] text-[#B76E79] font-medium hover:bg-[#FFE4EC] transition-colors mb-6">
              এখনই কিনুন
            </Link>

            {/* Features */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: Truck, text: 'ফ্রি শিপিং' },
                { icon: Shield, text: 'নিরাপদ পেমেন্ট' },
                { icon: RefreshCw, text: '৩ দিনে রিটার্ন' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex flex-col items-center gap-1.5 p-3 bg-[#FFF0F5] rounded-xl text-center">
                  <Icon size={18} className="text-[#B76E79]" />
                  <span className="text-[#3D1F0F] text-xs font-medium">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-12">
          <div className="flex border-b border-[#B76E79]/20 mb-6">
            {[['desc', 'বিস্তারিত'], ['spec', 'বৈশিষ্ট্য'], ['review', `রিভিউ (${productReviews.length})`]].map(([key, label]) => (
              <button key={key}
                onClick={() => setTab(key as typeof tab)}
                className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                  tab === key ? 'border-[#B76E79] text-[#B76E79]' : 'border-transparent text-[#9C6E63] hover:text-[#B76E79]'
                }`}>
                {label}
              </button>
            ))}
          </div>

          {tab === 'desc' && (
            <div className="prose max-w-none">
              <p className="text-[#9C6E63] leading-relaxed">{product.description}</p>
              <div className="mt-4 bg-[#FFF0F5] p-5 rounded-2xl">
                <h4 className="text-[#3D1F0F] font-semibold mb-3">পণ্যের ট্যাগ:</h4>
                <div className="flex flex-wrap gap-2">
                  {product.tags.map(tag => (
                    <span key={tag} className="bg-white border border-[#B76E79]/20 text-[#B76E79] text-xs px-3 py-1 rounded-full">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'spec' && (
            <div className="bg-white rounded-2xl border border-[#B76E79]/10 overflow-hidden">
              {[
                ['উপকরণ', product.material],
                ['ওজন', product.weight],
                ['উপলব্ধ রঙ', product.colors.join(', ')],
                ['উপলব্ধ সাইজ', product.sizes.join(', ')],
                ['অনুষ্ঠান', product.occasion.join(', ')],
                ['রেটিং', `${product.rating}/৫ (${product.reviews} রিভিউ)`],
                ['স্টক', `${product.stock}টি উপলব্ধ`],
              ].map(([label, value], i) => (
                <div key={label} className={`flex py-3.5 px-5 ${i % 2 === 0 ? 'bg-[#FFF8F3]' : 'bg-white'}`}>
                  <span className="w-40 text-[#9C6E63] text-sm flex-shrink-0">{label}:</span>
                  <span className="text-[#3D1F0F] text-sm">{value}</span>
                </div>
              ))}
            </div>
          )}

          {tab === 'review' && (
            <div className="space-y-6">
              {productReviews.length === 0 && (
                <p className="text-[#9C6E63] text-sm">এখনো কোনো রিভিউ নেই। প্রথম রিভিউ দিন!</p>
              )}
              {productReviews.map(r => (
                <div key={r.id} className="bg-white rounded-2xl p-5 border border-[#B76E79]/10">
                  <div className="flex items-start gap-3">
                    <img src={r.avatar} alt={r.name} className="w-10 h-10 rounded-full object-cover" />
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <p className="font-medium text-[#3D1F0F] text-sm">{r.name}</p>
                        <div className="flex">
                          {[1,2,3,4,5].map(s => (
                            <Star key={s} size={12}
                              className={s <= r.rating ? 'text-[#D4956A]' : 'text-gray-200'}
                              fill={s <= r.rating ? 'currentColor' : 'none'} />
                          ))}
                        </div>
                        <span className="text-[#9C6E63] text-xs">{r.date}</span>
                      </div>
                      <p className="text-[#9C6E63] text-sm leading-relaxed">{r.comment}</p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Review Form */}
              <div className="bg-[#FFF0F5] rounded-2xl p-6">
                <h4 className="text-[#3D1F0F] font-semibold mb-4">আপনার রিভিউ লিখুন</h4>
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="আপনার নাম"
                    value={reviewForm.name}
                    onChange={e => setReviewForm({ ...reviewForm, name: e.target.value })}
                    className="w-full border border-[#B76E79]/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#B76E79] bg-white"
                  />
                  <div className="flex gap-1">
                    {[1,2,3,4,5].map(s => (
                      <button key={s} onClick={() => setReviewForm({ ...reviewForm, rating: s })}>
                        <Star size={24}
                          className={s <= reviewForm.rating ? 'text-[#D4956A]' : 'text-gray-300'}
                          fill={s <= reviewForm.rating ? 'currentColor' : 'none'} />
                      </button>
                    ))}
                  </div>
                  <textarea
                    placeholder="আপনার অভিজ্ঞতা শেয়ার করুন..."
                    value={reviewForm.comment}
                    onChange={e => setReviewForm({ ...reviewForm, comment: e.target.value })}
                    rows={3}
                    className="w-full border border-[#B76E79]/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#B76E79] bg-white resize-none"
                  />
                  <button className="bg-[#B76E79] text-white px-8 py-3 rounded-full text-sm hover:bg-[#a05d6a] transition-colors">
                    রিভিউ জমা দিন
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-14">
            <h2 className="text-[#3D1F0F] mb-6" style={{ fontSize: '1.4rem', fontWeight: 700 }}>
              সম্পর্কিত পণ্য
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
