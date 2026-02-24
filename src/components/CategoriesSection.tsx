import { ArrowLeft } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { categories, products } from '../data/products';
import { Link } from 'react-router';

export default function CategoriesSection() {
  // Calculate counts dynamically
  const categoriesWithCounts = categories.map(cat => ({
    ...cat,
    count: products.filter(p => p.category === cat.id).length
  }));

  return (
    <section id="categories" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        {/* العنوان - بسيط على طريقة رائد */}
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-[var(--color-primary)] mb-2" style={{fontFamily: 'Cairo'}}>
            تسوق حسب الفئة
          </h2>
          <p className="text-[var(--color-text-secondary)]">
            اكتشف مجموعتنا المتنوعة من السبح
          </p>
        </div>
        
        {/* البنرات - أسلوب رائد */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {categoriesWithCounts.slice(0, 3).map((category, index) => (
            <Link
              to={`/shop?category=${category.id}`}
              key={index}
              className="group relative overflow-hidden rounded-lg shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer h-[320px] border border-gray-100"
            >
              {/* الصورة */}
              <ImageWithFallback
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              
              {/* التدرج */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
              
              {/* المحتوى */}
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-bold mb-2" style={{fontFamily: 'Cairo'}}>
                  {category.name}
                </h3>
                <p className="text-white/80 mb-3 text-sm">
                  {category.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm bg-white/20 backdrop-blur-sm px-3 py-1 rounded-md">
                    {category.count} منتج
                  </span>
                  <button className="flex items-center gap-2 text-sm font-semibold group-hover:gap-3 transition-all">
                    <span>تسوق الآن</span>
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        {/* بنر عرض خاص - أسلوب رائد */}
        <div className="relative overflow-hidden rounded-lg shadow-lg h-[200px] bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)]">
          <div className="relative h-full flex items-center justify-between px-8 lg:px-12">
            <div className="text-white">
              <h3 className="text-2xl lg:text-3xl font-bold mb-2" style={{fontFamily: 'Cairo'}}>
                عروض خاصة - خصم يصل إلى 30%
              </h3>
              <p className="text-white/90 mb-4">
                على مجموعة مختارة من السبح الفاخرة
              </p>
              <Link to="/shop" className="inline-block bg-white text-[var(--color-primary)] px-6 py-2.5 rounded-lg font-bold hover:bg-[var(--color-secondary)] transition-colors text-sm">
                تسوق العروض
              </Link>
            </div>
            <div className="hidden lg:flex items-center justify-center w-32 h-32 bg-white/10 backdrop-blur-sm rounded-full">
              <div className="text-center">
                <div className="text-4xl font-bold text-[var(--color-secondary)]" style={{fontFamily: 'Cairo'}}>30%</div>
                <div className="text-sm text-white">خصم</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}