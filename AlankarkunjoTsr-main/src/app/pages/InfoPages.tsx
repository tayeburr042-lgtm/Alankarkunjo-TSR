import { useState } from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, Send, ChevronDown, ChevronUp } from 'lucide-react';
import { blogPosts, faqs } from '../data/products';

export function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FFF8F3]">
      <div className="relative h-64 overflow-hidden">
        <img src="https://images.unsplash.com/photo-1573408301185-9519f94816b5?w=1400&h=400&fit=crop&auto=format"
          alt="আমাদের সম্পর্কে" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#3D1F0F]/80 to-transparent flex items-end pb-8 justify-center">
          <div className="text-center">
            <h1 className="text-white" style={{ fontSize: '2rem', fontWeight: 700 }}>আমাদের সম্পর্কে</h1>
            <p className="text-white/80 text-sm mt-1">অলংকার কুঞ্জ - TSR এর গল্প</p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="prose max-w-none space-y-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-3xl p-8 shadow-sm border border-[#B76E79]/10">
            <h2 className="text-[#B76E79] mb-4" style={{ fontSize: '1.4rem', fontWeight: 700 }}>আমরা কারা</h2>
            <p className="text-[#9C6E63] leading-relaxed">
              অলংকার কুঞ্জ - TSR বাংলাদেশের একটি অনন্য প্রিমিয়াম হস্তশিল্প ব্র্যান্ড। আমরা বিশ্বাস করি যে প্রতিটি নারীই বিশেষ, এবং তার গয়নাও হওয়া উচিত বিশেষ। তাই আমাদের প্রতিটি চুড়ি হাতে তৈরি, প্রতিটি পণ্যে রয়েছে আমাদের কারিগরদের হৃদয়ের স্পর্শ।
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white rounded-3xl p-8 shadow-sm border border-[#B76E79]/10">
            <h2 className="text-[#B76E79] mb-4" style={{ fontSize: '1.4rem', fontWeight: 700 }}>আমাদের লক্ষ্য</h2>
            <p className="text-[#9C6E63] leading-relaxed mb-4">
              আমাদের লক্ষ্য হলো বাংলাদেশের হস্তশিল্পীদের দক্ষতাকে সারা দেশে ও বিশ্বে পরিচিত করানো। আমরা চাই প্রতিটি বাংলাদেশি নারী তার সৌন্দর্যের প্রকাশ ঘটাতে পারুক আমাদের অনন্য হস্তনির্মিত গয়না দিয়ে।
            </p>
            <ul className="space-y-2 text-[#9C6E63]">
              {['বাংলাদেশি হস্তশিল্পের প্রচার ও প্রসার', 'স্থানীয় কারিগরদের জীবিকার উন্নয়ন', 'উচ্চমানের, সাশ্রয়ী মূল্যে গয়না সরবরাহ', 'পরিবেশবান্ধব উৎপাদন পদ্ধতি অনুসরণ'].map(point => (
                <li key={point} className="flex items-start gap-2">
                  <span className="text-[#B76E79] mt-1">✦</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <div className="grid sm:grid-cols-3 gap-6">
              {[
                { num: '৫+', label: 'বছরের অভিজ্ঞতা', desc: 'বাংলাদেশি গয়না শিল্পে' },
                { num: '৫০+', label: 'দক্ষ কারিগর', desc: 'সারা বাংলাদেশ থেকে' },
                { num: '১০,০০০+', label: 'সন্তুষ্ট গ্রাহক', desc: 'এবং বাড়ছে' },
              ].map(({ num, label, desc }) => (
                <div key={label} className="bg-gradient-to-br from-[#B76E79] to-[#D4956A] rounded-3xl p-6 text-center text-white">
                  <p className="font-bold" style={{ fontSize: '2rem' }}>{num}</p>
                  <p className="font-medium">{label}</p>
                  <p className="text-white/80 text-xs mt-1">{desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-white rounded-3xl p-8 shadow-sm border border-[#B76E79]/10">
            <h2 className="text-[#B76E79] mb-4" style={{ fontSize: '1.4rem', fontWeight: 700 }}>আমাদের মান</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { title: 'গুণমান', desc: 'প্রতিটি পণ্য কঠোর মান নিয়ন্ত্রণ প্রক্রিয়ার মধ্য দিয়ে যায়।' },
                { title: 'বিশ্বাসযোগ্যতা', desc: 'গ্রাহকদের সাথে স্বচ্ছ ও সৎ ব্যবসায়িক সম্পর্ক বজায় রাখি।' },
                { title: 'উদ্ভাবন', desc: 'ঐতিহ্যকে ধরে রেখে আধুনিকতার সাথে তাল মেলাই।' },
                { title: 'সেবা', desc: 'গ্রাহকের সন্তুষ্টিই আমাদের সবচেয়ে বড় পুরস্কার।' },
              ].map(({ title, desc }) => (
                <div key={title} className="flex gap-3">
                  <div className="w-8 h-8 bg-[#FFE4EC] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-[#B76E79] text-xs">✦</span>
                  </div>
                  <div>
                    <p className="text-[#3D1F0F] font-semibold text-sm">{title}</p>
                    <p className="text-[#9C6E63] text-sm">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export function OurStoryPage() {
  return (
    <div className="min-h-screen bg-[#FFF8F3]">
      <div className="relative h-56 overflow-hidden">
        <img src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=1400&h=400&fit=crop&auto=format"
          alt="আমাদের গল্প" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#3D1F0F]/80 to-transparent flex items-end pb-8 justify-center">
          <h1 className="text-white" style={{ fontSize: '2rem', fontWeight: 700 }}>আমাদের গল্প</h1>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-12 space-y-8">
        {[
          {
            year: '২০১৯',
            title: 'স্বপ্নের শুরু',
            content: 'ঢাকার একটি ছোট ঘরে শুরু হয়েছিল অলংকার কুঞ্জের যাত্রা। প্রতিষ্ঠাতা তাসমিয়া রহমান বাংলাদেশের হস্তশিল্পের প্রতি গভীর ভালোবাসা থেকে এই উদ্যোগ নিয়েছিলেন।',
          },
          {
            year: '২০২০',
            title: 'প্রথম কারিগর দল',
            content: 'বিভিন্ন জেলা থেকে দক্ষ কারিগর জড়ো হলেন। তাদের প্রজন্মের অভিজ্ঞতা ও দক্ষতা একত্রিত হলো আমাদের প্রথম কালেকশনে।',
          },
          {
            year: '২০২১',
            title: 'অনলাইন যাত্রা',
            content: 'ফেসবুক পেজের মাধ্যমে শুরু হলো আমাদের অনলাইন বিক্রয়। প্রথম মাসেই ১০০টিরও বেশি অর্ডার পেয়ে আমরা অভিভূত হয়েছিলাম।',
          },
          {
            year: '২০২৩',
            title: 'সারা বাংলাদেশে বিস্তার',
            content: 'আমাদের ডেলিভারি নেটওয়ার্ক সারা বাংলাদেশে ছড়িয়ে পড়ল। ৬৪ জেলায় আমাদের পণ্য পৌঁছে গেল।',
          },
          {
            year: '২০২৫',
            title: 'নতুন উচ্চতায়',
            content: 'আজ আমাদের ১০,০০০ এরও বেশি সন্তুষ্ট গ্রাহক এবং ৫০০ এরও বেশি পণ্যের বিশাল কালেকশন রয়েছে। আমাদের যাত্রা চলছে...',
          },
        ].map(({ year, title, content }, i) => (
          <motion.div key={year}
            initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex gap-6">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-[#B76E79] rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                {year.slice(-2)}
              </div>
              {i < 4 && <div className="w-0.5 h-full bg-[#B76E79]/20 mt-2" />}
            </div>
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#B76E79]/10 flex-1 mb-2">
              <span className="text-[#B76E79] text-xs font-medium">{year}</span>
              <h3 className="text-[#3D1F0F] font-semibold mb-2">{title}</h3>
              <p className="text-[#9C6E63] text-sm leading-relaxed">{content}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-[#FFF8F3]">
      <div className="bg-gradient-to-r from-[#B76E79] to-[#D4956A] py-10 text-center">
        <h1 className="text-white" style={{ fontSize: '1.8rem', fontWeight: 700 }}>যোগাযোগ করুন</h1>
        <p className="text-white/80 text-sm mt-1">আমরা সাহায্য করতে সর্বদা প্রস্তুত</p>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-10">
          {/* Contact Info */}
          <div>
            <h2 className="text-[#3D1F0F] font-bold mb-6" style={{ fontSize: '1.3rem' }}>আমাদের সাথে কথা বলুন</h2>
            <div className="space-y-4 mb-8">
              {[
                { icon: Phone, title: 'ফোন ও WhatsApp', value: '০১৩৪২-৭২২৯১২', sub: 'সকাল ৯টা — রাত ৯টা' },
                { icon: Mail, title: 'ইমেইল', value: 'alankarkunja.tsr@gmail.com', sub: '২৪ ঘণ্টার মধ্যে উত্তর' },
                { icon: MapPin, title: 'ঠিকানা', value: 'বাংলাদেশ', sub: 'সারা দেশে ডেলিভারি' },
                { icon: Clock, title: 'সেবার সময়', value: 'সকাল ৯টা — রাত ৯টা', sub: 'সপ্তাহের ৭ দিন' },
              ].map(({ icon: Icon, title, value, sub }) => (
                <div key={title} className="flex gap-4 bg-white p-4 rounded-2xl shadow-sm border border-[#B76E79]/10">
                  <div className="w-10 h-10 bg-[#FFE4EC] rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon size={18} className="text-[#B76E79]" />
                  </div>
                  <div>
                    <p className="text-[#9C6E63] text-xs">{title}</p>
                    <p className="text-[#3D1F0F] font-medium text-sm">{value}</p>
                    <p className="text-[#9C6E63] text-xs">{sub}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-br from-[#B76E79] to-[#D4956A] rounded-3xl p-6 text-white">
              <h3 className="font-bold mb-3">WhatsApp-এ তাৎক্ষণিক সাড়া</h3>
              <p className="text-white/90 text-sm mb-4">দ্রুত সাহায্যের জন্য WhatsApp-এ মেসেজ করুন</p>
              <a href="https://wa.me/8801342722912?text=আমি অলংকার কুঞ্জ সম্পর্কে জানতে চাই"
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-[#B76E79] px-6 py-3 rounded-full font-medium hover:bg-white/90 transition-colors text-sm">
                WhatsApp-এ চ্যাট করুন →
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#B76E79]/10">
            {sent ? (
              <div className="text-center py-10">
                <div className="text-5xl mb-4">✅</div>
                <h3 className="text-[#3D1F0F] font-bold mb-2">ধন্যবাদ!</h3>
                <p className="text-[#9C6E63] text-sm">আপনার বার্তা সফলভাবে পাঠানো হয়েছে। আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব।</p>
              </div>
            ) : (
              <>
                <h3 className="text-[#3D1F0F] font-bold mb-5">বার্তা পাঠান</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  {[
                    { key: 'name', label: 'আপনার নাম', type: 'text', placeholder: 'পূর্ণ নাম দিন' },
                    { key: 'email', label: 'ইমেইল', type: 'email', placeholder: 'ইমেইল ঠিকানা' },
                    { key: 'phone', label: 'মোবাইল নম্বর', type: 'tel', placeholder: '01XXXXXXXXX' },
                  ].map(({ key, label, type, placeholder }) => (
                    <div key={key}>
                      <label className="block text-[#3D1F0F] text-sm mb-1.5 font-medium">{label}</label>
                      <input
                        type={type}
                        value={(form as any)[key]}
                        onChange={e => setForm({ ...form, [key]: e.target.value })}
                        placeholder={placeholder}
                        className="w-full border border-[#B76E79]/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#B76E79] bg-[#FFF8F3]"
                      />
                    </div>
                  ))}
                  <div>
                    <label className="block text-[#3D1F0F] text-sm mb-1.5 font-medium">বার্তা</label>
                    <textarea
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                      placeholder="আপনার প্রশ্ন বা মন্তব্য লিখুন..."
                      rows={4}
                      className="w-full border border-[#B76E79]/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#B76E79] bg-[#FFF8F3] resize-none"
                    />
                  </div>
                  <button type="submit"
                    className="w-full flex items-center justify-center gap-2 bg-[#B76E79] text-white py-3.5 rounded-full font-medium hover:bg-[#a05d6a] transition-colors">
                    <Send size={16} /> বার্তা পাঠান
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function BlogPage() {
  return (
    <div className="min-h-screen bg-[#FFF8F3]">
      <div className="bg-gradient-to-r from-[#B76E79] to-[#D4956A] py-10 text-center">
        <h1 className="text-white" style={{ fontSize: '1.8rem', fontWeight: 700 }}>ব্লগ ও টিপস</h1>
        <p className="text-white/80 text-sm mt-1">গয়না, ফ্যাশন ও সৌন্দর্য বিষয়ক তথ্য</p>
      </div>
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
          {blogPosts.map(post => (
            <motion.article key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl overflow-hidden shadow-sm border border-[#B76E79]/10 group">
              <div className="overflow-hidden h-48">
                <img src={post.image} alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-[#FFE4EC] text-[#B76E79] text-xs px-3 py-1 rounded-full">{post.category}</span>
                  <span className="text-[#9C6E63] text-xs">{post.readTime} পড়ার সময়</span>
                </div>
                <h2 className="text-[#3D1F0F] font-bold mb-2 leading-snug" style={{ fontSize: '1.05rem' }}>
                  {post.title}
                </h2>
                <p className="text-[#9C6E63] text-sm leading-relaxed mb-4 line-clamp-3">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 bg-[#FFE4EC] rounded-full flex items-center justify-center">
                      <span className="text-[#B76E79] text-xs">✦</span>
                    </div>
                    <div>
                      <p className="text-[#3D1F0F] text-xs font-medium">{post.author}</p>
                      <p className="text-[#9C6E63] text-xs">{post.date}</p>
                    </div>
                  </div>
                  <button className="text-[#B76E79] text-xs font-medium hover:text-[#a05d6a] transition-colors">
                    পড়ুন →
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}

export function FAQPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#FFF8F3]">
      <div className="bg-gradient-to-r from-[#B76E79] to-[#D4956A] py-10 text-center">
        <h1 className="text-white" style={{ fontSize: '1.8rem', fontWeight: 700 }}>সাধারণ জিজ্ঞাসা</h1>
        <p className="text-white/80 text-sm mt-1">আপনার প্রশ্নের উত্তর এখানে</p>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="space-y-3">
          {faqs.map(({ q, a }, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-sm border border-[#B76E79]/10 overflow-hidden">
              <button
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <span className="text-[#3D1F0F] font-medium pr-4 text-sm">{q}</span>
                {openIdx === i ? (
                  <ChevronUp size={18} className="text-[#B76E79] flex-shrink-0" />
                ) : (
                  <ChevronDown size={18} className="text-[#9C6E63] flex-shrink-0" />
                )}
              </button>
              {openIdx === i && (
                <div className="px-5 pb-5 text-[#9C6E63] text-sm leading-relaxed border-t border-[#B76E79]/10 pt-4">
                  {a}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-10 bg-gradient-to-br from-[#B76E79] to-[#D4956A] rounded-3xl p-8 text-center text-white">
          <h3 className="font-bold mb-2" style={{ fontSize: '1.2rem' }}>আরও প্রশ্ন আছে?</h3>
          <p className="text-white/90 text-sm mb-4">আমাদের সাথে সরাসরি যোগাযোগ করুন</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="https://wa.me/8801342722912" target="_blank" rel="noopener noreferrer"
              className="bg-white text-[#B76E79] px-6 py-3 rounded-full text-sm font-medium hover:bg-white/90 transition-colors">
              WhatsApp-এ জিজ্ঞেস করুন
            </a>
            <Link to="/contact"
              className="bg-white/20 text-white border border-white/30 px-6 py-3 rounded-full text-sm font-medium hover:bg-white/30 transition-colors">
              যোগাযোগ পেজ
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

