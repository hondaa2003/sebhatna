import { ArrowLeft } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Link } from 'react-router';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[var(--color-beige-light)]">
      {/* بنر رئيسي - أسلوب رائد (صورة كاملة العرض) */}
      <div className="relative h-[500px] lg:h-[600px]">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1624862301587-9f3900f0b8d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwcmF5ZXIlMjBiZWFkcyUyMHRhc2JpaHxlbnwxfHx8fDE3Njk5NTA0NjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="سبحة فاخرة"
          className="w-full h-full object-cover"
        />
        
        {/* تدرج لوني */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent"></div>
        
        {/* المحتوى النصي */}
        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl text-white">
              <div className="inline-block bg-[var(--color-secondary)] text-[var(--color-primary)] px-4 py-2 rounded-md mb-6 font-semibold text-sm">
                مجموعة 2026 الحصرية
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight" style={{fontFamily: 'Cairo'}}>
                سبحات تعبّر عن روحك
              </h1>
              
              <p className="text-lg lg:text-xl text-white/90 mb-8 leading-relaxed">
                اكتشف مجموعتنا الفاخرة من السبح المصنوعة من أجود المواد الطبيعية
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Link to="/shop" className="btn-primary text-base lg:text-lg inline-flex items-center">
                  تسوّق الآن
                  <ArrowLeft className="w-5 h-5 mr-2" />
                </Link>
                <Link to="/shop?category=wood" className="bg-white/10 backdrop-blur-sm text-white px-6 lg:px-8 py-3 rounded-lg border-2 border-white hover:bg-white hover:text-[var(--color-primary)] transition-all duration-300 font-semibold text-base lg:text-lg inline-flex items-center justify-center">
                  المزيد من التفاصيل
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}