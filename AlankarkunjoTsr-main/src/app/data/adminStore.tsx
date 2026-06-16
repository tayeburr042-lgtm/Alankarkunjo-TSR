import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface AdminCredentials {
  username: string;
  password: string;
  displayName: string;
  email: string;
  mustChangePassword: boolean;
  lastLogin: string;
}

export interface SiteSettings {
  siteName: string;
  tagline: string;
  logo: string;
  favicon: string;
  primaryColor: string;
  accentColor: string;
  footerText: string;
  metaDescription: string;
}

export interface SocialSettings {
  facebookUrl: string;
  instagramUrl: string;
  whatsappNumber: string;
  messengerUrl: string;
  youtubeUrl: string;
}

export interface PaymentSettings {
  bkashNumber: string;
  nagadNumber: string;
  rocketNumber: string;
  codEnabled: boolean;
  bkashEnabled: boolean;
  nagadEnabled: boolean;
  rocketEnabled: boolean;
}

export interface ShippingSettings {
  dhakaCityCharge: number;
  outsideDhakaCharge: number;
  freeShippingThreshold: number;
  freeShippingEnabled: boolean;
}

export interface BannerSlide {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  description: string;
  buttonText: string;
  buttonLink: string;
  badge: string;
  active: boolean;
}

export interface ContentPages {
  aboutUs: string;
  ourStory: string;
  brandMission: string;
  privacyPolicy: string;
  termsConditions: string;
  returnPolicy: string;
  shippingPolicy: string;
  contactEmail: string;
  contactPhone: string;
  contactAddress: string;
  businessHours: string;
}

export interface AdminFAQItem {
  id: string;
  question: string;
  answer: string;
  active: boolean;
}

export interface AdminProduct {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice: number;
  discount: number;
  stock: number;
  images: string[];
  description: string;
  tags: string[];
  isNew: boolean;
  isBestSeller: boolean;
  isFeatured: boolean;
  isLimited: boolean;
  colors: string[];
  sizes: string[];
  material: string;
  weight: string;
  active: boolean;
  createdAt: string;
}

export interface AdminCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
  active: boolean;
  order: number;
}

export interface AdminOrder {
  id: string;
  date: string;
  customerName: string;
  customerPhone: string;
  district: string;
  upazila: string;
  address: string;
  items: { name: string; qty: number; price: number }[];
  total: number;
  paymentMethod: string;
  status: 'অপেক্ষায়' | 'প্রক্রিয়াধীন' | 'শিপড' | 'ডেলিভারড' | 'বাতিল';
  notes: string;
}

export interface AdminCustomer {
  id: string;
  name: string;
  phone: string;
  email: string;
  district: string;
  address: string;
  totalOrders: number;
  totalSpent: number;
  joinDate: string;
}

export interface HomepageSettings {
  featuredProductIds: string[];
  newArrivalIds: string[];
  bestSellerIds: string[];
  showNewArrivalSection: boolean;
  showBestSellerSection: boolean;
  showTestimonialsSection: boolean;
  showInstagramSection: boolean;
  showNewsletterSection: boolean;
  announcementBar: string;
  announcementBarEnabled: boolean;
}

interface AdminContextType {
  isAdminLoggedIn: boolean;
  adminCredentials: AdminCredentials;
  siteSettings: SiteSettings;
  socialSettings: SocialSettings;
  paymentSettings: PaymentSettings;
  shippingSettings: ShippingSettings;
  bannerSlides: BannerSlide[];
  contentPages: ContentPages;
  faqItems: AdminFAQItem[];
  products: AdminProduct[];
  categories: AdminCategory[];
  orders: AdminOrder[];
  customers: AdminCustomer[];
  homepageSettings: HomepageSettings;
  mediaLibrary: string[];
  adminLogin: (username: string, password: string) => { success: boolean; error?: string };
  adminLogout: () => void;
  changePassword: (oldPass: string, newPass: string) => boolean;
  updateSiteSettings: (s: Partial<SiteSettings>) => void;
  updateSocialSettings: (s: Partial<SocialSettings>) => void;
  updatePaymentSettings: (s: Partial<PaymentSettings>) => void;
  updateShippingSettings: (s: Partial<ShippingSettings>) => void;
  updateBannerSlides: (slides: BannerSlide[]) => void;
  updateContentPages: (s: Partial<ContentPages>) => void;
  updateFaqItems: (items: AdminFAQItem[]) => void;
  addProduct: (p: Omit<AdminProduct, 'id' | 'createdAt'>) => void;
  updateProduct: (id: string, p: Partial<AdminProduct>) => void;
  deleteProduct: (id: string) => void;
  addCategory: (c: Omit<AdminCategory, 'id'>) => void;
  updateCategory: (id: string, c: Partial<AdminCategory>) => void;
  deleteCategory: (id: string) => void;
  updateOrderStatus: (id: string, status: AdminOrder['status']) => void;
  addOrder: (o: Omit<AdminOrder, 'id'>) => void;
  updateHomepageSettings: (s: Partial<HomepageSettings>) => void;
  addMedia: (url: string) => void;
  deleteMedia: (url: string) => void;
}

const DEFAULT_CREDENTIALS: AdminCredentials = {
  username: 'RRT Creation',
  password: 'rafika890@myjan',
  displayName: 'RRT Creation',
  email: 'admin@alankarkunja.com',
  mustChangePassword: false,
  lastLogin: '',
};

const DEFAULT_SITE_SETTINGS: SiteSettings = {
  siteName: 'অলংকার কুঞ্জ - TSR',
  tagline: 'হাতে গড়া সৌন্দর্যের অনন্য ঠিকানা',
  logo: '',
  favicon: '',
  primaryColor: '#B76E79',
  accentColor: '#D4956A',
  footerText: '© ২০২৫ অলংকার কুঞ্জ - TSR। সর্বস্বত্ব সংরক্ষিত।',
  metaDescription: 'বাংলাদেশের প্রিমিয়াম হস্তনির্মিত চুড়ি ও গয়নার ব্র্যান্ড',
};

const DEFAULT_SOCIAL: SocialSettings = {
  facebookUrl: 'https://www.facebook.com/profile.php?id=61577340873238',
  instagramUrl: 'https://instagram.com/alankarkunja_tsr',
  whatsappNumber: '8801342722912',
  messengerUrl: 'https://www.facebook.com/profile.php?id=61577340873238',
  youtubeUrl: '',
};

const DEFAULT_PAYMENT: PaymentSettings = {
  bkashNumber: '01342-722912',
  nagadNumber: '01342-722912',
  rocketNumber: '01342-722912',
  codEnabled: true,
  bkashEnabled: true,
  nagadEnabled: true,
  rocketEnabled: true,
};

const DEFAULT_SHIPPING: ShippingSettings = {
  dhakaCityCharge: 60,
  outsideDhakaCharge: 100,
  freeShippingThreshold: 500,
  freeShippingEnabled: true,
};

const DEFAULT_BANNERS: BannerSlide[] = [
  {
    id: '1', active: true,
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=1400&h=700&fit=crop&auto=format',
    title: 'হাতে গড়া সৌন্দর্য', subtitle: 'অনন্য ঠিকানা',
    description: 'প্রতিটি চুড়ি একটি গল্প বলে — আমাদের কারিগরদের ভালোবাসা ও নিষ্ঠার গল্প',
    buttonText: 'নতুন কালেকশন দেখুন', buttonLink: '/products?cat=new-arrival', badge: 'নতুন আগমন ২০২৫',
  },
  {
    id: '2', active: true,
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=1400&h=700&fit=crop&auto=format',
    title: 'ব্রাইডাল কালেকশন', subtitle: 'স্বপ্নের বিয়ের সাজ',
    description: 'আপনার বিশেষ দিনটিকে আরও স্মরণীয় করে তুলুন',
    buttonText: 'ব্রাইডাল কালেকশন', buttonLink: '/products?cat=bridal-churi', badge: 'বিশেষ অফার ৩০% ছাড়',
  },
];

const DEFAULT_CONTENT: ContentPages = {
  aboutUs: 'অলংকার কুঞ্জ - TSR বাংলাদেশের একটি প্রিমিয়াম হস্তশিল্প ব্র্যান্ড। আমরা বিশ্বাস করি প্রতিটি নারীই অনন্য।',
  ourStory: 'ঢাকার একটি ছোট ঘরে শুরু হয়েছিল অলংকার কুঞ্জের যাত্রা।',
  brandMission: 'বাংলাদেশের হস্তশিল্পকে বিশ্বের দরবারে তুলে ধরা আমাদের মিশন।',
  privacyPolicy: 'আমরা আপনার ব্যক্তিগত তথ্য সুরক্ষিত রাখতে প্রতিশ্রুতিবদ্ধ।',
  termsConditions: 'আমাদের সেবা ব্যবহার করে আপনি এই শর্তাবলী মেনে নিচ্ছেন।',
  returnPolicy: 'পণ্য পাওয়ার ৩ দিনের মধ্যে রিটার্নের আবেদন করুন।',
  shippingPolicy: 'সারা বাংলাদেশে হোম ডেলিভারি। ৳৫০০+ অর্ডারে ফ্রি শিপিং।',
  contactEmail: 'alankarkunja.tsr@gmail.com',
  contactPhone: '01342-722912',
  contactAddress: 'বাংলাদেশ',
  businessHours: 'সকাল ৯টা — রাত ৯টা, সপ্তাহের ৭ দিন',
};

const DEFAULT_FAQ: AdminFAQItem[] = [
  { id: '1', question: 'ডেলিভারি কত দিনে পাব?', answer: 'ঢাকায় ১-২ দিন, বাইরে ৩-৫ দিন।', active: true },
  { id: '2', question: 'পেমেন্ট কীভাবে করতে পারব?', answer: 'bKash, Nagad, Rocket এবং Cash on Delivery।', active: true },
  { id: '3', question: 'পণ্য রিটার্ন করা যাবে কি?', answer: '৩ দিনের মধ্যে অব্যবহৃত পণ্য রিটার্ন করা যাবে।', active: true },
];

const DEFAULT_CATEGORIES: AdminCategory[] = [
  { id: 'handmade-churi', name: 'হস্তনির্মিত চুড়ি', icon: '💎', description: '', active: true, order: 1 },
  { id: 'stone-churi', name: 'পাথরের চুড়ি', icon: '🔮', description: '', active: true, order: 2 },
  { id: 'bridal-churi', name: 'বিয়ের চুড়ি', icon: '👰', description: '', active: true, order: 3 },
  { id: 'glass-churi', name: 'কাঁচের চুড়ি', icon: '✨', description: '', active: true, order: 4 },
  { id: 'metal-churi', name: 'ধাতব চুড়ি', icon: '🌟', description: '', active: true, order: 5 },
  { id: 'pearl-churi', name: 'মুক্তার চুড়ি', icon: '🤍', description: '', active: true, order: 6 },
  { id: 'eid', name: 'ঈদ কালেকশন', icon: '🌙', description: '', active: true, order: 7 },
  { id: 'puja', name: 'পূজা কালেকশন', icon: '🪷', description: '', active: true, order: 8 },
  { id: 'wedding', name: 'বিবাহ কালেকশন', icon: '💍', description: '', active: true, order: 9 },
  { id: 'new-arrival', name: 'নতুন আগমন', icon: '🆕', description: '', active: true, order: 10 },
  { id: 'best-seller', name: 'সেরা বিক্রয়', icon: '🏆', description: '', active: true, order: 11 },
  { id: 'limited', name: 'সীমিত সংস্করণ', icon: '💫', description: '', active: true, order: 12 },
  { id: 'traditional', name: 'ঐতিহ্যবাহী কালেকশন', icon: '🌸', description: '', active: true, order: 13 },
  { id: 'premium', name: 'প্রিমিয়াম কালেকশন', icon: '👑', description: '', active: true, order: 14 },
];

const DEFAULT_HOMEPAGE: HomepageSettings = {
  featuredProductIds: [],
  newArrivalIds: [],
  bestSellerIds: [],
  showNewArrivalSection: true,
  showBestSellerSection: true,
  showTestimonialsSection: true,
  showInstagramSection: true,
  showNewsletterSection: true,
  announcementBar: '✨ বিশেষ অফার: ৳৫০০ এর উপরে অর্ডারে ফ্রি শিপিং | কোড: TSR10 — ১০% ছাড় পান!',
  announcementBarEnabled: true,
};

const AdminContext = createContext<AdminContextType | null>(null);

function load<T>(key: string, def: T): T {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : def; } catch { return def; }
}
function save<T>(key: string, val: T) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
}

export function AdminProvider({ children }: { children: ReactNode }) {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(() => load('admin_logged_in', false));
  const [adminCredentials, setAdminCredentials] = useState<AdminCredentials>(() => load('admin_credentials', DEFAULT_CREDENTIALS));
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(() => load('admin_site', DEFAULT_SITE_SETTINGS));
  const [socialSettings, setSocialSettings] = useState<SocialSettings>(() => load('admin_social', DEFAULT_SOCIAL));
  const [paymentSettings, setPaymentSettings] = useState<PaymentSettings>(() => load('admin_payment', DEFAULT_PAYMENT));
  const [shippingSettings, setShippingSettings] = useState<ShippingSettings>(() => load('admin_shipping', DEFAULT_SHIPPING));
  const [bannerSlides, setBannerSlides] = useState<BannerSlide[]>(() => load('admin_banners', DEFAULT_BANNERS));
  const [contentPages, setContentPages] = useState<ContentPages>(() => load('admin_content', DEFAULT_CONTENT));
  const [faqItems, setFaqItems] = useState<AdminFAQItem[]>(() => load('admin_faq', DEFAULT_FAQ));
  const [products, setProducts] = useState<AdminProduct[]>(() => load('admin_products', []));
  const [categories, setCategories] = useState<AdminCategory[]>(() => load('admin_categories', DEFAULT_CATEGORIES));
  const [orders, setOrders] = useState<AdminOrder[]>(() => load('admin_orders', []));
  const [customers, setCustomers] = useState<AdminCustomer[]>(() => load('admin_customers', []));
  const [homepageSettings, setHomepageSettings] = useState<HomepageSettings>(() => load('admin_homepage', DEFAULT_HOMEPAGE));
  const [mediaLibrary, setMediaLibrary] = useState<string[]>(() => load('admin_media', []));

  const persist = <T,>(key: string, val: T, setter: (v: T) => void, update: Partial<T>) => {
    const next = { ...val, ...update };
    setter(next);
    save(key, next);
  };

  const adminLogin = (username: string, password: string) => {
    const creds = load<AdminCredentials>('admin_credentials', DEFAULT_CREDENTIALS);
    if (username === creds.username && password === creds.password) {
      const updated = { ...creds, lastLogin: new Date().toLocaleString('bn-BD') };
      setAdminCredentials(updated);
      save('admin_credentials', updated);
      setIsAdminLoggedIn(true);
      save('admin_logged_in', true);
      return { success: true };
    }
    return { success: false, error: 'ভুল ইউজারনেম বা পাসওয়ার্ড' };
  };

  const adminLogout = () => {
    setIsAdminLoggedIn(false);
    save('admin_logged_in', false);
  };

  const changePassword = (oldPass: string, newPass: string) => {
    if (oldPass !== adminCredentials.password) return false;
    const updated = { ...adminCredentials, password: newPass, mustChangePassword: false };
    setAdminCredentials(updated);
    save('admin_credentials', updated);
    return true;
  };

  const updateSiteSettings = (s: Partial<SiteSettings>) => persist('admin_site', siteSettings, setSiteSettings, s);
  const updateSocialSettings = (s: Partial<SocialSettings>) => persist('admin_social', socialSettings, setSocialSettings, s);
  const updatePaymentSettings = (s: Partial<PaymentSettings>) => persist('admin_payment', paymentSettings, setPaymentSettings, s);
  const updateShippingSettings = (s: Partial<ShippingSettings>) => persist('admin_shipping', shippingSettings, setShippingSettings, s);
  const updateContentPages = (s: Partial<ContentPages>) => persist('admin_content', contentPages, setContentPages, s);
  const updateHomepageSettings = (s: Partial<HomepageSettings>) => persist('admin_homepage', homepageSettings, setHomepageSettings, s);

  const updateBannerSlides = (slides: BannerSlide[]) => { setBannerSlides(slides); save('admin_banners', slides); };
  const updateFaqItems = (items: AdminFAQItem[]) => { setFaqItems(items); save('admin_faq', items); };

  const addProduct = (p: Omit<AdminProduct, 'id' | 'createdAt'>) => {
    const np = { ...p, id: Date.now().toString(), createdAt: new Date().toLocaleDateString('bn-BD') };
    const updated = [...products, np];
    setProducts(updated); save('admin_products', updated);
  };
  const updateProduct = (id: string, p: Partial<AdminProduct>) => {
    const updated = products.map(x => x.id === id ? { ...x, ...p } : x);
    setProducts(updated); save('admin_products', updated);
  };
  const deleteProduct = (id: string) => {
    const updated = products.filter(x => x.id !== id);
    setProducts(updated); save('admin_products', updated);
  };

  const addCategory = (c: Omit<AdminCategory, 'id'>) => {
    const nc = { ...c, id: Date.now().toString() };
    const updated = [...categories, nc];
    setCategories(updated); save('admin_categories', updated);
  };
  const updateCategory = (id: string, c: Partial<AdminCategory>) => {
    const updated = categories.map(x => x.id === id ? { ...x, ...c } : x);
    setCategories(updated); save('admin_categories', updated);
  };
  const deleteCategory = (id: string) => {
    const updated = categories.filter(x => x.id !== id);
    setCategories(updated); save('admin_categories', updated);
  };

  const updateOrderStatus = (id: string, status: AdminOrder['status']) => {
    const updated = orders.map(x => x.id === id ? { ...x, status } : x);
    setOrders(updated); save('admin_orders', updated);
  };
  const addOrder = (o: Omit<AdminOrder, 'id'>) => {
    const no = { ...o, id: 'ORD-' + Date.now().toString().slice(-6) };
    const updated = [no, ...orders];
    setOrders(updated); save('admin_orders', updated);
    // Add/update customer
    const existingCust = customers.find(c => c.phone === o.customerPhone);
    if (existingCust) {
      const updatedCusts = customers.map(c => c.phone === o.customerPhone
        ? { ...c, totalOrders: c.totalOrders + 1, totalSpent: c.totalSpent + o.total }
        : c);
      setCustomers(updatedCusts); save('admin_customers', updatedCusts);
    } else {
      const nc: AdminCustomer = {
        id: Date.now().toString(), name: o.customerName, phone: o.customerPhone,
        email: '', district: o.district, address: o.address,
        totalOrders: 1, totalSpent: o.total,
        joinDate: new Date().toLocaleDateString('bn-BD'),
      };
      const updatedCusts = [nc, ...customers];
      setCustomers(updatedCusts); save('admin_customers', updatedCusts);
    }
  };

  const addMedia = (url: string) => {
    const updated = [url, ...mediaLibrary];
    setMediaLibrary(updated); save('admin_media', updated);
  };
  const deleteMedia = (url: string) => {
    const updated = mediaLibrary.filter(u => u !== url);
    setMediaLibrary(updated); save('admin_media', updated);
  };

  return (
    <AdminContext.Provider value={{
      isAdminLoggedIn, adminCredentials,
      siteSettings, socialSettings, paymentSettings, shippingSettings,
      bannerSlides, contentPages, faqItems,
      products, categories, orders, customers, homepageSettings, mediaLibrary,
      adminLogin, adminLogout, changePassword,
      updateSiteSettings, updateSocialSettings, updatePaymentSettings, updateShippingSettings,
      updateBannerSlides, updateContentPages, updateFaqItems,
      addProduct, updateProduct, deleteProduct,
      addCategory, updateCategory, deleteCategory,
      updateOrderStatus, addOrder,
      updateHomepageSettings, addMedia, deleteMedia,
    }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error('useAdmin must be inside AdminProvider');
  return ctx;
}
