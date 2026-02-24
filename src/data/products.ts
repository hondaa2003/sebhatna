export interface Product {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  image: string;
  category: string;
  description: string;
  features: string[];
  isNew?: boolean;
  isBestSeller?: boolean;
  stock: number;
  rating: number;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  description: string;
}

export const categories: Category[] = [
  {
    id: 'amber',
    name: 'سب�� الكهرمان',
    image: 'https://images.unsplash.com/photo-1624862301587-9f3900f0b8d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    description: 'أرقى أنواع الكهرمان البلطيقي الأصلي'
  },
  {
    id: 'wood',
    name: 'الأخشاب النادرة',
    image: 'https://images.unsplash.com/photo-1730376476286-aa84fbee7082?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    description: 'خشب العود والصندل والأبنوس الفاخر'
  },
  {
    id: 'gemstones',
    name: 'الأحجار الكريمة',
    image: 'https://images.unsplash.com/photo-1733356554984-d8b18f59b389?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    description: 'فيروز، عقيق، ولازورد بتصاميم ملكية'
  },
  {
    id: 'sets',
    name: 'أطقم الهدايا',
    image: 'https://images.unsplash.com/photo-1771335436678-760d88385a2e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    description: 'هدايا فاخرة تليق بأحبابك'
  }
];

export const products: Product[] = [
  {
    id: '1',
    name: 'سبحة كهرمان بلطيقي فرز أول',
    price: 1250,
    oldPrice: 1500,
    image: 'https://images.unsplash.com/photo-1624862301587-9f3900f0b8d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    category: 'amber',
    description: 'سبحة فاخرة من الكهرمان البلطيقي الطبيعي (فرز أول)، تتميز بلونها العسلي الجذاب ورائحتها العطرية الفواحة عند الفرك. تم خراطتها يدوياً بدقة متناهية لتكون تحفة فنية بين يديك.',
    features: ['عدد الخرز: 33 خرزة', 'وزن السبحة: 45 جرام', 'الخيط: حرير طبيعي مقوى', 'الكركوشة: فضة عيار 925 مطلية بالذهب'],
    isBestSeller: true,
    stock: 5,
    rating: 5
  },
  {
    id: '2',
    name: 'سبحة خشب العود الكمبودي المعتق',
    price: 850,
    image: 'https://images.unsplash.com/photo-1730376476286-aa84fbee7082?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    category: 'wood',
    description: 'من أندر أنواع خشب العود الكمبودي، تتميز هذه السبحة بلونها البني الداكن ورائحتها العبقة التي تزداد جمالاً مع الاستخدام. تصميم كلاسيكي يناسب أصحاب الذوق الرفيع.',
    features: ['عدد الخرز: 99 خرزة', 'حجم الخرزة: 8 ملم', 'مصقولة يدوياً بدون ورنيش', 'فواصل من الفضة الإيطالية'],
    isNew: true,
    stock: 12,
    rating: 5
  },
  {
    id: '3',
    name: 'سبحة فيروز نيشابوري ملكي',
    price: 450,
    oldPrice: 600,
    image: 'https://images.unsplash.com/photo-1736180857448-f166c7e00987?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    category: 'gemstones',
    description: 'سبحة من حجر الفيروز النيشابوري الأصلي بلونه السماوي الخلاب وعروقه الطبيعية المميزة. تمنحك شعوراً بالسكينة والوقار.',
    features: ['حجر طبيعي غير معالج', 'عدد الخرز: 33', 'تطعيمات فضية دقيقة', 'علبة فاخرة مبطنة بالمخمل'],
    stock: 8,
    rating: 4.5
  },
  {
    id: '4',
    name: 'طقم إهداء فاخر - عود وكهرمان',
    price: 2100,
    image: 'https://images.unsplash.com/photo-1771335436678-760d88385a2e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    category: 'sets',
    description: 'طقم متكامل يحتوي على سبحة كهرمان ومخلط عود فاخر، يقدم في صندوق خشبي مطعم بالصدف. الهدية الأمثل للمناسبات الخاصة وكبار الشخصيات.',
    features: ['صندوق خشب فاخر', 'سبحة كهرمان 33 خرزة', 'تولة عود كمبودي', 'بطاقة إهداء مخصصة'],
    isNew: true,
    stock: 3,
    rating: 5
  },
  {
    id: '5',
    name: 'سبحة يسر مطعمة بالفضة والمرجان',
    price: 350,
    image: 'https://images.unsplash.com/photo-1675452934274-26410e6ad691?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    category: 'wood',
    description: 'سبحة يسر البحر الأحمر الأسود اللامع، مطعمة يدوياً بنقوش دقيقة من الفضة الخالصة والمرجان الأحمر. تحفة تقليدية بلمسة عصرية.',
    features: ['يسر طبيعي 100%', 'تطعيم يدوي دقيق', 'مقاومة للماء', 'تصميم مكي قديم'],
    stock: 15,
    rating: 4.8
  },
  {
    id: '6',
    name: 'سبحة عقيق يماني كبدي',
    price: 550,
    oldPrice: 700,
    image: 'https://images.unsplash.com/photo-1643168661877-a286636f9abc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    category: 'gemstones',
    description: 'العقيق اليماني الكبدي المعروف بلونه الأحمر القاني وشفافيته العالية عند تعرضه للضوء. سبحة تجمع بين الروحانية والجمال الأخاذ.',
    features: ['عقيق يماني أصلي', 'قص دائري منتظم', 'ملمس ناعم جداً', 'شرابة حريرية فاخرة'],
    isBestSeller: true,
    stock: 7,
    rating: 4.9
  },
  {
    id: '7',
    name: 'سبحة لازورد ملكي أزرق',
    price: 680,
    image: 'https://images.unsplash.com/photo-1586448124042-890e404b5797?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    category: 'gemstones',
    description: 'حجر اللازورد الطبيعي بلونه الأزرق العميق وتوشيحاته الذهبية (البيريت). تمنحك حضوراً مميزاً وإطلالة ملكية.',
    features: ['حجر لازورد أفغاني', 'خيط حرير أزرق متين', 'فواصل فضة خالصة', 'حجم الخرز 10 ملم'],
    stock: 10,
    rating: 5
  },
  {
    id: '8',
    name: 'سبحة خشب الأبنوس الأفريقي',
    price: 290,
    image: 'https://images.unsplash.com/photo-1730376476286-aa84fbee7082?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    category: 'wood',
    description: 'خشب الأبنوس الأسود الطبيعي شديد الصلابة واللمعان. سبحة عملية وقوية تتحمل الاستخدام اليومي وتحتفظ بجمالها.',
    features: ['خشب أبنوس أفريقي', 'نحت يدوي دقيق', 'ملمس ناعم صقيل', 'وزن ثقيل ومريح'],
    isNew: true,
    stock: 20,
    rating: 4.6
  },
  {
    id: '9',
    name: 'سبحة لؤلؤ زراعي أبيض',
    price: 950,
    oldPrice: 1100,
    image: 'https://images.unsplash.com/photo-1718072633087-47b595e99612?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    category: 'gemstones',
    description: 'سبحة ناعمة من حبات اللؤلؤ الزراعي الأبيض النقي. تناسب المناسبات الدينية الخاصة وتعبر عن النقاء والصفاء.',
    features: ['لؤلؤ زراعي درجة أولى', 'فواصل ذهب عيار 18', 'عقد يدوي بخيط حرير', 'تصميم أنثوي ناعم'],
    stock: 4,
    rating: 5
  },
  {
    id: '10',
    name: 'سبحة فضة خالصة منقوشة',
    price: 1800,
    image: 'https://images.unsplash.com/photo-1768803991791-b892b207828d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    category: 'sets',
    description: 'تحفة فنية من الفضة الخالصة عيار 925، منقوشة يدوياً بزخارف إسلامية دقيقة. سبحة ثقيلة وقيمة تتوارثها الأجيال.',
    features: ['فضة عيار 925', 'وزن 80 جرام', 'نقش يدوي بالكامل', 'أكسدة تعتيق لإبراز النقوش'],
    stock: 2,
    rating: 5
  }
];
