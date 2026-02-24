import { Facebook, Instagram, Twitter, Youtube, Phone, Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router';

export default function Footer() {
  const links = {
    about: [
      { label: "من نحن", href: "#" },
      { label: "قصتنا", href: "#" },
      { label: "المدونة", href: "#" },
      { label: "تواصل معنا", href: "#" }
    ],
    support: [
      { label: "مركز المساعدة", href: "#" },
      { label: "تتبع الطلب", href: "#" },
      { label: "سياسة الاسترجاع", href: "#" },
      { label: "الأسئلة الشائعة", href: "#" }
    ],
    shop: [
      { label: "سبحات خشب", href: "/shop?category=wood" },
      { label: "سبحات كريستال", href: "/shop?category=crystal" },
      { label: "أحجار كريمة", href: "/shop?category=gemstones" },
      { label: "العروض الخاصة", href: "/shop?filter=offers" }
    ]
  };

  return (
    <footer className="bg-[var(--color-primary)] text-white pb-20 lg:pb-0">
      {/* القسم الرئيسي */}
      <div className="border-b border-white/10">
        <div className="container mx-auto px-4 py-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* معلومات المتجر */}
            <div className="lg:col-span-2">
              <h3 className="text-2xl font-bold mb-4" style={{fontFamily: 'Cairo'}}>سُبحاتنا</h3>
              <p className="text-white/80 mb-6 leading-relaxed text-sm">
                متجر متخصص في بيع السبح الفاخرة المصنوعة من أجود المواد الطبيعية. نقدم لكم تجربة تسوق روحانية فريدة مع ضمان الجودة والأصالة.
              </p>
              
              {/* معلومات التواصل */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[var(--color-secondary)]" />
                  <span className="text-white/90 text-sm">+966 50 123 4567</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[var(--color-secondary)]" />
                  <span className="text-white/90 text-sm">info@subhatna.com</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-[var(--color-secondary)]" />
                  <span className="text-white/90 text-sm">الرياض، السعودية</span>
                </div>
              </div>
            </div>
            
            {/* روابط التسوق */}
            <div>
              <h4 className="font-bold mb-4" style={{fontFamily: 'Cairo'}}>التسوق</h4>
              <ul className="space-y-2.5">
                {links.shop.map((link, index) => (
                  <li key={index}>
                    <Link to={link.href} className="text-white/70 hover:text-[var(--color-secondary)] transition-colors text-sm">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* روابط خدمة العملاء */}
            <div>
              <h4 className="font-bold mb-4" style={{fontFamily: 'Cairo'}}>خدمة العملاء</h4>
              <ul className="space-y-2.5">
                {links.support.map((link, index) => (
                  <li key={index}>
                    <Link to={link.href} className="text-white/70 hover:text-[var(--color-secondary)] transition-colors text-sm">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* روابط عن المتجر */}
            <div>
              <h4 className="font-bold mb-4" style={{fontFamily: 'Cairo'}}>عن المتجر</h4>
              <ul className="space-y-2.5">
                {links.about.map((link, index) => (
                  <li key={index}>
                    <Link to={link.href} className="text-white/70 hover:text-[var(--color-secondary)] transition-colors text-sm">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      
      {/* القسم السفلي */}
      <div className="container mx-auto px-4 py-5">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* حقوق النشر */}
          <p className="text-white/60 text-sm text-center md:text-right">
            © 2026 سُبحاتنا. جميع الحقوق محفوظة
          </p>
          
          {/* أيقونات السوشيال ميديا */}
          <div className="flex items-center gap-2.5">
            <a
              href="#"
              className="w-9 h-9 bg-white/10 hover:bg-[var(--color-secondary)] rounded-lg flex items-center justify-center transition-all duration-300"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="w-9 h-9 bg-white/10 hover:bg-[var(--color-secondary)] rounded-lg flex items-center justify-center transition-all duration-300"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="w-9 h-9 bg-white/10 hover:bg-[var(--color-secondary)] rounded-lg flex items-center justify-center transition-all duration-300"
            >
              <Twitter className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="w-9 h-9 bg-white/10 hover:bg-[var(--color-secondary)] rounded-lg flex items-center justify-center transition-all duration-300"
            >
              <Youtube className="w-4 h-4" />
            </a>
          </div>
          
          {/* طرق الدفع */}
          <div className="flex items-center gap-2">
            <span className="text-white/60 text-sm ml-2">طرق الدفع:</span>
            <div className="flex gap-1.5">
              {['VISA', 'MADA', 'MASTER'].map((method) => (
                <div
                  key={method}
                  className="bg-white px-2.5 py-1 rounded text-[10px] font-bold text-[var(--color-primary)]"
                >
                  {method}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
