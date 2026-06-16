import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Star, Truck, Shield, RefreshCw, Award, ArrowRight, Sparkles } from 'lucide-react';
import { products, categories, reviews } from '../data/products';
import { ProductCard } from '../components/ProductCard';

const heroSlides = [
  {
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=1400&h=700&fit=crop&auto=format',
    title: 'হাতে গড়া সৌন্দর্য',
    subtitle: 'অনন্য ঠিকানা',
    desc: 'প্রতিটি চুড়ি একটি গল্প বলে — আমাদের কারিগরদের ভালোবাসা ও নিষ্ঠার গল্প',
    cta: 'নতুন কালেকশন দেখুন',
    link: '/products?cat=new-arrival',
    badge: 'নতুন আগমন ২০২৫',
  },
  {
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=1400&h=700&fit=crop&auto=format',
    title: 'ব্রাইডাল কালেকশন',
    subtitle: 'স্বপ্নের বিয়ের সাজ',
    desc: 'আপনার বিশেষ দিনটিকে আরও স্মরণীয় করে তুলুন আমাদের এক্সক্লুসিভ ব্রাইডাল কালেকশন দিয়ে',
    cta: 'ব্রাইডাল কালেকশন',
    link: '/products?cat=bridal-churi',
    badge: 'বিশেষ অফার ৩০% ছাড়',
  },
  {
    image: 'https://images.unsplash.com/photo-1573408301185-9519f94816b5?w=1400&h=700&fit=crop&auto=format',
    title: 'ঈদ স্পেশাল',
    subtitle: 'উৎসবের সাজে সেজে উঠুন',
    desc: 'ঈদের আনন্দকে দ্বিগুণ করুন আমাদের বিশেষ উৎসব কালেকশন দিয়ে',
    cta: 'ঈদ কালেকশন দেখুন',
    link: '/products?cat=eid',
    badge: 'সীমিত সময়ের অফার',
  },
];

const features = [
  { icon: Truck, title: 'ফ্রি শিপিং', desc: '৳৫০০ এর উপরে অর্ডারে সারা বাংলাদেশে ফ্রি ডেলিভারি' },
  { icon: Shield, title: 'নিরাপদ পেমেন্ট', desc: 'bKash, Nagad, Rocket ও Cash on Delivery' },
  { icon: RefreshCw, title: 'সহজ রিটার্ন', desc: '৩ দিনের মধ্যে পণ্য ফেরত ও এক্সচেঞ্জ' },
  { icon: Award, title: 'গুণমান নিশ্চিত', desc: 'প্রতিটি পণ্য কঠোর মান নিয়ন্ত্রণে তৈরি' },
];

export function HomePage() {
  const [slide, setSlide] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => setSlide(s => (s + 1) % heroSlides.length), 5000);
    return () => clearInterval(timer);
  }, [autoPlay]);

  const featured = products.filter(p => p.isFeatured).slice(0, 8);
  const newArrivals = products.filter(p => p.isNew).slice(0, 8);
  const bestSellers = products.filter(p => p.isBestSeller).slice(0, 8);

  return (
    <div className="min-h-screen bg-[#FFF8F3]">
      {/* Hero Slider */}
      <section className="relative h-[55vh] md:h-[75vh] overflow-hidden">
        {heroSlides.map((s, i) => (
          <div key={i} className={`absolute inset-0 transition-opacity duration-1000 ${i === slide ? 'opacity-100' : 'opacity-0'}`}>
            <img src={s.image} alt={s.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#3D1F0F]/80 via-[#3D1F0F]/40 to-transparent" />
            <div className="absolute inset-0 flex items-center">
              <div className="max-w-7xl mx-auto px-6 sm:px-12">
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7 }}
                >
                  <span className="inline-block bg-[#B76E79]/90 text-white text-xs px-4 py-1.5 rounded-full mb-4">
                    ✨ {s.badge}
                  </span>
                  <h1 className="text-white mb-1" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700, lineHeight: 1.2 }}>
                    {s.title}
                  </h1>
                  <h2 className="text-[#D4956A] mb-4" style={{ fontSize: 'clamp(1.2rem, 3vw, 2rem)', fontWeight: 400 }}>
                    {s.subtitle}
                  </h2>
                  <p className="text-white/85 mb-6 max-w-md leading-relaxed" style={{ fontSize: '1rem' }}>
                    {s.desc}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Link to={s.link}
                      className="bg-[#B76E79] hover:bg-[#a05d6a] text-white px-8 py-3.5 rounded-full font-medium transition-all hover:shadow-lg inline-flex items-center gap-2">
                      {s.cta} <ArrowRight size={16} />
                    </Link>
                    <Link to="/products"
                      className="bg-white/20 backdrop-blur-sm text-white border border-white/40 px-8 py-3.5 rounded-full font-medium hover:bg-white/30 transition-all">
                      সব পণ্য
                    </Link>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        ))}

        {/* Slider Controls */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
          {heroSlides.map((_, i) => (
            <button key={i} onClick={() => { setSlide(i); setAutoPlay(false); }}
              className={`transition-all rounded-full ${i === slide ? 'w-8 h-2.5 bg-[#D4956A]' : 'w-2.5 h-2.5 bg-white/50'}`} />
          ))}
        </div>
        <button onClick={() => { setSlide(s => (s - 1 + heroSlides.length) % heroSlides.length); setAutoPlay(false); }}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/40 transition-colors">
          <ChevronLeft size={20} />
        </button>
        <button onClick={() => { setSlide(s => (s + 1) % heroSlides.length); setAutoPlay(false); }}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/40 transition-colors">
          <ChevronRight size={20} />
        </button>
      </section>

      {/* Features Bar */}
      <section className="bg-white border-b border-[#B76E79]/10 py-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-start gap-3 p-3">
                <div className="w-10 h-10 bg-[#FFE4EC] rounded-full flex items-center justify-center flex-shrink-0">
                  <Icon size={18} className="text-[#B76E79]" />
                </div>
                <div>
                  <p className="text-[#3D1F0F] font-semibold text-sm">{title}</p>
                  <p className="text-[#9C6E63] text-xs leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-14 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-[#B76E79] text-sm font-medium uppercase tracking-widest">আমাদের কালেকশন</span>
          <h2 className="text-[#3D1F0F] mt-2" style={{ fontSize: '1.8rem', fontWeight: 700 }}>
            বিভিন্ন ধরনের চুড়ি ও গয়না
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#B76E79] to-[#D4956A] mx-auto mt-3 rounded-full" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
          {categories.map(cat => (
            <Link key={cat.id} to={`/products?cat=${cat.id}`}
              className="group bg-white rounded-2xl p-4 text-center shadow-sm hover:shadow-md border border-[#B76E79]/10 hover:border-[#B76E79]/30 transition-all hover:-translate-y-1">
              <div className="text-3xl mb-2">{cat.icon}</div>
              <p className="text-[#3D1F0F] text-xs font-medium leading-tight">{cat.name}</p>
              <p className="text-[#9C6E63] text-xs mt-0.5">{cat.count}+ পণ্য</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <div>
              <span className="text-[#B76E79] text-sm font-medium uppercase tracking-widest">বিশেষ নির্বাচন</span>
              <h2 className="text-[#3D1F0F] mt-1" style={{ fontSize: '1.6rem', fontWeight: 700 }}>
                ফিচার্ড পণ্য
              </h2>
            </div>
            <Link to="/products" className="flex items-center gap-1 text-[#B76E79] hover:text-[#a05d6a] text-sm font-medium">
              সব দেখুন <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {featured.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* Banner */}
      <section className="py-12 px-4 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-6">
          <Link to="/products?cat=bridal-churi"
            className="relative overflow-hidden rounded-3xl h-48 group">
            <img src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=700&h=400&fit=crop&auto=format"
              alt="বিয়ের চুড়ি" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#3D1F0F]/70 to-transparent flex items-center p-8">
              <div>
                <p className="text-[#D4956A] text-sm mb-1">নতুন কালেকশন</p>
                <h3 className="text-white font-bold mb-2" style={{ fontSize: '1.4rem' }}>বিবাহ সংগ্রহ</h3>
                <span className="bg-white text-[#B76E79] text-xs px-4 py-1.5 rounded-full font-medium">এখনই দেখুন</span>
              </div>
            </div>
          </Link>
          <Link to="/products?cat=eid"
            className="relative overflow-hidden rounded-3xl h-48 group">
            <img src="https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=700&h=400&fit=crop&auto=format"
              alt="ঈদ কালেকশন" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#B76E79]/70 to-transparent flex items-center p-8">
              <div>
                <p className="text-white/80 text-sm mb-1">উৎসব আয়োজন</p>
                <h3 className="text-white font-bold mb-2" style={{ fontSize: '1.4rem' }}>ঈদ কালেকশন</h3>
                <span className="bg-white text-[#B76E79] text-xs px-4 py-1.5 rounded-full font-medium">এখনই দেখুন</span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-12 bg-[#FFF0F5]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <div>
              <span className="text-[#B76E79] text-sm font-medium uppercase tracking-widest flex items-center gap-1">
                <Sparkles size={14} /> সদ্য এসেছে
              </span>
              <h2 className="text-[#3D1F0F] mt-1" style={{ fontSize: '1.6rem', fontWeight: 700 }}>
                নতুন আগমন
              </h2>
            </div>
            <Link to="/products?cat=new-arrival" className="flex items-center gap-1 text-[#B76E79] hover:text-[#a05d6a] text-sm font-medium">
              সব দেখুন <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {newArrivals.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* Brand Story Section */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#B76E79] text-sm font-medium uppercase tracking-widest">আমাদের গল্প</span>
            <h2 className="text-[#3D1F0F] mt-2 mb-4" style={{ fontSize: '1.8rem', fontWeight: 700 }}>
              হাতের তৈরি চুড়িতে বাংলার আত্মা
            </h2>
            <p className="text-[#9C6E63] leading-relaxed mb-4">
              অলংকার কুঞ্জ - TSR বাংলাদেশের একটি প্রিমিয়াম হস্তশিল্প ব্র্যান্ড। আমরা বিশ্বাস করি প্রতিটি নারীই অনন্য এবং তার গয়নাও হওয়া উচিত অনন্য।
            </p>
            <p className="text-[#9C6E63] leading-relaxed mb-6">
              আমাদের দক্ষ কারিগররা প্রজন্মের পর প্রজন্ম ধরে বাংলার হস্তশিল্পের ঐতিহ্যকে ধারণ করে আসছেন। প্রতিটি চুড়িতে রয়েছে তাদের ভালোবাসা, দক্ষতা ও বাংলাদেশের মাটির সৌন্দর্য।
            </p>
            <div className="grid grid-cols-3 gap-4 mb-6">
              {[['৫০০+', 'পণ্য'], ['১০,০০০+', 'সন্তুষ্ট গ্রাহক'], ['৫০+', 'কারিগর']].map(([num, label]) => (
                <div key={label} className="text-center bg-[#FFE4EC] p-3 rounded-2xl">
                  <p className="text-[#B76E79] font-bold" style={{ fontSize: '1.2rem' }}>{num}</p>
                  <p className="text-[#9C6E63] text-xs">{label}</p>
                </div>
              ))}
            </div>
            <Link to="/our-story"
              className="inline-flex items-center gap-2 bg-[#B76E79] text-white px-8 py-3 rounded-full hover:bg-[#a05d6a] transition-colors">
              আমাদের গল্প পড়ুন <ArrowRight size={16} />
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-4"
          >
            <img src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=500&fit=crop&auto=format"
              alt="হস্তশিল্প" className="rounded-3xl object-cover w-full h-64 shadow-lg" />
            <img src="https://images.unsplash.com/photo-1573408301185-9519f94816b5?w=400&h=300&fit=crop&auto=format"
              alt="চুড়ি" className="rounded-3xl object-cover w-full h-40 shadow-lg mt-8" />
            <img src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=300&fit=crop&auto=format"
              alt="গয়না" className="rounded-3xl object-cover w-full h-40 shadow-lg -mt-8 col-start-2" />
          </motion.div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <div>
              <span className="text-[#B76E79] text-sm font-medium uppercase tracking-widest">সবচেয়ে জনপ্রিয়</span>
              <h2 className="text-[#3D1F0F] mt-1" style={{ fontSize: '1.6rem', fontWeight: 700 }}>
                বেস্ট সেলার পণ্য
              </h2>
            </div>
            <Link to="/products?cat=best-seller" className="flex items-center gap-1 text-[#B76E79] hover:text-[#a05d6a] text-sm font-medium">
              সব দেখুন <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {bestSellers.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-14 bg-gradient-to-br from-[#FFF0F5] to-[#FFF8F3]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <span className="text-[#B76E79] text-sm font-medium uppercase tracking-widest">গ্রাহকদের কথা</span>
            <h2 className="text-[#3D1F0F] mt-2" style={{ fontSize: '1.8rem', fontWeight: 700 }}>
              আমাদের সুখী গ্রাহকরা যা বলেন
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-[#B76E79] to-[#D4956A] mx-auto mt-3 rounded-full" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map(review => (
              <motion.div key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-[#B76E79]/10">
                <div className="flex mb-3">
                  {[1,2,3,4,5].map(s => (
                    <Star key={s} size={14}
                      className={s <= review.rating ? 'text-[#D4956A]' : 'text-gray-200'}
                      fill={s <= review.rating ? 'currentColor' : 'none'} />
                  ))}
                </div>
                <p className="text-[#3D1F0F] leading-relaxed mb-4 text-sm">"{review.comment}"</p>
                <div className="flex items-center gap-3">
                  <img src={review.avatar} alt={review.name}
                    className="w-10 h-10 rounded-full object-cover border-2 border-[#B76E79]/20" />
                  <div>
                    <p className="text-[#3D1F0F] font-medium text-sm">{review.name}</p>
                    <p className="text-[#9C6E63] text-xs">{review.date}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <span className="text-[#B76E79] text-sm font-medium uppercase tracking-widest">Instagram</span>
          <h2 className="text-[#3D1F0F] mt-2 mb-2" style={{ fontSize: '1.6rem', fontWeight: 700 }}>
            আমাদের Instagram ফলো করুন
          </h2>
          <p className="text-[#9C6E63] text-sm mb-8">@alankarkunja_tsr</p>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
            {[
              'photo-1611591437281-460bfbe1220a',
              'photo-1535632066927-ab7c9ab60908',
              'photo-1573408301185-9519f94816b5',
              'photo-1515562141207-7a88fb7ce338',
              'photo-1602173574767-37ac01994b2a',
              'photo-1487412720507-e7ab37603c6f',
            ].map(id => (
              <a key={id}
                href="https://www.facebook.com/profile.php?id=61577340873238"
                target="_blank" rel="noopener noreferrer"
                className="aspect-square overflow-hidden rounded-xl group">
                <img
                  src={`https://images.unsplash.com/${id}?w=300&h=300&fit=crop&auto=format`}
                  alt="Instagram"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
