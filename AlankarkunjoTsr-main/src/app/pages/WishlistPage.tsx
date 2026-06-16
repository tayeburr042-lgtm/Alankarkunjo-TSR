import { Link } from 'react-router';
import { Heart } from 'lucide-react';
import { useStore } from '../data/store';
import { ProductCard } from '../components/ProductCard';

export function WishlistPage() {
  const { wishlist } = useStore();

  return (
    <div className="min-h-screen bg-[#FFF8F3]">
      <div className="bg-gradient-to-r from-[#B76E79] to-[#D4956A] py-10 text-center">
        <h1 className="text-white" style={{ fontSize: '1.8rem', fontWeight: 700 }}>উইশলিস্ট</h1>
        <p className="text-white/80 text-sm mt-1">{wishlist.length}টি পণ্য সংরক্ষিত</p>
      </div>
      <div className="max-w-6xl mx-auto px-4 py-12">
        {wishlist.length === 0 ? (
          <div className="text-center py-20">
            <Heart size={64} className="text-[#B76E79]/30 mx-auto mb-4" />
            <p className="text-[#3D1F0F] font-semibold mb-2">উইশলিস্ট খালি</p>
            <p className="text-[#9C6E63] text-sm mb-6">পছন্দের পণ্যে হার্ট আইকনে ক্লিক করে সংরক্ষণ করুন</p>
            <Link to="/products"
              className="inline-flex items-center gap-2 bg-[#B76E79] text-white px-8 py-3 rounded-full text-sm hover:bg-[#a05d6a] transition-colors">
              পণ্য দেখুন
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {wishlist.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  );
}
