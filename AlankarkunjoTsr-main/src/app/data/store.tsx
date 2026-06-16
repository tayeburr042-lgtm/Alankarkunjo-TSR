import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product } from './products';

export interface CartItem {
  product: Product;
  quantity: number;
  color: string;
  size: string;
}

export interface Order {
  id: string;
  date: string;
  status: 'অপেক্ষায়' | 'প্রক্রিয়াধীন' | 'শিপড' | 'ডেলিভারড' | 'বাতিল';
  items: CartItem[];
  total: number;
  name: string;
  phone: string;
  district: string;
  upazila: string;
  address: string;
  paymentMethod: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  district: string;
  address: string;
  orders: Order[];
}

interface StoreContextType {
  cart: CartItem[];
  wishlist: Product[];
  user: User | null;
  isLoggedIn: boolean;
  coupon: string;
  couponDiscount: number;
  addToCart: (product: Product, color: string, size: string, qty?: number) => void;
  removeFromCart: (productId: number) => void;
  updateQty: (productId: number, qty: number) => void;
  clearCart: () => void;
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: number) => boolean;
  login: (email: string, password: string) => boolean;
  register: (name: string, email: string, password: string, phone: string) => boolean;
  logout: () => void;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  placeOrder: (orderData: Omit<Order, 'id' | 'date' | 'status' | 'items' | 'total'>) => string;
  cartTotal: number;
  cartCount: number;
}

const StoreContext = createContext<StoreContextType | null>(null);

const DEMO_USERS: User[] = [
  {
    id: '1',
    name: 'সুমাইয়া আক্তার',
    email: 'sumaiya@example.com',
    phone: '01712345678',
    district: 'ঢাকা',
    address: 'মিরপুর ১০, ঢাকা',
    orders: [
      {
        id: 'ORD-001',
        date: '১৫ মার্চ, ২০২৫',
        status: 'ডেলিভারড',
        items: [],
        total: 1700,
        name: 'সুমাইয়া আক্তার',
        phone: '01712345678',
        district: 'ঢাকা',
        upazila: 'মিরপুর',
        address: 'মিরপুর ১০, ঢাকা',
        paymentMethod: 'bKash',
      },
      {
        id: 'ORD-002',
        date: '১০ মার্চ, ২০২৫',
        status: 'শিপড',
        items: [],
        total: 850,
        name: 'সুমাইয়া আক্তার',
        phone: '01712345678',
        district: 'ঢাকা',
        upazila: 'মিরপুর',
        address: 'মিরপুর ১০, ঢাকা',
        paymentMethod: 'Nagad',
      },
    ],
  },
];

const COUPONS: Record<string, number> = {
  'TSR10': 10,
  'EID2025': 15,
  'PUJA20': 20,
  'WELCOME5': 5,
  'BRIDAL25': 25,
};

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [coupon, setCoupon] = useState('');
  const [couponDiscount, setCouponDiscount] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem('tsr_cart');
    if (saved) setCart(JSON.parse(saved));
    const savedWish = localStorage.getItem('tsr_wishlist');
    if (savedWish) setWishlist(JSON.parse(savedWish));
    const savedUser = localStorage.getItem('tsr_user');
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  useEffect(() => {
    localStorage.setItem('tsr_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('tsr_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const addToCart = (product: Product, color: string, size: string, qty = 1) => {
    setCart(prev => {
      const existing = prev.find(i => i.product.id === product.id && i.color === color && i.size === size);
      if (existing) {
        return prev.map(i =>
          i.product.id === product.id && i.color === color && i.size === size
            ? { ...i, quantity: i.quantity + qty }
            : i
        );
      }
      return [...prev, { product, quantity: qty, color, size }];
    });
  };

  const removeFromCart = (productId: number) => {
    setCart(prev => prev.filter(i => i.product.id !== productId));
  };

  const updateQty = (productId: number, qty: number) => {
    if (qty <= 0) { removeFromCart(productId); return; }
    setCart(prev => prev.map(i => i.product.id === productId ? { ...i, quantity: qty } : i));
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (product: Product) => {
    setWishlist(prev => {
      const exists = prev.find(p => p.id === product.id);
      const updated = exists ? prev.filter(p => p.id !== product.id) : [...prev, product];
      localStorage.setItem('tsr_wishlist', JSON.stringify(updated));
      return updated;
    });
  };

  const isInWishlist = (productId: number) => wishlist.some(p => p.id === productId);

  const login = (email: string, _password: string) => {
    const found = DEMO_USERS.find(u => u.email === email);
    if (found) {
      setUser(found);
      localStorage.setItem('tsr_user', JSON.stringify(found));
      return true;
    }
    if (email && _password) {
      const newUser: User = {
        id: Date.now().toString(),
        name: email.split('@')[0],
        email,
        phone: '',
        district: '',
        address: '',
        orders: [],
      };
      setUser(newUser);
      localStorage.setItem('tsr_user', JSON.stringify(newUser));
      return true;
    }
    return false;
  };

  const register = (name: string, email: string, _password: string, phone: string) => {
    const newUser: User = {
      id: Date.now().toString(),
      name,
      email,
      phone,
      district: '',
      address: '',
      orders: [],
    };
    setUser(newUser);
    localStorage.setItem('tsr_user', JSON.stringify(newUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('tsr_user');
  };

  const applyCoupon = (code: string) => {
    const discount = COUPONS[code.toUpperCase()];
    if (discount) {
      setCoupon(code.toUpperCase());
      setCouponDiscount(discount);
      return true;
    }
    return false;
  };

  const removeCoupon = () => {
    setCoupon('');
    setCouponDiscount(0);
  };

  const placeOrder = (orderData: Omit<Order, 'id' | 'date' | 'status' | 'items' | 'total'>) => {
    const orderId = 'ORD-' + Date.now().toString().slice(-6);
    const order: Order = {
      ...orderData,
      id: orderId,
      date: new Date().toLocaleDateString('bn-BD'),
      status: 'অপেক্ষায়',
      items: [...cart],
      total: cartTotal,
    };
    if (user) {
      const updatedUser = { ...user, orders: [order, ...user.orders] };
      setUser(updatedUser);
      localStorage.setItem('tsr_user', JSON.stringify(updatedUser));
    }
    clearCart();
    removeCoupon();
    return orderId;
  };

  return (
    <StoreContext.Provider value={{
      cart, wishlist, user, isLoggedIn: !!user, coupon, couponDiscount,
      addToCart, removeFromCart, updateQty, clearCart,
      toggleWishlist, isInWishlist,
      login, register, logout,
      applyCoupon, removeCoupon, placeOrder,
      cartTotal, cartCount,
    }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be inside StoreProvider');
  return ctx;
}
