import { useParams, Link } from 'react-router';
import { useState } from 'react';
import { Star, Truck, Shield, RotateCcw, Plus, Minus, Share2, Heart, ShoppingBag } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export default function ProductPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">المنتج غير موجود</h2>
        <Link to="/shop" className="text-[var(--color-primary)] underline">
          العودة للمتجر
        </Link>
      </div>
    );
  }

  // Related products (same category, excluding current)
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleQuantityChange = (delta: number) => {
    setQuantity(Math.max(1, Math.min(product.stock, quantity + delta)));
  };

  const images = [product.image, product.image, product.image]; // Mock gallery

  return (
    <main className="bg-white pb-20">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="bg-gray-50 py-4 mb-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Link to="/" className="hover:text-[var(--color-primary)]">الرئيسية</Link>
            <span>/</span>
            <Link to="/shop" className="hover:text-[var(--color-primary)]">المتجر</Link>
            <span>/</span>
            <span className="text-[var(--color-primary)] font-medium">{product.name}</span>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Gallery Section */}
          <section className="space-y-4">
            <div className="aspect-square bg-gray-100 rounded-2xl overflow-hidden relative group">
               <ImageWithFallback 
                src={images[selectedImage]} 
                alt={product.name} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                 {product.isNew && (
                  <span className="bg-[var(--color-secondary)] text-[var(--color-primary)] text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                    جديد
                  </span>
                )}
                 {product.oldPrice && (
                  <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                    خصم {(100 - (product.price / product.oldPrice) * 100).toFixed(0)}%
                  </span>
                )}
              </div>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${selectedImage === idx ? 'border-[var(--color-primary)] ring-1 ring-[var(--color-primary)]' : 'border-transparent hover:border-gray-200'}`}
                >
                  <ImageWithFallback src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </section>

          {/* Product Info Section */}
          <section>
            <div className="mb-6 border-b border-gray-100 pb-6">
              <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-primary)] mb-4" style={{fontFamily: 'Cairo'}}>
                {product.name}
              </h1>
              
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1 text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                  <span className="text-gray-400 text-sm mr-2">(4.9 تقييم)</span>
                </div>
                <span className="text-gray-300">|</span>
                <span className={`text-sm ${product.stock > 0 ? 'text-green-600' : 'text-red-500'}`}>
                  {product.stock > 0 ? 'متوفر في المخزون' : 'نفذت الكمية'}
                </span>
              </div>

              <div className="flex items-end gap-3 mb-6">
                <span className="text-3xl font-bold text-[var(--color-primary)]">
                  {product.price} ر.س
                </span>
                {product.oldPrice && (
                  <span className="text-lg text-gray-400 line-through mb-1">
                    {product.oldPrice} ر.س
                  </span>
                )}
              </div>

              <p className="text-gray-600 leading-relaxed mb-6">
                {product.description}
              </p>

              <div className="bg-[var(--color-bg-soft)] p-4 rounded-xl mb-6">
                <h3 className="font-bold mb-3 text-sm">مميزات المنتج:</h3>
                <ul className="grid grid-cols-2 gap-2">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-secondary)]"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-4 mb-8">
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-gray-200 rounded-lg p-1">
                  <button 
                    onClick={() => handleQuantityChange(-1)}
                    className="p-2 hover:bg-gray-50 rounded-md transition-colors text-gray-500"
                    disabled={quantity <= 1}
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center font-bold">{quantity}</span>
                  <button 
                    onClick={() => handleQuantityChange(1)}
                    className="p-2 hover:bg-gray-50 rounded-md transition-colors text-gray-500"
                    disabled={quantity >= product.stock}
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                
                <button className="p-3 border border-gray-200 rounded-lg hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-all text-gray-400">
                  <Heart className="w-5 h-5" />
                </button>
                <button className="p-3 border border-gray-200 rounded-lg hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-all text-gray-400">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>

              <button 
                onClick={() => addToCart(product, quantity)}
                className="w-full bg-[var(--color-primary)] text-white py-4 rounded-xl font-bold hover:bg-[var(--color-primary-dark)] transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                disabled={product.stock === 0}
              >
                <ShoppingBag className="w-5 h-5" />
                {product.stock > 0 ? 'إضافة للسلة' : 'نفذت الكمية'}
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 py-6 border-t border-gray-100">
              <div className="text-center">
                <div className="w-10 h-10 bg-[var(--color-bg-soft)] rounded-full flex items-center justify-center mx-auto mb-2 text-[var(--color-primary)]">
                  <Truck className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-xs mb-1">شحن سريع</h4>
                <p className="text-[10px] text-gray-500">توصيل خلال 3-5 أيام</p>
              </div>
              <div className="text-center">
                <div className="w-10 h-10 bg-[var(--color-bg-soft)] rounded-full flex items-center justify-center mx-auto mb-2 text-[var(--color-primary)]">
                  <Shield className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-xs mb-1">دفع آمن</h4>
                <p className="text-[10px] text-gray-500">حماية كاملة للمدفوعات</p>
              </div>
              <div className="text-center">
                <div className="w-10 h-10 bg-[var(--color-bg-soft)] rounded-full flex items-center justify-center mx-auto mb-2 text-[var(--color-primary)]">
                  <RotateCcw className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-xs mb-1">استرجاع سهل</h4>
                <p className="text-[10px] text-gray-500">خلال 14 يوم</p>
              </div>
            </div>
          </section>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="border-t border-gray-100 pt-16">
            <h2 className="text-2xl font-bold mb-8 text-[var(--color-primary)]" style={{fontFamily: 'Cairo'}}>
              منتجات مشابهة قد تعجبك
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <Link key={p.id} to={`/product/${p.id}`} className="group bg-white border border-gray-100 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300">
                  <article className="relative aspect-square overflow-hidden bg-gray-100">
                    <ImageWithFallback src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </article>
                  <div className="p-4">
                    <h3 className="font-bold text-gray-800 mb-2 truncate" style={{fontFamily: 'Cairo'}}>{p.name}</h3>
                    <div className="flex items-center justify-between">
                      <span className="text-[var(--color-primary)] font-bold">{p.price} ر.س</span>
                      <span className="text-xs text-gray-500 line-through">{p.oldPrice ? `${p.oldPrice} ر.س` : ''}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
