import { ArrowLeft } from 'lucide-react';
import ProductCard from './ProductCard';
import { products } from '../data/products';
import { Link } from 'react-router';

export default function ProductsSection() {
  const featuredProducts = products.filter(p => p.isBestSeller || p.isNew).slice(0, 8);

  return (
    <section id="products" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* العنوان - أسلوب رائد بسيط */}
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-[var(--color-primary)] mb-2" style={{fontFamily: 'Cairo'}}>
            المنتجات المميزة
          </h2>
          <p className="text-[var(--color-text-secondary)]">
            اختر من بين مجموعة واسعة من السبح الفاخرة
          </p>
        </div>
        
        {/* شبكة المنتجات */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-10">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
        
        {/* زر عرض المزيد */}
        <div className="text-center">
          <Link to="/shop" className="inline-flex items-center gap-2 bg-white border-2 border-[var(--color-primary)] text-[var(--color-primary)] px-8 py-3 rounded-lg hover:bg-[var(--color-primary)] hover:text-white transition-all font-semibold mx-auto">
            <span>عرض جميع المنتجات</span>
            <ArrowLeft className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}