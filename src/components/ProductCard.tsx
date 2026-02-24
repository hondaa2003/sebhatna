import { Heart, ShoppingCart, Star } from 'lucide-react';
import { Link } from 'react-router';
import { useCart } from '../context/CartContext';
import { Product } from '../data/products';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner';

interface ProductCardProps extends Product {
  className?: string;
}

export default function ProductCard(props: ProductCardProps) {
  const { id, name, price, oldPrice, rating = 5, image, features, description, category, stock } = props;
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(props);
    toast.success('تمت إضافة المنتج للسلة بنجاح');
  };

  return (
    <article className={`bg-white border border-gray-100 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300 group ${props.className || ''}`}>
      {/* صورة المنتج - مربعة */}
      <div className="relative overflow-hidden aspect-square bg-gray-50">
        <Link to={`/product/${id}`}>
          <ImageWithFallback
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </Link>
        
        {/* الشارة */}
        {props.isNew && (
          <div className="absolute top-3 right-3 bg-[var(--color-secondary)] text-[var(--color-primary)] px-3 py-1 rounded-md text-xs font-bold z-10">
            جديد
          </div>
        )}
        {props.isBestSeller && !props.isNew && (
          <div className="absolute top-3 right-3 bg-[var(--color-accent)] text-white px-3 py-1 rounded-md text-xs font-bold z-10">
            الأكثر مبيعاً
          </div>
        )}
        
        {/* أيقونة القلب */}
        <button className="absolute top-3 left-3 w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-[var(--color-secondary)] hover:text-white transition-colors opacity-0 group-hover:opacity-100 z-10">
          <Heart className="w-4 h-4" />
        </button>
      </div>
      
      {/* معلومات المنتج */}
      <div className="p-4">
        {/* اسم المنتج */}
        <Link to={`/product/${id}`}>
          <h3 className="font-semibold text-[var(--color-primary)] mb-2 text-base hover:text-[var(--color-accent)] transition-colors cursor-pointer line-clamp-2">
            {name}
          </h3>
        </Link>
        
        {/* التقييم */}
        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-3.5 h-3.5 ${
                i < Math.floor(rating)
                  ? 'fill-[var(--color-secondary)] text-[var(--color-secondary)]'
                  : 'text-gray-300'
              }`}
            />
          ))}
          <span className="text-xs text-gray-400 mr-1">({rating})</span>
        </div>
        
        {/* السعر */}
        <div className="flex items-center justify-between mb-3">
          <div>
            <span className="text-xl font-bold text-[var(--color-primary)]" style={{fontFamily: 'Cairo'}}>
              {price} <span className="text-sm">ر.س</span>
            </span>
            {oldPrice && (
              <span className="text-sm text-[var(--color-text-muted)] line-through mr-2">
                {oldPrice}
              </span>
            )}
          </div>
        </div>
        
        {/* زر الإضافة للسلة */}
        <button 
          onClick={handleAddToCart}
          className="w-full bg-[var(--color-primary)] text-white py-2.5 rounded-lg hover:bg-[var(--color-primary-dark)] transition-colors flex items-center justify-center gap-2 font-semibold text-sm cursor-pointer z-20 relative"
        >
          <ShoppingCart className="w-4 h-4" />
          <span>أضف للسلة</span>
        </button>
      </div>
    </article>
  );
}
