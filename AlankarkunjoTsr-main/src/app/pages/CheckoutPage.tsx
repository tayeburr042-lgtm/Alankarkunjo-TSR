import { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { Check, ChevronDown } from 'lucide-react';
import { useStore } from '../data/store';
import { districts } from '../data/products';

export function CheckoutPage() {
  const { cart, cartTotal, couponDiscount, placeOrder, isLoggedIn, user } = useStore();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    district: user?.district || '',
    upazila: '',
    address: user?.address || '',
    paymentMethod: 'bKash',
    bkashNumber: '',
    transactionId: '',
    notes: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const discount = Math.round(cartTotal * (couponDiscount / 100));
  const shipping = cartTotal >= 500 ? 0 : 60;
  const finalTotal = cartTotal - discount + shipping;

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'নাম প্রয়োজন';
    if (!form.phone.trim() || form.phone.length < 11) e.phone = 'সঠিক মোবাইল নম্বর দিন';
    if (!form.district) e.district = 'জেলা নির্বাচন করুন';
    if (!form.upazila.trim()) e.upazila = 'উপজেলা দিন';
    if (!form.address.trim()) e.address = 'সম্পূর্ণ ঠিকানা দিন';
    if (form.paymentMethod !== 'COD' && !form.bkashNumber) e.bkashNumber = 'নম্বর দিন';
    if (form.paymentMethod !== 'COD' && !form.transactionId) e.transactionId = 'ট্রানজেকশন আইডি দিন';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    const orderId = placeOrder({
      name: form.name,
      phone: form.phone,
      district: form.district,
      upazila: form.upazila,
      address: form.address,
      paymentMethod: form.paymentMethod,
    });
    navigate(`/order-success/${orderId}`);
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-[#FFF8F3] flex items-center justify-center">
        <div className="text-center">
          <p className="text-[#3D1F0F] font-semibold mb-2">কার্ট খালি!</p>
          <Link to="/products" className="text-[#B76E79]">পণ্য কিনুন</Link>
        </div>
      </div>
    );
  }

  const payment_methods = [
    { id: 'bKash', label: 'bKash', color: '#E2136E', desc: 'বিকাশ নম্বর: 01342-722912' },
    { id: 'Nagad', label: 'Nagad', color: '#F7941D', desc: 'নগদ নম্বর: 01342-722912' },
    { id: 'Rocket', label: 'Rocket', color: '#7B2C8B', desc: 'রকেট নম্বর: 01342-722912' },
    { id: 'COD', label: 'ক্যাশ অন ডেলিভারি', color: '#2D7D46', desc: 'পণ্য পেলে দিন' },
  ];

  return (
    <div className="min-h-screen bg-[#FFF8F3]">
      <div className="bg-gradient-to-r from-[#B76E79] to-[#D4956A] py-8 text-center">
        <h1 className="text-white" style={{ fontSize: '1.6rem', fontWeight: 700 }}>চেকআউট</h1>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Progress */}
        <div className="flex items-center justify-center gap-0 mb-8">
          {[1, 2, 3].map((s, i) => (
            <div key={s} className="flex items-center">
              <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                step > s ? 'bg-green-500 text-white' : step === s ? 'bg-[#B76E79] text-white' : 'bg-[#FFE4EC] text-[#9C6E63]'
              }`}>
                {step > s ? <Check size={16} /> : s}
              </div>
              {i < 2 && (
                <div className={`w-16 sm:w-24 h-0.5 transition-colors ${step > s ? 'bg-green-500' : 'bg-[#FFE4EC]'}`} />
              )}
            </div>
          ))}
        </div>
        <div className="flex justify-center gap-10 sm:gap-20 mb-8 text-xs text-[#9C6E63]">
          {['ডেলিভারি তথ্য', 'পেমেন্ট', 'নিশ্চিতকরণ'].map((label, i) => (
            <span key={label} className={step === i + 1 ? 'text-[#B76E79] font-medium' : ''}>{label}</span>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Form */}
          <div className="lg:col-span-2">
            {step === 1 && (
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#B76E79]/10">
                <h3 className="text-[#3D1F0F] font-bold mb-5">ডেলিভারি তথ্য</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[#3D1F0F] text-sm mb-1.5">পূর্ণ নাম *</label>
                    <input
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      placeholder="আপনার পূর্ণ নাম"
                      className="w-full border border-[#B76E79]/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#B76E79]"
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-[#3D1F0F] text-sm mb-1.5">মোবাইল নম্বর *</label>
                    <input
                      value={form.phone}
                      onChange={e => setForm({ ...form, phone: e.target.value })}
                      placeholder="01XXXXXXXXX"
                      className="w-full border border-[#B76E79]/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#B76E79]"
                    />
                    {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                  </div>
                  <div>
                    <label className="block text-[#3D1F0F] text-sm mb-1.5">জেলা *</label>
                    <div className="relative">
                      <select
                        value={form.district}
                        onChange={e => setForm({ ...form, district: e.target.value })}
                        className="w-full border border-[#B76E79]/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#B76E79] appearance-none bg-white"
                      >
                        <option value="">জেলা নির্বাচন করুন</option>
                        {districts.map(d => <option key={d} value={d}>{d}</option>)}
                      </select>
                      <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9C6E63] pointer-events-none" />
                    </div>
                    {errors.district && <p className="text-red-500 text-xs mt-1">{errors.district}</p>}
                  </div>
                  <div>
                    <label className="block text-[#3D1F0F] text-sm mb-1.5">উপজেলা/থানা *</label>
                    <input
                      value={form.upazila}
                      onChange={e => setForm({ ...form, upazila: e.target.value })}
                      placeholder="আপনার উপজেলা/থানা"
                      className="w-full border border-[#B76E79]/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#B76E79]"
                    />
                    {errors.upazila && <p className="text-red-500 text-xs mt-1">{errors.upazila}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[#3D1F0F] text-sm mb-1.5">সম্পূর্ণ ঠিকানা *</label>
                    <textarea
                      value={form.address}
                      onChange={e => setForm({ ...form, address: e.target.value })}
                      placeholder="বাড়ি/ফ্ল্যাট নম্বর, রাস্তার নাম, এলাকা..."
                      rows={3}
                      className="w-full border border-[#B76E79]/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#B76E79] resize-none"
                    />
                    {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[#3D1F0F] text-sm mb-1.5">বিশেষ নির্দেশনা (ঐচ্ছিক)</label>
                    <textarea
                      value={form.notes}
                      onChange={e => setForm({ ...form, notes: e.target.value })}
                      placeholder="ডেলিভারি বা অর্ডার সম্পর্কে বিশেষ কোনো নির্দেশনা..."
                      rows={2}
                      className="w-full border border-[#B76E79]/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#B76E79] resize-none"
                    />
                  </div>
                </div>
                <button onClick={() => { if (validate()) setStep(2); }}
                  className="mt-5 w-full bg-[#B76E79] text-white py-3.5 rounded-full font-medium hover:bg-[#a05d6a] transition-colors">
                  পরবর্তী ধাপ →
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#B76E79]/10">
                <h3 className="text-[#3D1F0F] font-bold mb-5">পেমেন্ট পদ্ধতি</h3>
                <div className="space-y-3 mb-5">
                  {payment_methods.map(m => (
                    <label key={m.id}
                      className={`flex items-start gap-3 p-4 rounded-xl border-2 cursor-pointer transition-colors ${
                        form.paymentMethod === m.id ? 'border-[#B76E79] bg-[#FFF0F5]' : 'border-[#B76E79]/15 hover:border-[#B76E79]/30'
                      }`}>
                      <input
                        type="radio" name="payment" value={m.id}
                        checked={form.paymentMethod === m.id}
                        onChange={() => setForm({ ...form, paymentMethod: m.id })}
                        className="mt-0.5 accent-[#B76E79]"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-[#3D1F0F]" style={{ color: m.color }}>{m.label}</span>
                        </div>
                        <p className="text-[#9C6E63] text-xs mt-0.5">{m.desc}</p>
                      </div>
                    </label>
                  ))}
                </div>

                {form.paymentMethod !== 'COD' && (
                  <div className="space-y-4 bg-[#FFF0F5] p-4 rounded-xl mb-4">
                    <p className="text-[#3D1F0F] text-sm font-medium">
                      মোট <span className="text-[#B76E79] font-bold">৳{finalTotal.toLocaleString('bn-BD')}</span> পাঠান:
                      <strong className="block text-[#B76E79]">01342-722912</strong>
                    </p>
                    <div>
                      <label className="block text-[#3D1F0F] text-sm mb-1.5">আপনার {form.paymentMethod} নম্বর *</label>
                      <input
                        value={form.bkashNumber}
                        onChange={e => setForm({ ...form, bkashNumber: e.target.value })}
                        placeholder="01XXXXXXXXX"
                        className="w-full border border-[#B76E79]/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#B76E79] bg-white"
                      />
                      {errors.bkashNumber && <p className="text-red-500 text-xs mt-1">{errors.bkashNumber}</p>}
                    </div>
                    <div>
                      <label className="block text-[#3D1F0F] text-sm mb-1.5">ট্রানজেকশন আইডি *</label>
                      <input
                        value={form.transactionId}
                        onChange={e => setForm({ ...form, transactionId: e.target.value })}
                        placeholder="ট্রানজেকশন/রেফারেন্স আইডি"
                        className="w-full border border-[#B76E79]/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#B76E79] bg-white"
                      />
                      {errors.transactionId && <p className="text-red-500 text-xs mt-1">{errors.transactionId}</p>}
                    </div>
                  </div>
                )}

                <div className="flex gap-3">
                  <button onClick={() => setStep(1)}
                    className="flex-1 py-3.5 rounded-full border-2 border-[#B76E79]/30 text-[#B76E79] font-medium hover:bg-[#FFE4EC] transition-colors">
                    ← পিছনে
                  </button>
                  <button onClick={() => setStep(3)}
                    className="flex-1 bg-[#B76E79] text-white py-3.5 rounded-full font-medium hover:bg-[#a05d6a] transition-colors">
                    নিশ্চিত করুন →
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#B76E79]/10">
                <h3 className="text-[#3D1F0F] font-bold mb-5">অর্ডার নিশ্চিতকরণ</h3>
                <div className="space-y-3 mb-5">
                  {[
                    ['নাম', form.name], ['মোবাইল', form.phone],
                    ['জেলা', form.district], ['উপজেলা', form.upazila],
                    ['ঠিকানা', form.address], ['পেমেন্ট', form.paymentMethod],
                    ['মোট', `৳${finalTotal.toLocaleString('bn-BD')}`],
                  ].map(([label, value]) => (
                    <div key={label} className="flex justify-between py-2 border-b border-[#B76E79]/10 text-sm">
                      <span className="text-[#9C6E63]">{label}:</span>
                      <span className="text-[#3D1F0F] font-medium">{value}</span>
                    </div>
                  ))}
                </div>
                <div className="bg-[#FFF0F5] p-4 rounded-xl mb-5 text-sm text-[#9C6E63]">
                  আপনার অর্ডারটি নিশ্চিত করার পর আমাদের টিম ২৪ ঘণ্টার মধ্যে আপনার সাথে যোগাযোগ করবে।
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setStep(2)}
                    className="flex-1 py-3.5 rounded-full border-2 border-[#B76E79]/30 text-[#B76E79] font-medium hover:bg-[#FFE4EC] transition-colors">
                    ← পিছনে
                  </button>
                  <button onClick={handleSubmit}
                    className="flex-1 bg-[#B76E79] text-white py-3.5 rounded-full font-medium hover:bg-[#a05d6a] transition-colors">
                    অর্ডার দিন ✓
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#B76E79]/10">
              <h3 className="text-[#3D1F0F] font-bold mb-4">অর্ডার বিবরণ</h3>
              <div className="space-y-3 mb-4 max-h-48 overflow-y-auto">
                {cart.map(item => (
                  <div key={item.product.id} className="flex gap-3">
                    <img src={item.product.images[0]} alt={item.product.name}
                      className="w-14 h-14 rounded-lg object-cover bg-[#FFF0F5]" />
                    <div className="flex-1 min-w-0">
                      <p className="text-[#3D1F0F] text-xs font-medium line-clamp-2">{item.product.name}</p>
                      <p className="text-[#9C6E63] text-xs">× {item.quantity}</p>
                      <p className="text-[#B76E79] text-xs font-medium">৳{(item.product.price * item.quantity).toLocaleString('bn-BD')}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t border-[#B76E79]/10 pt-3 space-y-2 text-sm">
                <div className="flex justify-between text-[#9C6E63]">
                  <span>সাবটোটাল</span><span>৳{cartTotal.toLocaleString('bn-BD')}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>ছাড়</span><span>-৳{discount.toLocaleString('bn-BD')}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#9C6E63]">
                  <span>ডেলিভারি</span><span>{shipping === 0 ? 'ফ্রি' : `৳${shipping}`}</span>
                </div>
                <div className="flex justify-between font-bold text-[#3D1F0F] border-t border-[#B76E79]/10 pt-2">
                  <span>মোট</span>
                  <span className="text-[#B76E79]">৳{finalTotal.toLocaleString('bn-BD')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
