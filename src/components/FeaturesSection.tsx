import { Shield, Truck, Gift, Award } from 'lucide-react';

export default function FeaturesSection() {
  const features = [
    {
      icon: Shield,
      title: "جودة مضمونة",
      description: "منتجات أصلية 100%"
    },
    {
      icon: Truck,
      title: "شحن سريع",
      description: "توصيل مجاني +500 ر.س"
    },
    {
      icon: Gift,
      title: "تغليف فاخر",
      description: "مناسب للإهداء"
    },
    {
      icon: Award,
      title: "ضمان الجودة",
      description: "إرجاع مجاني خلال 14 يوم"
    }
  ];

  return (
    <section className="py-12 bg-white border-y border-gray-100">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="flex flex-col items-center text-center gap-3"
              >
                <div className="w-16 h-16 bg-[var(--color-beige-light)] rounded-full flex items-center justify-center">
                  <Icon className="w-8 h-8 text-[var(--color-primary)]" />
                </div>
                <div>
                  <h3 className="font-bold text-[var(--color-primary)] mb-1" style={{fontFamily: 'Cairo'}}>
                    {feature.title}
                  </h3>
                  <p className="text-sm text-[var(--color-text-secondary)]">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}