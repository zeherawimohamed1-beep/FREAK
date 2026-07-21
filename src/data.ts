import { Product } from "./types";

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: "prod-1",
    nameAr: "طماطم عضوية محلية",
    nameEn: "Local Organic Tomatoes",
    price: 3.5,
    category: "veg",
    image: "https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&q=80&w=400",
    rating: 4.8,
    reviewsCount: 12,
    stock: 45,
    supplierId: "vendor-1",
    supplierAr: "مزارع الوادي العضوي",
    supplierEn: "Organic Valley Farms",
    unitAr: "كجم",
    unitEn: "kg",
    descriptionAr: "طماطم طازجة منتقاة بعناية من مزارعنا المحلية، تُزرع طبيعياً بالكامل بدون أي مبيدات كيماوية أو أسمدة صناعية.",
    descriptionEn: "Fresh tomatoes carefully selected from our local farms, grown 100% naturally without chemical pesticides or artificial fertilizers.",
    reviews: [
      { id: "rev-1-1", userName: "أحمد العتيبي", rating: 5, comment: "طعم رائع وطازج جداً، يختلف تماماً عن طماطم السوق العادية.", date: "2026-07-15" },
      { id: "rev-1-2", userName: "سارة خالد", rating: 4, comment: "ممتازة ونظيفة جداً والتوصيل سريع.", date: "2026-07-18" }
    ]
  },
  {
    id: "prod-2",
    nameAr: "خيار بلدي طازج",
    nameEn: "Fresh Local Cucumbers",
    price: 2.8,
    category: "veg",
    image: "https://images.unsplash.com/photo-1449300079324-964320267994?auto=format&fit=crop&q=80&w=400",
    rating: 4.7,
    reviewsCount: 8,
    stock: 30,
    supplierId: "vendor-1",
    supplierAr: "مزارع الوادي العضوي",
    supplierEn: "Organic Valley Farms",
    unitAr: "كجم",
    unitEn: "kg",
    descriptionAr: "خيار مقرمش وغني بالمياه يزرع في بيوت محمية مستدامة وصديقة للبيئة محلياً.",
    descriptionEn: "Crispy and water-rich cucumbers grown in environmentally friendly and sustainable local greenhouses.",
    reviews: [
      { id: "rev-2-1", userName: "خالد الحربي", rating: 5, comment: "مقرمش وطعمه ممتاز للسلطات.", date: "2026-07-12" }
    ]
  },
  {
    id: "prod-3",
    nameAr: "تمور خلاص الإحساء العضوية",
    nameEn: "Organic Khalas Al-Ahsa Dates",
    price: 12.0,
    category: "dates",
    image: "https://images.unsplash.com/photo-1569870499705-504209102bd6?auto=format&fit=crop&q=80&w=400",
    rating: 4.9,
    reviewsCount: 24,
    stock: 80,
    supplierId: "vendor-2",
    supplierAr: "نخيل الأحساء الذهبية",
    supplierEn: "Golden Al-Ahsa Palms",
    unitAr: "علبة (1 كجم)",
    unitEn: "Box (1 kg)",
    descriptionAr: "تمور خلاص فاخرة طبيعية 100%، غنية بالمعادن والألياف، قطاف الموسم الحالي بدون مواد حافظة.",
    descriptionEn: "Premium, 100% natural Khalas dates, rich in minerals and fibers, harvested this season with no preservatives.",
    reviews: [
      { id: "rev-3-1", userName: "مريم عبد الله", rating: 5, comment: "أفضل تمور خلاص جربتها، لينة وحلاوتها معتدلة وطبيعية.", date: "2026-07-10" },
      { id: "rev-3-2", userName: "عبد العزيز محمد", rating: 5, comment: "تغليف فاخر وجودة تليق بتمور الأحساء الشهيرة.", date: "2026-07-14" }
    ]
  },
  {
    id: "prod-4",
    nameAr: "عسل سدر جبلي محلي",
    nameEn: "Local Mountain Sidr Honey",
    price: 35.0,
    category: "honey",
    image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=400",
    rating: 5.0,
    reviewsCount: 15,
    stock: 12,
    supplierId: "vendor-3",
    supplierAr: "مناحل الشفاء الجبلية",
    supplierEn: "Al-Shifa Mountain Apiaries",
    unitAr: "عبوة (500 جم)",
    unitEn: "Jar (500 g)",
    descriptionAr: "عسل سدر نقي ومستخلص بعناية فائقة من خلايا النحل التي تتغذى على أشجار السدر البرية في جبالنا المحلية.",
    descriptionEn: "Pure and carefully extracted Sidr honey from hives feeding on wild Sidr trees in our local mountains.",
    reviews: [
      { id: "rev-4-1", userName: "يوسف الشمري", rating: 5, comment: "عسل أصلي وقوامه رائع، أنصح به بشدة للصحة والمناعة.", date: "2026-07-19" }
    ]
  },
  {
    id: "prod-5",
    nameAr: "زيت زيتون بكر ممتاز معصور بارد",
    nameEn: "Extra Virgin Olive Oil Cold Pressed",
    price: 18.5,
    category: "oil",
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80&w=400",
    rating: 4.8,
    reviewsCount: 19,
    stock: 25,
    supplierId: "vendor-2",
    supplierAr: "نخيل الأحساء الذهبية",
    supplierEn: "Golden Al-Ahsa Palms",
    unitAr: "زجاجة (750 مل)",
    unitEn: "Bottle (750 ml)",
    descriptionAr: "زيت زيتون بكر ممتاز عضوي معصور على البارد من أشجار الزيتون المحلية المباركة، بمستوى حموضة أقل من 0.8%.",
    descriptionEn: "Organic extra virgin olive oil cold-pressed from blessed local olive trees, with an acidity level of less than 0.8%.",
    reviews: [
      { id: "rev-5-1", userName: "فاطمة علي", rating: 5, comment: "رائحة زكية جداً وطعم زيت الزيتون الأصلي يظهر بوضوح في الأطباق.", date: "2026-07-16" }
    ]
  },
  {
    id: "prod-6",
    nameAr: "بيض مزارع بلدي عضوي",
    nameEn: "Organic Free-Range Farm Eggs",
    price: 4.5,
    category: "dairy",
    image: "https://images.unsplash.com/photo-1516448620398-c5f44bf9f441?auto=format&fit=crop&q=80&w=400",
    rating: 4.6,
    reviewsCount: 10,
    stock: 50,
    supplierId: "vendor-1",
    supplierAr: "مزارع الوادي العضوي",
    supplierEn: "Organic Valley Farms",
    unitAr: "طبق (30 بيضة)",
    unitEn: "Tray (30 eggs)",
    descriptionAr: "بيض بلدي طازج من دجاج حر يتغذى على أعلاف عضوية نباتية طبيعية 100% وخالٍ من الهرمونات والمضادات الحيوية.",
    descriptionEn: "Fresh free-range local eggs from chickens fed on 100% natural organic plant feeds, free from hormones and antibiotics.",
    reviews: [
      { id: "rev-6-1", userName: "بندر المطيري", rating: 4, comment: "بيض نظيف وحجمه ممتاز، والصفار لونه غامق وطبيعي.", date: "2026-07-13" }
    ]
  },
  {
    id: "prod-7",
    nameAr: "حليب ماعز عضوي مبستر",
    nameEn: "Organic Pasteurized Goat Milk",
    price: 5.2,
    category: "dairy",
    image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&q=80&w=400",
    rating: 4.5,
    reviewsCount: 7,
    stock: 18,
    supplierId: "vendor-3",
    supplierAr: "مناحل الشفاء الجبلية",
    supplierEn: "Al-Shifa Mountain Apiaries",
    unitAr: "لتر",
    unitEn: "Litre",
    descriptionAr: "حليب ماعز عضوي طازج، سهل الهضم ومبستر بعناية فائقة للحفاظ على القيمة الغذائية الغنية والبروتينات الطبيعية.",
    descriptionEn: "Fresh organic goat milk, easily digestible and carefully pasteurized to preserve its rich nutritional values and natural proteins.",
    reviews: [
      { id: "rev-7-1", userName: "هدى حسين", rating: 5, comment: "رائع جداً ولذيذ للأطفال، ومغذي للغاية.", date: "2026-07-17" }
    ]
  },
  {
    id: "prod-8",
    nameAr: "نعناع مديني عضوي طازج",
    nameEn: "Fresh Organic Madinah Mint",
    price: 1.0,
    category: "veg",
    image: "https://images.unsplash.com/photo-1536304997881-a372c179924b?auto=format&fit=crop&q=80&w=400",
    rating: 4.9,
    reviewsCount: 31,
    stock: 100,
    supplierId: "vendor-2",
    supplierAr: "نخيل الأحساء الذهبية",
    supplierEn: "Golden Al-Ahsa Palms",
    unitAr: "باقة",
    unitEn: "Bunch",
    descriptionAr: "أوراق نعناع مديني شهير برائحته النفاذة النظيفة، يُزرع عضوياً محلياً ويُقطف طازجاً عند الطلب ليوضع ببرودته على الشاي.",
    descriptionEn: "Madinah mint leaves famous for their strong clean aroma, grown organically locally and picked fresh on demand for your tea.",
    reviews: [
      { id: "rev-8-1", userName: "عبد الله المالكي", rating: 5, comment: "نعناع مديني أصلي رائحته تملأ المكان، يقطف طازجاً فعلاً.", date: "2026-07-20" }
    ]
  }
];

export const VENDORS_INFO = [
  { id: "vendor-1", nameAr: "مزارع الوادي العضوي", nameEn: "Organic Valley Farms", owner: "أبو فهد", phone: "+966 50 123 4567", email: "valley@organic.local" },
  { id: "vendor-2", nameAr: "نخيل الأحساء الذهبية", nameEn: "Golden Al-Ahsa Palms", owner: "أبو علي الأحسائي", phone: "+966 55 987 6543", email: "palms@ahsa.local" },
  { id: "vendor-3", nameAr: "مناحل الشفاء الجبلية", nameEn: "Al-Shifa Mountain Apiaries", owner: "أبو ناصر العتيبي", phone: "+966 54 456 7890", email: "alshifa@honey.local" }
];
