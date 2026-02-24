import { Outlet, Link, useLocation } from 'react-router';
import Header from './Header';
import Footer from './Footer';
import { Home, Grid, ShoppingBag, User } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Layout() {
  const { totalItems } = useCart();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Header />
      
      <main className="flex-grow">
        <Outlet />
      </main>
      
      <Footer />

      {/* Mobile Bottom Navigation - Raed Theme Style */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-50 pb-safe">
        <div className="grid grid-cols-4 h-16">
          <Link 
            to="/" 
            className={`flex flex-col items-center justify-center gap-1 ${isActive('/') ? 'text-[var(--color-primary)]' : 'text-gray-400'}`}
          >
            <Home className={`w-6 h-6 ${isActive('/') ? 'fill-current' : ''}`} />
            <span className="text-[10px] font-medium">الرئيسية</span>
          </Link>
          
          <Link 
            to="/shop" 
            className={`flex flex-col items-center justify-center gap-1 ${isActive('/shop') ? 'text-[var(--color-primary)]' : 'text-gray-400'}`}
          >
            <Grid className={`w-6 h-6 ${isActive('/shop') ? 'fill-current' : ''}`} />
            <span className="text-[10px] font-medium">المتجر</span>
          </Link>
          
          <Link 
            to="/cart" 
            className={`flex flex-col items-center justify-center gap-1 relative ${isActive('/cart') ? 'text-[var(--color-primary)]' : 'text-gray-400'}`}
          >
            <div className="relative">
              <ShoppingBag className={`w-6 h-6 ${isActive('/cart') ? 'fill-current' : ''}`} />
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-[var(--color-secondary)] text-[var(--color-primary)] text-[10px] rounded-full flex items-center justify-center font-bold">
                  {totalItems}
                </span>
              )}
            </div>
            <span className="text-[10px] font-medium">السلة</span>
          </Link>
          
          <button className="flex flex-col items-center justify-center gap-1 text-gray-400 hover:text-[var(--color-primary)]">
            <User className="w-6 h-6" />
            <span className="text-[10px] font-medium">حسابي</span>
          </button>
        </div>
      </div>
    </div>
  );
}
