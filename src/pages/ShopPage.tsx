import { Link, useSearchParams } from 'react-router';
import { useState } from 'react';
import { Filter, SlidersHorizontal, ArrowDownAZ, ArrowUpAZ } from 'lucide-react';
import { products, categories } from '../data/products';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export default function ShopPage() {
  const [searchParams] = useSearchParams();
  const categoryFilter = searchParams.get('category');
  const [sortBy, setSortBy] = useState('featured');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Filter products based on category param
  let filteredProducts = categoryFilter 
    ? products.filter(p => p.category === categoryFilter)
    : products;

  // Sort products
  if (sortBy === 'price-asc') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-desc') {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  return (
    <main className="bg-white min-h-screen pb-20">
      {/* Header */}
      <header className="bg-[var(--color-bg-soft)] py-12 mb-8">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-primary)] mb-4" style={{fontFamily: 'Cairo'}}>
            {categoryFilter 
              ? categories.find(c => c.id === categoryFilter)?.name || 'المنتجات'
              : 'جميع المنتجات'}
          </h1>
          <p className="text-gray-500 max-w-2xl mx-auto">
            تصفح مجموعتنا المختارة بعناية من السبح الفاخرة، المصممة خصيصاً لأصحاب الذوق الرفيع.
          </p>
        </div>
      </header>

      <div className="container mx-auto px-4">
        {/* Filters & Controls */}
        <section className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
             <Link 
              to="/shop" 
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${!categoryFilter ? 'bg-[var(--color-primary)] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              الكل
            </Link>
            {categories.map(cat => (
              <Link 
                key={cat.id}
                to={`/shop?category=${cat.id}`}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${categoryFilter === cat.id ? 'bg-[var(--color-primary)] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                {cat.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <button 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:border-[var(--color-primary)]"
            >
              <Filter className="w-4 h-4" />
              <span>تصفية</span>
            </button>
            
            <div className="relative group">
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-white border border-gray-200 rounded-lg px-4 py-2 pr-8 text-sm text-gray-600 focus:outline-none focus:border-[var(--color-primary)] cursor-pointer min-w-[160px]"
              >
                <option value="featured">الأكثر مبيعاً</option>
                <option value="price-asc">الأقل سعراً</option>
                <option value="price-desc">الأعلى سعراً</option>
                <option value="newest">وصل حديثاً</option>
              </select>
              <SlidersHorizontal className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </section>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
            {filteredProducts.map((product) => (
              <Link 
                key={product.id} 
                to={`/product/${product.id}`}
                className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                {/* Image Container */}
                <article className="relative aspect-[4/5] bg-gray-100 overflow-hidden">
                  <ImageWithFallback 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  
                  {/* Badges */}
                  <div className="absolute top-3 right-3 flex flex-col gap-2">
                    {product.isNew && (
                      <span className="bg-[var(--color-secondary)] text-[var(--color-primary)] text-[10px] font-bold px-2 py-1 rounded shadow-sm">
                        جديد
                      </span>
                    )}
                    {product.oldPrice && (
                      <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded shadow-sm">
                        -{Math.round((1 - product.price/product.oldPrice) * 100)}%
                      </span>
                    )}
                  </div>
                  
                  {/* Quick Add Button (Mobile Friendly) */}
                  <div className="absolute bottom-3 right-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
                    <button className="w-full bg-white/90 backdrop-blur-sm text-[var(--color-primary)] py-2 rounded-lg font-bold text-sm shadow-lg hover:bg-[var(--color-primary)] hover:text-white transition-colors">
                      عرض التفاصيل
                    </button>
                  </div>
                </article>

                {/* Content */}
                <div className="p-4 flex flex-col flex-grow">
                  <div className="text-xs text-gray-500 mb-1">{categories.find(c => c.id === product.category)?.name}</div>
                  <h3 className="font-bold text-gray-800 mb-2 line-clamp-2 hover:text-[var(--color-primary)] transition-colors" style={{fontFamily: 'Cairo'}}>
                    {product.name}
                  </h3>
                  
                  <div className="mt-auto flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="font-bold text-[var(--color-primary)] text-lg">
                        {product.price} ر.س
                      </span>
                      {product.oldPrice && (
                        <span className="text-xs text-gray-400 line-through">
                          {product.oldPrice} ر.س
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </section>
        ) : (
          <div className="text-center py-20 bg-gray-50 rounded-2xl">
            <h3 className="text-xl font-bold text-gray-600 mb-2">لا توجد منتجات</h3>
            <p className="text-gray-500">جرب تغيير خيارات التصفية أو اختر فئة أخرى</p>
          </div>
        )}
      </div>
    </main>
  );
}
