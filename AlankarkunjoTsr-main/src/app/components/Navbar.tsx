import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router';
import { ShoppingCart, Heart, User, Search, Menu, X, ChevronDown, Phone } from 'lucide-react';
import { useStore } from '../data/store';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const { cartCount, wishlist, isLoggedIn, user } = useStore();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  const categories = [
    { label: 'হস্তনির্মিত চুড়ি', path: '/products?cat=handmade-churi' },
    { label: 'পাথরের চুড়ি', path: '/products?cat=stone-churi' },
    { label: 'বিয়ের চুড়ি', path: '/products?cat=bridal-churi' },
    { label: 'কাঁচের চুড়ি', path: '/products?cat=glass-churi' },
    { label: 'ধাতব চুড়ি', path: '/products?cat=metal-churi' },
    { label: 'মুক্তার চুড়ি', path: '/products?cat=pearl-churi' },
    { label: 'ঈদ কালেকশন', path: '/products?cat=eid' },
    { label: 'পূজা কালেকশন', path: '/products?cat=puja' },
    { label: 'বিবাহ কালেকশন', path: '/products?cat=wedding' },
    { label: 'সীমিত সংস্করণ', path: '/products?cat=limited' },
  ];

  return (
    <>
      {/* Top Bar */}
      <div className="bg-[#B76E79] text-white text-sm py-1.5 px-4 text-center hidden md:block">
        <span>✨ বিশেষ অফার: ৳৫০০ এর উপরে অর্ডারে ফ্রি শিপিং | কোড: <strong>TSR10</strong> — ১০% ছাড় পান!</span>
      </div>

      {/* Main Navbar */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg shadow-[#B76E79]/10'
          : 'bg-white/98 backdrop-blur-sm shadow-sm'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 md:h-18">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#B76E79] to-[#D4956A] flex items-center justify-center shadow-md">
                <span className="text-white text-lg">অ</span>
              </div>
              <div className="hidden sm:block">
                <div className="text-[#B76E79] font-bold leading-tight" style={{ fontSize: '1.1rem' }}>
                  অলংকার কুঞ্জ
                </div>
                <div className="text-[#D4956A] leading-tight" style={{ fontSize: '0.75rem' }}>
                  TSR — হাতে গড়া সৌন্দর্য
                </div>
              </div>
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center gap-6">
              <Link to="/" className="text-[#3D1F0F] hover:text-[#B76E79] transition-colors font-medium">হোম</Link>

              <div className="relative" onMouseEnter={() => setCatOpen(true)} onMouseLeave={() => setCatOpen(false)}>
                <button className="flex items-center gap-1 text-[#3D1F0F] hover:text-[#B76E79] transition-colors font-medium">
                  কালেকশন <ChevronDown size={16} className={`transition-transform ${catOpen ? 'rotate-180' : ''}`} />
                </button>
                {catOpen && (
                  <div className="absolute top-full left-0 bg-white shadow-xl rounded-2xl p-4 w-64 grid grid-cols-1 gap-1 border border-[#B76E79]/10 mt-1">
                    {categories.map(cat => (
                      <Link key={cat.path} to={cat.path}
                        className="text-[#3D1F0F] hover:text-[#B76E79] hover:bg-[#FFE4EC] px-3 py-2 rounded-lg text-sm transition-colors">
                        {cat.label}
                      </Link>
                    ))}
                    <div className="border-t border-[#B76E79]/10 mt-1 pt-1">
                      <Link to="/products" className="text-[#B76E79] font-medium px-3 py-2 block text-sm hover:bg-[#FFE4EC] rounded-lg">
                        সব পণ্য দেখুন →
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              <Link to="/products?cat=new-arrival" className="text-[#3D1F0F] hover:text-[#B76E79] transition-colors font-medium">নতুন পণ্য</Link>
              <Link to="/products?cat=best-seller" className="text-[#3D1F0F] hover:text-[#B76E79] transition-colors font-medium">বেস্ট সেলার</Link>
              <Link to="/blog" className="text-[#3D1F0F] hover:text-[#B76E79] transition-colors font-medium">ব্লগ</Link>
              <Link to="/about" className="text-[#3D1F0F] hover:text-[#B76E79] transition-colors font-medium">আমাদের সম্পর্কে</Link>
              <Link to="/contact" className="text-[#3D1F0F] hover:text-[#B76E79] transition-colors font-medium">যোগাযোগ</Link>
            </div>

            {/* Right Icons */}
            <div className="flex items-center gap-2 sm:gap-3">
              <button onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 text-[#3D1F0F] hover:text-[#B76E79] hover:bg-[#FFE4EC] rounded-full transition-colors">
                <Search size={20} />
              </button>

              <Link to="/wishlist" className="p-2 text-[#3D1F0F] hover:text-[#B76E79] hover:bg-[#FFE4EC] rounded-full transition-colors relative">
                <Heart size={20} />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#B76E79] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              <Link to="/cart" className="p-2 text-[#3D1F0F] hover:text-[#B76E79] hover:bg-[#FFE4EC] rounded-full transition-colors relative">
                <ShoppingCart size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#B76E79] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>

              <Link to={isLoggedIn ? '/dashboard' : '/login'}
                className="hidden sm:flex items-center gap-1.5 bg-[#B76E79] text-white px-4 py-2 rounded-full hover:bg-[#a05d6a] transition-colors text-sm">
                <User size={16} />
                <span>{isLoggedIn ? user?.name?.split(' ')[0] : 'লগইন'}</span>
              </Link>

              <button onClick={() => setMenuOpen(!menuOpen)}
                className="lg:hidden p-2 text-[#3D1F0F] hover:text-[#B76E79] hover:bg-[#FFE4EC] rounded-full transition-colors">
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>

          {/* Search Bar */}
          {searchOpen && (
            <div className="pb-3 animate-in slide-in-from-top-2">
              <form onSubmit={handleSearch} className="flex gap-2">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="চুড়ি, গয়না বা ক্যাটাগরি খুঁজুন..."
                  className="flex-1 border border-[#B76E79]/30 rounded-full px-5 py-2.5 text-sm focus:outline-none focus:border-[#B76E79] bg-[#FFF8F3]"
                  autoFocus
                />
                <button type="submit"
                  className="bg-[#B76E79] text-white px-6 py-2.5 rounded-full text-sm hover:bg-[#a05d6a] transition-colors">
                  খুঁজুন
                </button>
              </form>
            </div>
          )}
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="lg:hidden bg-white border-t border-[#B76E79]/10 animate-in slide-in-from-top-2">
            <div className="px-4 py-4 space-y-1 max-h-[80vh] overflow-y-auto">
              <Link to="/" className="block py-2.5 px-3 text-[#3D1F0F] hover:text-[#B76E79] hover:bg-[#FFE4EC] rounded-lg font-medium">হোম</Link>
              <Link to="/products" className="block py-2.5 px-3 text-[#3D1F0F] hover:text-[#B76E79] hover:bg-[#FFE4EC] rounded-lg font-medium">সব পণ্য</Link>
              {categories.map(cat => (
                <Link key={cat.path} to={cat.path}
                  className="block py-2 px-5 text-sm text-[#9C6E63] hover:text-[#B76E79] hover:bg-[#FFE4EC] rounded-lg">
                  {cat.label}
                </Link>
              ))}
              <Link to="/blog" className="block py-2.5 px-3 text-[#3D1F0F] hover:text-[#B76E79] hover:bg-[#FFE4EC] rounded-lg font-medium">ব্লগ</Link>
              <Link to="/about" className="block py-2.5 px-3 text-[#3D1F0F] hover:text-[#B76E79] hover:bg-[#FFE4EC] rounded-lg font-medium">আমাদের সম্পর্কে</Link>
              <Link to="/contact" className="block py-2.5 px-3 text-[#3D1F0F] hover:text-[#B76E79] hover:bg-[#FFE4EC] rounded-lg font-medium">যোগাযোগ</Link>
              <div className="pt-2 border-t border-[#B76E79]/10">
                <Link to={isLoggedIn ? '/dashboard' : '/login'}
                  className="flex items-center gap-2 py-2.5 px-3 text-[#B76E79] font-medium">
                  <User size={18} />
                  {isLoggedIn ? `${user?.name} (ড্যাশবোর্ড)` : 'লগইন / রেজিস্ট্রেশন'}
                </Link>
              </div>
              <a href="tel:+8801342722912"
                className="flex items-center gap-2 py-2.5 px-3 text-[#3D1F0F] text-sm">
                <Phone size={16} className="text-[#B76E79]" />
                ০১৩৪২-৭২২৯১২
              </a>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
