import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router';
import { SlidersHorizontal, Grid, List, Search, X, ChevronDown } from 'lucide-react';
import { products, categories } from '../data/products';
import { ProductCard } from '../components/ProductCard';

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [priceRange, setPriceRange] = useState([0, 3000]);
  const [sortBy, setSortBy] = useState('default');
  const [localSearch, setLocalSearch] = useState(searchParams.get('search') || '');

  const selectedCat = searchParams.get('cat') || '';

  const filtered = useMemo(() => {
    let list = [...products];
    if (selectedCat) list = list.filter(p => p.category === selectedCat);
    if (localSearch) list = list.filter(p =>
      p.name.toLowerCase().includes(localSearch.toLowerCase()) ||
      p.tags.some(t => t.toLowerCase().includes(localSearch.toLowerCase()))
    );
    list = list.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
    if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating') list.sort((a, b) => b.rating - a.rating);
    else if (sortBy === 'new') list = list.filter(p => p.isNew).concat(list.filter(p => !p.isNew));
    return list;
  }, [selectedCat, localSearch, priceRange, sortBy]);

  const catName = selectedCat ? categories.find(c => c.id === selectedCat)?.name : 'সব পণ্য';

  return (
    <div className="min-h-screen bg-[#FFF8F3]">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-[#B76E79] to-[#D4956A] py-10 text-center">
        <h1 className="text-white mb-1" style={{ fontSize: '1.8rem', fontWeight: 700 }}>{catName}</h1>
        <p className="text-white/80 text-sm">{filtered.length}টি পণ্য পাওয়া গেছে</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Search & Sort Bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="flex-1 relative">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9C6E63]" />
            <input
              value={localSearch}
              onChange={e => setLocalSearch(e.target.value)}
              placeholder="পণ্য খুঁজুন..."
              className="w-full pl-10 pr-4 py-3 border border-[#B76E79]/20 rounded-xl bg-white focus:outline-none focus:border-[#B76E79] text-sm"
            />
            {localSearch && (
              <button onClick={() => setLocalSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2">
                <X size={14} className="text-[#9C6E63]" />
              </button>
            )}
          </div>
          <div className="flex gap-2">
            <div className="relative">
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
                className="appearance-none pl-4 pr-10 py-3 border border-[#B76E79]/20 rounded-xl bg-white focus:outline-none focus:border-[#B76E79] text-sm text-[#3D1F0F] cursor-pointer"
              >
                <option value="default">ডিফল্ট সাজানো</option>
                <option value="price-asc">দাম: কম থেকে বেশি</option>
                <option value="price-desc">দাম: বেশি থেকে কম</option>
                <option value="rating">রেটিং অনুযায়ী</option>
                <option value="new">নতুন আগে</option>
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9C6E63] pointer-events-none" />
            </div>
            <button onClick={() => setFiltersOpen(!filtersOpen)}
              className="flex items-center gap-2 px-4 py-3 border border-[#B76E79]/20 rounded-xl bg-white hover:bg-[#FFE4EC] text-sm text-[#3D1F0F] transition-colors">
              <SlidersHorizontal size={16} className="text-[#B76E79]" />
              ফিল্টার
            </button>
            <button onClick={() => setView(v => v === 'grid' ? 'list' : 'grid')}
              className="p-3 border border-[#B76E79]/20 rounded-xl bg-white hover:bg-[#FFE4EC] transition-colors">
              {view === 'grid' ? <List size={18} className="text-[#B76E79]" /> : <Grid size={18} className="text-[#B76E79]" />}
            </button>
          </div>
        </div>

        <div className="flex gap-6">
          {/* Sidebar Filter */}
          <aside className={`${filtersOpen ? 'block' : 'hidden'} lg:block w-64 flex-shrink-0`}>
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#B76E79]/10 sticky top-24">
              <h3 className="text-[#3D1F0F] font-semibold mb-4">ক্যাটাগরি</h3>
              <div className="space-y-1 mb-6">
                <button
                  onClick={() => setSearchParams({})}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${!selectedCat ? 'bg-[#FFE4EC] text-[#B76E79] font-medium' : 'text-[#3D1F0F] hover:bg-[#FFF0F5]'}`}
                >
                  সব পণ্য ({products.length})
                </button>
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setSearchParams({ cat: cat.id })}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${selectedCat === cat.id ? 'bg-[#FFE4EC] text-[#B76E79] font-medium' : 'text-[#3D1F0F] hover:bg-[#FFF0F5]'}`}
                  >
                    {cat.icon} {cat.name} ({cat.count})
                  </button>
                ))}
              </div>

              <h3 className="text-[#3D1F0F] font-semibold mb-3">দামের পরিসীমা</h3>
              <div className="space-y-2">
                <input
                  type="range"
                  min={0} max={3000}
                  value={priceRange[1]}
                  onChange={e => setPriceRange([priceRange[0], +e.target.value])}
                  className="w-full accent-[#B76E79]"
                />
                <div className="flex justify-between text-xs text-[#9C6E63]">
                  <span>৳{priceRange[0]}</span>
                  <span>৳{priceRange[1]}</span>
                </div>
              </div>

              <div className="mt-4">
                <h3 className="text-[#3D1F0F] font-semibold mb-3">বিশেষ ফিল্টার</h3>
                <div className="space-y-2">
                  {[
                    { label: 'নতুন পণ্য', key: 'new-arrival' },
                    { label: 'বেস্ট সেলার', key: 'best-seller' },
                    { label: 'সীমিত সংস্করণ', key: 'limited' },
                  ].map(({ label, key }) => (
                    <button key={key}
                      onClick={() => setSearchParams({ cat: key })}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${selectedCat === key ? 'bg-[#FFE4EC] text-[#B76E79] font-medium' : 'text-[#3D1F0F] hover:bg-[#FFF0F5]'}`}>
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-[#3D1F0F] font-semibold mb-2">কোনো পণ্য পাওয়া যায়নি</h3>
                <p className="text-[#9C6E63] text-sm">ভিন্ন কীওয়ার্ড বা ক্যাটাগরি ব্যবহার করুন</p>
              </div>
            ) : (
              <div className={`grid gap-4 md:gap-5 ${
                view === 'grid'
                  ? 'grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3'
                  : 'grid-cols-1'
              }`}>
                {filtered.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
