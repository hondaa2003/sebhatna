import { Link } from 'react-router';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ArrowRight, ShieldCheck } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart();
  const shippingCost = totalPrice > 500 ? 0 : 25;
  const total = totalPrice + shippingCost;

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-md mx-auto">
          <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <Trash2 className="w-10 h-10 text-gray-300" />
          </div>
          <h2 className="text-2xl font-bold mb-4 text-[var(--color-primary)]" style={{fontFamily: 'Cairo'}}>
            سلة المشتريات فارغة
          </h2>
          <p className="text-gray-500 mb-8">
            لم تقم بإضافة أي منتجات للسلة بعد. تصفح متجرنا لاكتشاف تشكيلتنا المميزة.
          </p>
          <Link 
            to="/shop" 
            className="inline-block bg-[var(--color-primary)] text-white px-8 py-3 rounded-lg hover:bg-[var(--color-primary-dark)] transition-colors font-bold shadow-md hover:shadow-lg"
          >
            تصفح المنتجات
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-[var(--color-primary)] mb-8" style={{fontFamily: 'Cairo'}}>
          سلة المشتريات ({totalItems} منتجات)
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={item.id} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex gap-4 transition-all hover:shadow-md">
                <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                  <ImageWithFallback src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                
                <div className="flex-grow flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-[var(--color-primary)] mb-1" style={{fontFamily: 'Cairo'}}>
                        <Link to={`/product/${item.id}`} className="hover:underline">
                          {item.name}
                        </Link>
                      </h3>
                      <p className="text-sm text-gray-500">{item.category}</p>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-gray-400 hover:text-red-500 transition-colors p-1"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                  
                  <div className="flex justify-between items-end mt-4">
                    <div className="flex items-center border border-gray-200 rounded-lg p-1 bg-gray-50">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1 hover:bg-white rounded shadow-sm transition-all text-gray-600"
                        disabled={item.quantity <= 1}
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1 hover:bg-white rounded shadow-sm transition-all text-gray-600"
                        disabled={item.quantity >= item.stock}
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-[var(--color-primary)]">
                        {(item.price * item.quantity).toLocaleString()} ر.س
                      </div>
                      <div className="text-xs text-gray-400">
                        {item.price} ر.س / قطعة
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm sticky top-24">
              <h3 className="font-bold text-lg mb-6 pb-4 border-b border-gray-100" style={{fontFamily: 'Cairo'}}>
                ملخص الطلب
              </h3>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>المجموع الفرعي</span>
                  <span>{totalPrice.toLocaleString()} ر.س</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>الشحن</span>
                  {shippingCost === 0 ? (
                    <span className="text-green-600 font-bold">مجاني</span>
                  ) : (
                    <span>{shippingCost} ر.س</span>
                  )}
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>ضريبة القيمة المضافة</span>
                  <span className="text-xs text-gray-400">(مشمولة في السعر)</span>
                </div>
              </div>
              
              <div className="border-t border-gray-100 pt-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-lg">الإجمالي</span>
                  <span className="font-bold text-xl text-[var(--color-primary)]">
                    {total.toLocaleString()} ر.س
                  </span>
                </div>
                {shippingCost > 0 && (
                  <p className="text-xs text-gray-400 mt-2">
                    أضف منتجات بقيمة {(500 - totalPrice).toLocaleString()} ر.س للحصول على شحن مجاني
                  </p>
                )}
              </div>

              <Link 
                to="/checkout"
                className="w-full bg-[var(--color-secondary)] text-[var(--color-primary)] py-4 rounded-xl font-bold hover:bg-[#c9a227] transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 mb-4"
              >
                <span>إتمام الشراء</span>
                <ArrowRight className="w-5 h-5 rotate-180" />
              </Link>
              
              <div className="flex items-center justify-center gap-2 text-xs text-gray-400 bg-gray-50 p-3 rounded-lg">
                <ShieldCheck className="w-4 h-4" />
                <span>دفع آمن ومشفر 100%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
