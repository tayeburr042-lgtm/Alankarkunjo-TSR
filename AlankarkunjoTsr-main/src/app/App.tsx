import { BrowserRouter, Routes, Route, useParams } from 'react-router';
import { StoreProvider } from './data/store';
import { AdminProvider } from './data/adminStore';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { WishlistPage } from './pages/WishlistPage';
import { LoginPage, RegisterPage } from './pages/AuthPages';
import { DashboardPage, OrderSuccessPage } from './pages/DashboardPage';
import { AdminLoginPage } from './pages/AdminLoginPage';
import { AdminPanel } from './pages/AdminPanel';
import { AboutPage, OurStoryPage, ContactPage, BlogPage, FAQPage } from './pages/InfoPages';
import {
  PrivacyPolicyPage, TermsPage, ReturnPolicyPage,
  ShippingPolicyPage, GalleryPage, BrandMissionPage
} from './pages/PolicyPages';

function OrderSuccessWrapper() {
  useParams();
  return <OrderSuccessPage />;
}

function StorefrontLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/order-success/:id" element={<OrderSuccessWrapper />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/our-story" element={<OurStoryPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/brand-mission" element={<BrandMissionPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/return-policy" element={<ReturnPolicyPage />} />
          <Route path="/shipping-policy" element={<ShippingPolicyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[#FFF8F3] flex items-center justify-center text-center px-4">
      <div>
        <div className="text-8xl mb-4">💎</div>
        <h1 className="text-[#3D1F0F] mb-2" style={{ fontSize: '2rem', fontWeight: 700 }}>৪০৪</h1>
        <p className="text-[#9C6E63] mb-6">পেজটি খুঁজে পাওয়া যায়নি</p>
        <a href="/" className="inline-flex items-center gap-2 bg-[#B76E79] text-white px-8 py-3 rounded-full hover:bg-[#a05d6a] transition-colors">
          হোমে ফিরুন
        </a>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AdminProvider>
        <StoreProvider>
          <Routes>
            {/* Admin routes — no Navbar/Footer */}
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route path="/admin" element={<AdminPanel />} />
            {/* Storefront routes */}
            <Route path="/*" element={<StorefrontLayout />} />
          </Routes>
        </StoreProvider>
      </AdminProvider>
    </BrowserRouter>
  );
}
