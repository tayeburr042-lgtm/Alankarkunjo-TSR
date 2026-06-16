import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Package, Heart, User, LogOut, ShoppingBag, MapPin, Phone, Mail, ChevronRight } from 'lucide-react';
import { useStore } from '../data/store';
import { ProductCard } from '../components/ProductCard';

const STATUS_COLORS: Record<string, string> = {
  'অপেক্ষায়': 'bg-yellow-100 text-yellow-700',
  'প্রক্রিয়াধীন': 'bg-blue-100 text-blue-700',
  'শিপড': 'bg-purple-100 text-purple-700',
  'ডেলিভারড': 'bg-green-100 text-green-700',
  'বাতিল': 'bg-red-100 text-red-700',
};

export function DashboardPage() {
  const { user, wishlist, isLoggedIn, logout } = useStore();
  const [tab, setTab] = useState<'orders' | 'wishlist' | 'profile'>('orders');
  const navigate = useNavigate();

  if (!isLoggedIn) {
    navigate('/login');
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const tabs = [
    { key: 'orders', label: 'অর্ডার', icon: Package },
    { key: 'wishlist', label: 'উইশলিস্ট', icon: Heart },
    { key: 'profile', label: 'প্রোফাইল', icon: User },
  ];

  return (
    <div className="min-h-screen bg-[#FFF8F3]">
      <div className="bg-gradient-to-r from-[#B76E79] to-[#D4956A] py-10">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
              <User size={28} className="text-white" />
            </div>
            <div>
              <h1 className="text-white font-bold" style={{ fontSize: '1.4rem' }}>স্বাগতম, {user?.name}!</h1>
              <p className="text-white/80 text-sm">{user?.email}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { icon: Package, label: 'মোট অর্ডার', value: user?.orders.length || 0 },
            { icon: Heart, label: 'উইশলিস্ট', value: wishlist.length },
            { icon: ShoppingBag, label: 'ডেলিভারড', value: user?.orders.filter(o => o.status === 'ডেলিভারড').length || 0 },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="bg-white rounded-2xl p-4 shadow-sm border border-[#B76E79]/10 text-center">
              <Icon size={22} className="text-[#B76E79] mx-auto mb-2" />
              <p className="text-[#3D1F0F] font-bold" style={{ fontSize: '1.4rem' }}>{value}</p>
              <p className="text-[#9C6E63] text-xs">{label}</p>
            </div>
          ))}
        </div>

        <div className="flex gap-6">
          {/* Sidebar */}
          <aside className="hidden md:block w-56 flex-shrink-0">
            <div className="bg-white rounded-2xl p-3 shadow-sm border border-[#B76E79]/10">
              {tabs.map(({ key, label, icon: Icon }) => (
                <button key={key}
                  onClick={() => setTab(key as typeof tab)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-colors mb-1 ${
                    tab === key ? 'bg-[#FFE4EC] text-[#B76E79] font-medium' : 'text-[#3D1F0F] hover:bg-[#FFF0F5]'
                  }`}>
                  <Icon size={16} />
                  {label}
                </button>
              ))}
              <button onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-red-500 hover:bg-red-50 transition-colors mt-2">
                <LogOut size={16} />
                লগআউট
              </button>
            </div>
          </aside>

          {/* Mobile Tab Bar */}
          <div className="md:hidden w-full mb-4">
            <div className="flex bg-white rounded-xl border border-[#B76E79]/10 p-1">
              {tabs.map(({ key, label, icon: Icon }) => (
                <button key={key}
                  onClick={() => setTab(key as typeof tab)}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs transition-colors ${
                    tab === key ? 'bg-[#FFE4EC] text-[#B76E79] font-medium' : 'text-[#9C6E63]'
                  }`}>
                  <Icon size={14} />
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            {tab === 'orders' && (
              <div className="space-y-4">
                <h2 className="text-[#3D1F0F] font-bold">আমার অর্ডার</h2>
                {user?.orders.length === 0 && (
                  <div className="bg-white rounded-2xl p-8 text-center border border-[#B76E79]/10">
                    <Package size={40} className="text-[#B76E79]/30 mx-auto mb-3" />
                    <p className="text-[#3D1F0F] font-medium mb-2">কোনো অর্ডার নেই</p>
                    <Link to="/products" className="text-[#B76E79] text-sm">কেনাকাটা শুরু করুন →</Link>
                  </div>
                )}
                {user?.orders.map(order => (
                  <div key={order.id} className="bg-white rounded-2xl p-5 shadow-sm border border-[#B76E79]/10">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <p className="text-[#3D1F0F] font-semibold text-sm">{order.id}</p>
                        <p className="text-[#9C6E63] text-xs">{order.date}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`text-xs px-3 py-1 rounded-full ${STATUS_COLORS[order.status]}`}>
                          {order.status}
                        </span>
                        <span className="text-[#B76E79] font-bold text-sm">৳{order.total.toLocaleString('bn-BD')}</span>
                      </div>
                    </div>
                    <div className="text-xs text-[#9C6E63] flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <MapPin size={11} /> {order.district}, {order.upazila}
                      </span>
                      <span>{order.paymentMethod}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === 'wishlist' && (
              <div>
                <h2 className="text-[#3D1F0F] font-bold mb-4">উইশলিস্ট ({wishlist.length})</h2>
                {wishlist.length === 0 ? (
                  <div className="bg-white rounded-2xl p-8 text-center border border-[#B76E79]/10">
                    <Heart size={40} className="text-[#B76E79]/30 mx-auto mb-3" />
                    <p className="text-[#3D1F0F] font-medium mb-2">উইশলিস্ট খালি</p>
                    <Link to="/products" className="text-[#B76E79] text-sm">পণ্য দেখুন →</Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {wishlist.map(p => <ProductCard key={p.id} product={p} />)}
                  </div>
                )}
              </div>
            )}

            {tab === 'profile' && (
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#B76E79]/10">
                <h2 className="text-[#3D1F0F] font-bold mb-5">প্রোফাইল তথ্য</h2>
                <div className="space-y-4">
                  {[
                    { icon: User, label: 'নাম', value: user?.name },
                    { icon: Mail, label: 'ইমেইল', value: user?.email },
                    { icon: Phone, label: 'মোবাইল', value: user?.phone || 'যোগ করা হয়নি' },
                    { icon: MapPin, label: 'জেলা', value: user?.district || 'যোগ করা হয়নি' },
                    { icon: MapPin, label: 'ঠিকানা', value: user?.address || 'যোগ করা হয়নি' },
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex items-center gap-3 p-4 bg-[#FFF8F3] rounded-xl">
                      <Icon size={16} className="text-[#B76E79] flex-shrink-0" />
                      <div className="flex-1">
                        <p className="text-[#9C6E63] text-xs">{label}</p>
                        <p className="text-[#3D1F0F] text-sm font-medium">{value}</p>
                      </div>
                      <ChevronRight size={14} className="text-[#9C6E63]" />
                    </div>
                  ))}
                </div>
                <button onClick={handleLogout}
                  className="mt-6 w-full flex items-center justify-center gap-2 py-3 rounded-full border-2 border-red-200 text-red-500 hover:bg-red-50 transition-colors text-sm">
                  <LogOut size={16} /> লগআউট করুন
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function OrderSuccessPage() {
  const { user } = useStore();

  return (
    <div className="min-h-screen bg-[#FFF8F3] flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full text-center">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-12 h-12 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-[#3D1F0F] mb-2" style={{ fontSize: '1.6rem', fontWeight: 700 }}>
          অর্ডার সফল হয়েছে! 🎉
        </h1>
        <p className="text-[#9C6E63] mb-6 leading-relaxed">
          আপনার অর্ডারটি সফলভাবে গ্রহণ করা হয়েছে। আমাদের টিম শীঘ্রই আপনার সাথে যোগাযোগ করবে।
        </p>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#B76E79]/10 mb-6">
          <p className="text-[#9C6E63] text-sm mb-1">অর্ডার আইডি</p>
          <p className="text-[#B76E79] font-bold" style={{ fontSize: '1.2rem' }}>
            {user?.orders[0]?.id || 'ORD-XXXXXX'}
          </p>
          <div className="mt-3 pt-3 border-t border-[#B76E79]/10 text-sm text-[#9C6E63]">
            <p>📦 ঢাকায় ১-২ দিন, বাইরে ৩-৫ দিনে ডেলিভারি</p>
            <p className="mt-1">📞 যোগাযোগ: ০১৩৪২-৭২২৯১২</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <Link to="/dashboard"
            className="flex-1 bg-[#B76E79] text-white py-3 rounded-full text-sm font-medium hover:bg-[#a05d6a] transition-colors">
            অর্ডার ট্র্যাক করুন
          </Link>
          <Link to="/products"
            className="flex-1 border-2 border-[#B76E79] text-[#B76E79] py-3 rounded-full text-sm font-medium hover:bg-[#FFE4EC] transition-colors">
            আরও কেনাকাটা
          </Link>
        </div>
      </div>
    </div>
  );
}
