import { ShoppingCart, Search, Menu, User, Heart, X } from 'lucide-react';
import { Link, useLocation } from 'react-router';
import { useState } from 'react';
import { useCart } from '../context/CartContext';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { totalItems } = useCart();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="bg-white sticky top-0 z-50 shadow-sm">
      {/* شريط علوي بسيط */}
      <div className="bg-[var(--color-primary)] py-2.5">
        <div className="container mx-auto px-4">
          <p className="text-white text-sm text-center">
            ✨ شحن مجاني للطلبات فوق 500 ريال | استمتع بتجربة تسوق فريدة
          </p>
        </div>
      </div>
      
      {/* الهيدر الرئيسي - تصميم رائد */}
      <div className="border-b border-gray-100 bg-white relative z-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-3 items-center h-20 gap-4">
            {/* الأيقونات اليمنى */}
            <div className="flex items-center gap-2 justify-start">
              <button 
                className="lg:hidden p-2 hover:bg-gray-50 rounded-lg transition-colors"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? (
                  <X className="w-6 h-6 text-[var(--color-primary)]" />
                ) : (
                  <Menu className="w-6 h-6 text-[var(--color-primary)]" />
                )}
              </button>
              <button className="hidden lg:flex p-2 hover:bg-gray-50 rounded-lg transition-colors">
                <Search className="w-5 h-5 text-[var(--color-text-secondary)]" />
              </button>
            </div>
            
            {/* اللوغو في المنتصف - أسلوب رائد */}
            <div className="flex items-center justify-center">
              <Link to="/" className="text-center group">
                <h1 className="text-3xl font-bold text-[var(--color-primary)] group-hover:text-[var(--color-secondary)] transition-colors" style={{fontFamily: 'Cairo'}}>
                  سُبحاتنا
                </h1>
                <p className="text-xs text-[var(--color-text-secondary)] tracking-widest">SUBHATNA</p>
              </Link>
            </div>
            
            {/* الأيقونات اليسرى */}
            <div className="flex items-center gap-2 justify-end">
              <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors hidden sm:block">
                <User className="w-5 h-5 text-[var(--color-text-secondary)]" />
              </button>
              <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors relative hidden sm:block">
                <Heart className="w-5 h-5 text-[var(--color-text-secondary)]" />
              </button>
              <Link to="/cart" className="p-2 hover:bg-gray-50 rounded-lg transition-colors relative">
                <ShoppingCart className="w-5 h-5 text-[var(--color-primary)]" />
                {totalItems > 0 && (
                  <span className="absolute top-0 right-0 w-4 h-4 bg-[var(--color-secondary)] text-[var(--color-primary)] text-[10px] rounded-full flex items-center justify-center font-bold animate-bounce">
                    {totalItems}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </div>
      
      {/* قائمة التنقل - سطح المكتب */}
      <div className="hidden lg:block border-b border-gray-100 bg-[var(--color-bg-soft)]">
        <div className="container mx-auto px-4">
          <nav className="flex items-center justify-center gap-8 h-12">
            <Link 
              to="/" 
              className={`font-semibold transition-colors ${isActive('/') ? 'text-[var(--color-secondary)]' : 'text-[var(--color-primary)] hover:text-[var(--color-secondary)]'}`}
            >
              الرئيسية
            </Link>
            <Link 
              to="/shop" 
              className={`transition-colors ${isActive('/shop') ? 'text-[var(--color-secondary)] font-medium' : 'text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]'}`}
            >
              جميع المنتجات
            </Link>
            <Link to="/shop?category=wood" className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors">
              سبحات خشب
            </Link>
            <Link to="/shop?category=gemstones" className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors">
              أحجار كريمة
            </Link>
            <Link to="/shop?category=sets" className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors">
              أطقم الهدايا
            </Link>
          </nav>
        </div>
      </div>

      {/* قائمة التنقل - موبايل */}
      {isMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-100 shadow-lg z-40 animate-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col p-4 gap-2">
            <Link 
              to="/" 
              className="p-3 rounded-lg hover:bg-gray-50 text-[var(--color-primary)] font-medium flex justify-between items-center"
              onClick={() => setIsMenuOpen(false)}
            >
              الرئيسية
            </Link>
            <Link 
              to="/shop" 
              className="p-3 rounded-lg hover:bg-gray-50 text-[var(--color-text-secondary)] flex justify-between items-center"
              onClick={() => setIsMenuOpen(false)}
            >
              جميع المنتجات
            </Link>
            <Link 
              to="/shop?category=wood" 
              className="p-3 rounded-lg hover:bg-gray-50 text-[var(--color-text-secondary)] flex justify-between items-center"
              onClick={() => setIsMenuOpen(false)}
            >
              سبحات خشب
            </Link>
             <Link 
              to="/shop?category=gemstones" 
              className="p-3 rounded-lg hover:bg-gray-50 text-[var(--color-text-secondary)] flex justify-between items-center"
              onClick={() => setIsMenuOpen(false)}
            >
              أحجار كريمة
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
