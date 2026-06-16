import { Link } from 'react-router';
import { Phone, Mail, MapPin, Facebook, Instagram, MessageCircle } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#3D1F0F] text-white">
      {/* Newsletter */}
      <div className="bg-gradient-to-r from-[#B76E79] to-[#D4956A] py-10">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-white mb-2" style={{ fontSize: '1.5rem', fontWeight: 600 }}>
            এক্সক্লুসিভ অফার পেতে সাবস্ক্রাইব করুন
          </h3>
          <p className="text-white/90 mb-6 text-sm">প্রথম অর্ডারে ৫% বাড়তি ছাড় এবং নতুন কালেকশনের আপডেট পান</p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={e => e.preventDefault()}>
            <input
              type="email"
              placeholder="আপনার ইমেইল ঠিকানা দিন"
              className="flex-1 px-5 py-3 rounded-full text-[#3D1F0F] focus:outline-none text-sm"
            />
            <button type="submit"
              className="bg-[#3D1F0F] text-white px-8 py-3 rounded-full hover:bg-[#2a1508] transition-colors text-sm font-medium whitespace-nowrap">
              সাবস্ক্রাইব
            </button>
          </form>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#B76E79] to-[#D4956A] flex items-center justify-center">
                <span className="text-white text-lg">অ</span>
              </div>
              <div>
                <div className="text-[#D4956A] font-bold" style={{ fontSize: '1.1rem' }}>অলংকার কুঞ্জ</div>
                <div className="text-[#B76E79]" style={{ fontSize: '0.75rem' }}>TSR</div>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-4">
              "হাতে গড়া সৌন্দর্যের অনন্য ঠিকানা" — বাংলাদেশের প্রিমিয়াম হস্তনির্মিত চুড়ি ও গয়নার ব্র্যান্ড। আমাদের প্রতিটি পণ্য ভালোবাসা ও যত্ন দিয়ে তৈরি।
            </p>
            <div className="flex gap-3">
              <a href="https://www.facebook.com/profile.php?id=61577340873238" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 bg-[#B76E79]/20 hover:bg-[#B76E79] rounded-full flex items-center justify-center transition-colors">
                <Facebook size={16} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 bg-[#B76E79]/20 hover:bg-[#B76E79] rounded-full flex items-center justify-center transition-colors">
                <Instagram size={16} />
              </a>
              <a href="https://wa.me/8801342722912" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 bg-[#B76E79]/20 hover:bg-[#B76E79] rounded-full flex items-center justify-center transition-colors">
                <MessageCircle size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[#D4956A] font-semibold mb-4">দ্রুত লিংক</h4>
            <ul className="space-y-2 text-sm text-white/70">
              {[
                ['হোম', '/'], ['আমাদের সম্পর্কে', '/about'], ['আমাদের গল্প', '/our-story'],
                ['নতুন পণ্য', '/products?cat=new-arrival'], ['বেস্ট সেলার', '/products?cat=best-seller'],
                ['ব্লগ', '/blog'], ['গ্যালারি', '/gallery'], ['যোগাযোগ', '/contact'],
              ].map(([label, path]) => (
                <li key={path}>
                  <Link to={path} className="hover:text-[#D4956A] transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-[#D4956A] font-semibold mb-4">কালেকশন</h4>
            <ul className="space-y-2 text-sm text-white/70">
              {[
                ['হস্তনির্মিত চুড়ি', '/products?cat=handmade-churi'],
                ['পাথরের চুড়ি', '/products?cat=stone-churi'],
                ['বিয়ের চুড়ি', '/products?cat=bridal-churi'],
                ['কাঁচের চুড়ি', '/products?cat=glass-churi'],
                ['ধাতব চুড়ি', '/products?cat=metal-churi'],
                ['মুক্তার চুড়ি', '/products?cat=pearl-churi'],
                ['ঈদ কালেকশন', '/products?cat=eid'],
                ['পূজা কালেকশন', '/products?cat=puja'],
              ].map(([label, path]) => (
                <li key={path}>
                  <Link to={path} className="hover:text-[#D4956A] transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Policy */}
          <div>
            <h4 className="text-[#D4956A] font-semibold mb-4">যোগাযোগ</h4>
            <ul className="space-y-3 text-sm text-white/70 mb-6">
              <li className="flex items-start gap-2">
                <Phone size={15} className="text-[#B76E79] mt-0.5 flex-shrink-0" />
                <div>
                  <div>০১৩৪২-৭২২৯১২</div>
                  <div className="text-xs">সকাল ৯টা — রাত ৯টা</div>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Mail size={15} className="text-[#B76E79] mt-0.5 flex-shrink-0" />
                <span>alankarkunja.tsr@gmail.com</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={15} className="text-[#B76E79] mt-0.5 flex-shrink-0" />
                <span>বাংলাদেশ — সারা দেশে ডেলিভারি</span>
              </li>
            </ul>

            <h4 className="text-[#D4956A] font-semibold mb-3">পলিসি</h4>
            <ul className="space-y-1.5 text-sm text-white/70">
              {[
                ['গোপনীয়তা নীতি', '/privacy-policy'],
                ['শর্তাবলী', '/terms'],
                ['রিটার্ন পলিসি', '/return-policy'],
                ['শিপিং পলিসি', '/shipping-policy'],
                ['FAQ', '/faq'],
              ].map(([label, path]) => (
                <li key={path}>
                  <Link to={path} className="hover:text-[#D4956A] transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="border-t border-white/10 mt-10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <p className="text-white/50 text-sm mb-3">পেমেন্ট পদ্ধতি:</p>
              <div className="flex gap-3 flex-wrap">
                {['bKash', 'Nagad', 'Rocket', 'ক্যাশ অন ডেলিভারি'].map(method => (
                  <span key={method}
                    className="bg-white/10 text-white/80 text-xs px-3 py-1.5 rounded-lg border border-white/10">
                    {method}
                  </span>
                ))}
              </div>
            </div>
            <div className="text-center md:text-right">
              <p className="text-white/40 text-xs">
                © ২০২৫ অলংকার কুঞ্জ - TSR। সর্বস্বত্ব সংরক্ষিত।
              </p>
              <p className="text-white/30 text-xs mt-1">
                ডিজাইন ও ডেভেলপমেন্ট: TSR Team
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* WhatsApp Float Button */}
      <a
        href="https://wa.me/8801342722912?text=আসসালামুয়ালাইকুম! অলংকার কুঞ্জ - TSR থেকে কেনাকাটা করতে চাই।"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-2xl flex items-center justify-center transition-all hover:scale-110"
        title="WhatsApp-এ চ্যাট করুন"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
      </a>

      {/* Messenger Float Button */}
      <a
        href="https://www.facebook.com/profile.php?id=61577340873238"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-24 right-6 z-50 w-12 h-12 bg-[#0084ff] hover:bg-[#006fd6] text-white rounded-full shadow-2xl flex items-center justify-center transition-all hover:scale-110"
        title="Facebook Messenger"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
          <path d="M12 0C5.373 0 0 4.974 0 11.111c0 3.498 1.744 6.614 4.469 8.651V24l4.088-2.242c1.092.3 2.246.464 3.443.464 6.627 0 12-4.975 12-11.111S18.627 0 12 0zm1.191 14.963l-3.055-3.26-5.963 3.26L10.732 8l3.131 3.26 5.887-3.26-6.559 6.963z"/>
        </svg>
      </a>
    </footer>
  );
}
