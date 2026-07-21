import React, { useState, useEffect, useRef } from "react";
import { 
  Search, ShoppingCart, Star, Heart, MessageSquare, MapPin, 
  CreditCard, ShieldCheck, Truck, X, Plus, Minus, Send, Bot, 
  Sparkles, CheckCircle2, RefreshCw, AlertCircle
} from "lucide-react";
import { Product, Order, ChatMessage, OrderItem, AppLanguage, Notification } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface CustomerViewProps {
  products: Product[];
  currentLanguage: AppLanguage;
  orders: Order[];
  onPlaceOrder: (items: OrderItem[], address: string, name: string, paymentMethod: string) => void;
  onAddReview: (productId: string, rating: number, comment: string, userName: string) => void;
  notifications: Notification[];
  addNotification: (titleAr: string, titleEn: string, bodyAr: string, bodyEn: string, type: 'status' | 'stock' | 'system') => void;
}

const TRANSLATIONS = {
  ar: {
    searchPlaceholder: "ابحث عن خضار، عسل، حليب، تمور...",
    categories: "الفئات",
    all: "الكل",
    veg: "الخضروات",
    dates: "التمور",
    honey: "العسل",
    oil: "الزيوت العضوية",
    dairy: "الألبان والبيض",
    addToCart: "إضافة للسلة",
    outOfStock: "نفذت الكمية",
    rating: "التقييم",
    reviews: "التقييمات",
    supplier: "المورد المزارع",
    details: "تفاصيل المنتج",
    addReview: "إضافة تقييمك",
    ratingRequired: "يرجى تحديد التقييم بالنجوم",
    reviewPlaceholder: "اكتب رأيك الصريح عن جودة هذا المنتج العضوي المحلي...",
    submitReview: "نشر التقييم",
    cartTitle: "سلة التسوق",
    cartEmpty: "سلة التسوق فارغة حالياً. أضف بعض المنتجات الطبيعية!",
    total: "الإجمالي الكلي",
    checkoutBtn: "الذهاب للدفع الآمن",
    checkoutTitle: "الدفع الآمن والتوصيل السريع",
    customerName: "اسم المستلم المكتوب",
    customerPhone: "رقم الجوال لتأكيد التوصيل",
    address: "عنوان التوصيل بالتفصيل",
    paymentMethod: "طريقة الدفع المفضلة",
    madaKnet: "بطاقة مدى / KNET الدفع الآمن",
    creditCard: "بطاقة ائتمانية (Visa / MasterCard)",
    cashOnDelivery: "الدفع عند الاستلام ببطاقة أو نقداً",
    cardNumber: "رقم البطاقة (16 خانة)",
    expiry: "تاريخ الانتهاء",
    cvv: "الرمز السري CVV",
    placeOrder: "إتمام الطلب الآن والدفع الآمن",
    secureNotice: "نظام دفع مشفر وآمن بالكامل بالتعاون مع بوابات الدفع المحلية المعتمدة.",
    trackingTitle: "تتبع مباشر للطلبات",
    noActiveOrders: "لا توجد طلبات نشطة حالياً لتتبعها.",
    orderId: "رقم الطلب",
    orderStatus: "حالة الطلب الحالية",
    orderTime: "وقت الطلب",
    deliveryAddress: "عنوان التوصيل",
    trackMap: "خريطة التوصيل الحي والمباشر",
    chatTitle: "الدعم الذكي الفوري - مزارعنا العضوية",
    chatPlaceholder: "اسألني عن جودة المنتجات، التوصيل، أو المزارع المحلية...",
    chatIntro: "مرحباً بك! أنا مساعدك الذكي العضوي. يسعدني إجابتك عن أي سؤال يخص منتجاتنا المحلية الطازجة ومزارعنا المستدامة.",
    ratingSuccess: "تم إضافة تقييمك بنجاح! شكراً لثقتك.",
    orderSuccess: "تم استلام طلبك بنجاح! جاري التوصيل السريع.",
    reviewsCount: "تقييم",
    unit: "الوحدة",
    stock: "الكمية المتوفرة",
    status_pending: "قيد المراجعة والقبول",
    status_preparing: "جاري تجهيز السلة الطبيعية",
    status_on_way: "جاري التوصيل الطازج الآن",
    status_delivered: "تم التسليم بنجاح بالهناء والعافية",
    activeTracking: "تتبع نشط للسيارة الناقلة",
    estimatedDelivery: "الوقت المقدر للوصول: 25-45 دقيقة"
  },
  en: {
    searchPlaceholder: "Search vegetables, honey, milk, dates...",
    categories: "Categories",
    all: "All",
    veg: "Vegetables",
    dates: "Dates",
    honey: "Honey",
    oil: "Organic Oils",
    dairy: "Dairy & Eggs",
    addToCart: "Add to Cart",
    outOfStock: "Out of Stock",
    rating: "Rating",
    reviews: "Reviews",
    supplier: "Local Supplier",
    details: "Product Details",
    addReview: "Add Your Review",
    ratingRequired: "Please select a star rating",
    reviewPlaceholder: "Write your honest feedback about the quality of this local organic product...",
    submitReview: "Submit Review",
    cartTitle: "Shopping Cart",
    cartEmpty: "Your cart is empty. Add some fresh natural products!",
    total: "Grand Total",
    checkoutBtn: "Proceed to Secure Checkout",
    checkoutTitle: "Secure Payment & Fast Delivery",
    customerName: "Recipient Name",
    customerPhone: "Mobile Number for Confirmation",
    address: "Detailed Delivery Address",
    paymentMethod: "Preferred Payment Method",
    madaKnet: "Mada / KNET Secure Gateway",
    creditCard: "Credit Card (Visa / MasterCard)",
    cashOnDelivery: "Cash/Card on Delivery",
    cardNumber: "Card Number (16 digits)",
    expiry: "Expiry Date",
    cvv: "Security Code (CVV)",
    placeOrder: "Complete Order & Secure Pay",
    secureNotice: "Fully encrypted and secure payment in compliance with approved local gateways.",
    trackingTitle: "Live Order Tracking",
    noActiveOrders: "No active orders found to track.",
    orderId: "Order ID",
    orderStatus: "Current Order Status",
    orderTime: "Order Time",
    deliveryAddress: "Delivery Address",
    trackMap: "Live Tracking Map",
    chatTitle: "Instant Support Chat - Our Organic Farms",
    chatPlaceholder: "Ask me about product quality, delivery, or local farms...",
    chatIntro: "Welcome! I am your Organic AI Assistant. I'm happy to help you with any questions regarding our fresh products and sustainable farms.",
    ratingSuccess: "Review added successfully! Thank you for your feedback.",
    orderSuccess: "Your order has been received successfully! Fast delivery in progress.",
    reviewsCount: "reviews",
    unit: "Unit",
    stock: "Stock available",
    status_pending: "Order Received",
    status_preparing: "Preparing Fresh Basket",
    status_on_way: "Fresh delivery on the way",
    status_delivered: "Delivered successfully, enjoy!",
    activeTracking: "Active delivery vehicle tracking",
    estimatedDelivery: "Estimated delivery time: 25-45 mins"
  }
};

export default function CustomerView({
  products,
  currentLanguage,
  orders,
  onPlaceOrder,
  onAddReview,
  notifications,
  addNotification
}: CustomerViewProps) {
  const t = TRANSLATIONS[currentLanguage];
  const isRtl = currentLanguage === "ar";

  // State Management
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>(" ");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Cart
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);

  // Checkout Form
  const [checkoutName, setCheckoutName] = useState("");
  const [checkoutPhone, setCheckoutPhone] = useState("");
  const [checkoutAddress, setCheckoutAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("mada");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");

  // Review Form
  const [newReviewRating, setNewReviewRating] = useState<number>(5);
  const [newReviewComment, setNewReviewComment] = useState<string>("");
  const [newReviewUser, setNewReviewUser] = useState<string>("");

  // Tracking Order Selected
  const [activeTrackIndex, setActiveTrackIndex] = useState<number>(0);

  // Chat State
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { id: "chat-init", sender: "ai", text: t.chatIntro, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
  ]);
  const [chatInput, setChatInput] = useState<string>("");
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);
  const [isAiTyping, setIsAiTyping] = useState<boolean>(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Quick helper to search with spacing/null safe
  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    const nameToSearch = currentLanguage === "ar" ? product.nameAr : product.nameEn;
    const matchesSearch = nameToSearch.toLowerCase().includes(searchQuery.trim().toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Scroll chat to bottom
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatMessages, isAiTyping]);

  // Shopping Cart Management
  const addToCart = (product: Product) => {
    if (product.stock <= 0) return;
    setCart(prevCart => {
      const existing = prevCart.find(item => item.product.id === product.id);
      if (existing) {
        if (existing.quantity >= product.stock) return prevCart;
        return prevCart.map(item => 
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { product, quantity: 1 }];
    });
    // Visual feedback
    addNotification(
      `تمت إضافة ${product.nameAr} إلى السلة`,
      `Added ${product.nameEn} to Cart`,
      `أضفت بنجاح منتج واحد عالي الجودة إلى سلتك العضوية.`,
      `You successfully added 1 premium product to your organic basket.`,
      'system'
    );
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prevCart => {
      return prevCart.map(item => {
        if (item.product.id === productId) {
          const newQty = item.quantity + delta;
          if (newQty <= 0) return null;
          if (newQty > item.product.stock) return item;
          return { ...item, quantity: newQty };
        }
        return item;
      }).filter(Boolean) as OrderItem[];
    });
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  // Checkout submission
  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkoutName || !checkoutPhone || !checkoutAddress) {
      alert(currentLanguage === 'ar' ? "يرجى تعبئة كافة الحقول المطلوبة!" : "Please fill in all required fields!");
      return;
    }
    onPlaceOrder(cart, checkoutAddress, checkoutName, paymentMethod);
    setCart([]);
    setIsCheckoutOpen(false);
    setIsCartOpen(false);
    setActiveTrackIndex(0); // Track the latest order
    
    // Reset checkout form
    setCheckoutName("");
    setCheckoutPhone("");
    setCheckoutAddress("");
    setCardNumber("");
    setCardExpiry("");
    setCardCvv("");
  };

  // Review submission
  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProduct) return;
    const author = newReviewUser.trim() || (currentLanguage === "ar" ? "مشتري مجهول" : "Anonymous Buyer");
    onAddReview(selectedProduct.id, newReviewRating, newReviewComment, author);
    
    // update locally for visual instant reflection
    const updatedProduct = { ...selectedProduct };
    updatedProduct.reviews = [
      { id: Date.now().toString(), userName: author, rating: newReviewRating, comment: newReviewComment, date: new Date().toISOString().split('T')[0] },
      ...updatedProduct.reviews
    ];
    updatedProduct.reviewsCount += 1;
    updatedProduct.rating = parseFloat(((updatedProduct.rating * (updatedProduct.reviewsCount - 1) + newReviewRating) / updatedProduct.reviewsCount).toFixed(1));
    setSelectedProduct(updatedProduct);

    setNewReviewComment("");
    setNewReviewUser("");
    setNewReviewRating(5);
  };

  // AI Chat Communication
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg: ChatMessage = {
      id: `chat-u-${Date.now()}`,
      sender: "user",
      text: chatInput,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMsg]);
    const promptToSend = chatInput;
    setChatInput("");
    setIsAiTyping(true);

    try {
      const conversationHistory = [...chatMessages, userMsg].map(m => ({
        sender: m.sender === "user" ? "user" : "ai",
        text: m.text
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: conversationHistory,
          currentLanguage: currentLanguage
        })
      });

      const data = await res.json();
      
      const aiMsg: ChatMessage = {
        id: `chat-ai-${Date.now()}`,
        sender: "ai",
        text: data.text,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setChatMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      console.error("Chat API error:", err);
      // Fallback
      const aiMsg: ChatMessage = {
        id: `chat-ai-${Date.now()}`,
        sender: "ai",
        text: currentLanguage === "ar" ? "أنا هنا لخدمتك دائماً، نوصي بتوصيل طلباتنا العضوية في غضون ساعتين للحفاظ على نضارتها وجودتها الفائقة!" : "I am here to serve you. We recommend our fresh organic product deliveries within 2 hours to preserve absolute freshness!",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages(prev => [...prev, aiMsg]);
    } finally {
      setIsAiTyping(false);
    }
  };

  // Select an order to track
  const currentTrackingOrder = orders[activeTrackIndex];

  return (
    <div className={`space-y-8 ${isRtl ? "text-right font-sans" : "text-left font-sans"}`}>
      
      {/* Search and Hero Block */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-transparent border border-emerald-500/10 p-6 md:p-8">
        <div className="relative z-10 max-w-2xl space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
            <Sparkles className="w-3.5 h-3.5" />
            {currentLanguage === 'ar' ? "ضمان العضوية والنضارة المحلية بنسبة 100%" : "Guaranteed 100% Organic & Local Freshness"}
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-800 dark:text-slate-100 leading-tight">
            {currentLanguage === 'ar' 
              ? "تسوق منتجات عضوية طازجة من مزارعنا المحلية مباشرة لباب بيتك"
              : "Shop fresh organic food directly from local farms to your home"}
          </h1>
          <p className="text-sm md:text-base text-slate-600 dark:text-slate-400">
            {currentLanguage === 'ar'
              ? "ندعم صغار المزارعين والموردين المحليين لنوفر لك غذاءً طبيعياً وصحياً وخالياً تماماً من الهرمونات والمبيدات."
              : "We support small local farmers to deliver premium organic produce directly to you, free from pesticides."}
          </p>

          {/* Quick Search */}
          <div className="relative max-w-lg pt-2">
            <div className={`absolute inset-y-0 ${isRtl ? "right-3" : "left-3"} top-2 flex items-center pointer-events-none text-slate-400`}>
              <Search className="w-5 h-5" />
            </div>
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchQuery === " " ? "" : searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full py-3 ${isRtl ? "pr-10 pl-4" : "pl-10 pr-4"} rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm transition`}
            />
          </div>
        </div>
        <div className="absolute right-0 bottom-0 opacity-10 dark:opacity-5 pointer-events-none max-w-sm">
          <ShoppingCart className="w-64 h-64 text-emerald-600" />
        </div>
      </div>

      {/* Main Grid: Storefront Content & Interactive Widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left/Sidebar: Category Filters & Mini Orders Tracker */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-800 dark:text-slate-200 text-base border-b border-slate-100 dark:border-slate-800 pb-2">
              {t.categories}
            </h3>
            <div className="flex flex-col gap-1">
              {[
                { id: "all", label: t.all },
                { id: "veg", label: t.veg },
                { id: "dates", label: t.dates },
                { id: "honey", label: t.honey },
                { id: "oil", label: t.oil },
                { id: "dairy", label: t.dairy }
              ].map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm transition font-medium ${
                    selectedCategory === category.id
                      ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400"
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                  }`}
                >
                  <span>{category.label}</span>
                  {selectedCategory === category.id && <span className="w-2 h-2 rounded-full bg-emerald-500" />}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Active Orders Widget */}
          {orders.length > 0 && (
            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-emerald-500" />
                  {t.trackingTitle}
                </h3>
                <span className="text-xs bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full font-bold dark:bg-emerald-950/40 dark:text-emerald-400">
                  {orders.length}
                </span>
              </div>
              <div className="space-y-3">
                {orders.map((order, idx) => (
                  <button
                    key={order.id}
                    onClick={() => setActiveTrackIndex(idx)}
                    className={`w-full p-3 rounded-xl border text-right transition flex flex-col gap-1.5 ${
                      activeTrackIndex === idx
                        ? "border-emerald-500 bg-emerald-50/20 dark:bg-emerald-950/10"
                        : "border-slate-100 dark:border-slate-800 hover:border-slate-200"
                    }`}
                  >
                    <div className="flex items-center justify-between w-full text-xs">
                      <span className="font-bold text-slate-700 dark:text-slate-300">#{order.id}</span>
                      <span className="text-slate-400">{order.date}</span>
                    </div>
                    <div className="flex items-center justify-between w-full text-xs">
                      <span className="text-slate-500">
                        {order.items.length} {currentLanguage === 'ar' ? "منتجات" : "items"}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full font-semibold ${
                        order.status === 'delivered' 
                          ? 'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300'
                          : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                      }`}>
                        {t[`status_${order.status}`]}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Content Area: Products Grid & Tracking Layout */}
        <div className="lg:col-span-3 space-y-8">
          
          {/* Tracking Map Dashboard Section */}
          {currentTrackingOrder && (
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
                <div>
                  <h2 className="text-lg font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    {t.trackingTitle} - #{currentTrackingOrder.id}
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {t.orderTime}: {currentTrackingOrder.date} | {t.customerName}: {currentTrackingOrder.customerName}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-slate-700 dark:text-slate-300">
                    {t.total}: <span className="text-emerald-600 font-extrabold">{currentTrackingOrder.total.toFixed(2)} د.أ</span>
                  </span>
                </div>
              </div>

              {/* Milestones Flow */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 relative">
                {currentTrackingOrder.trackingMilestones.map((milestone, idx) => {
                  const isCompleted = milestone.completed || 
                    (currentTrackingOrder.status === 'delivered') ||
                    (currentTrackingOrder.status === 'on_way' && milestone.status !== 'delivered') ||
                    (currentTrackingOrder.status === 'preparing' && (milestone.status === 'pending' || milestone.status === 'preparing')) ||
                    (currentTrackingOrder.status === 'pending' && milestone.status === 'pending');

                  return (
                    <div key={idx} className="flex flex-col items-center text-center space-y-2 p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                        isCompleted
                          ? "bg-emerald-500 text-white"
                          : "bg-slate-200 text-slate-400 dark:bg-slate-800 dark:text-slate-600"
                      }`}>
                        {idx + 1}
                      </div>
                      <span className={`text-xs font-bold ${isCompleted ? "text-slate-800 dark:text-slate-200" : "text-slate-400"}`}>
                        {t[`status_${milestone.status}`]}
                      </span>
                      <span className="text-[10px] text-slate-400">{milestone.time}</span>
                    </div>
                  );
                })}
              </div>

              {/* Map Simulator */}
              {currentTrackingOrder.status !== 'delivered' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-400 bg-emerald-50/50 dark:bg-emerald-950/20 px-4 py-2.5 rounded-lg border border-emerald-500/10">
                    <span className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                      {t.activeTracking}
                    </span>
                    <span>{t.estimatedDelivery}</span>
                  </div>
                  
                  {/* Styled Beautiful Map Simulation using pure HTML SVG */}
                  <div className="relative w-full h-48 bg-slate-100 dark:bg-slate-950 rounded-xl overflow-hidden border border-slate-200/60 dark:border-slate-800">
                    <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                      {/* Grid background */}
                      <defs>
                        <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(16, 185, 129, 0.05)" strokeWidth="1" />
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#grid)" />
                      
                      {/* Delivery Path (S-Curve) */}
                      <path 
                        d="M 50,120 Q 150,40 250,110 T 450,80 T 650,130" 
                        fill="none" 
                        stroke="#e2e8f0" 
                        strokeWidth="8" 
                        strokeLinecap="round"
                        className="dark:stroke-slate-800"
                      />
                      <path 
                        d="M 50,120 Q 150,40 250,110 T 450,80 T 650,130" 
                        fill="none" 
                        stroke="#10b981" 
                        strokeWidth="6" 
                        strokeLinecap="round"
                        strokeDasharray="600"
                        strokeDashoffset={
                          currentTrackingOrder.status === 'pending' ? "500" :
                          currentTrackingOrder.status === 'preparing' ? "350" :
                          currentTrackingOrder.status === 'on_way' ? "150" : "0"
                        }
                        className="transition-all duration-1000 ease-in-out"
                      />

                      {/* Map Points */}
                      {/* Start: Supplier */}
                      <circle cx="50" cy="120" r="8" fill="#10b981" />
                      <circle cx="50" cy="120" r="14" fill="#10b981" fillOpacity="0.2" className="animate-pulse" />
                      
                      {/* End: Customer */}
                      <circle cx="650" cy="130" r="8" fill="#ef4444" />
                      <circle cx="650" cy="130" r="14" fill="#ef4444" fillOpacity="0.2" />

                      {/* Moving Car Pin */}
                      {true && (
                        <g 
                          transform={
                            currentTrackingOrder.status === 'pending' ? "translate(100, 75)" :
                            currentTrackingOrder.status === 'preparing' ? "translate(250, 110)" :
                            "translate(470, 85)"
                          }
                          className="transition-all duration-1000"
                        >
                          <circle cx="0" cy="0" r="16" fill="#10b981" />
                          <path d="M-6,-4 L6,-4 L4,2 L-4,2 Z" fill="white" />
                          <circle cx="-3" cy="4" r="2" fill="white" />
                          <circle cx="3" cy="4" r="2" fill="white" />
                        </g>
                      )}
                    </svg>

                    {/* Overlay Text/Labels */}
                    <div className="absolute top-3 left-3 bg-white/90 dark:bg-slate-900/90 text-[10px] font-bold px-2.5 py-1 rounded-md shadow-sm border border-slate-100 dark:border-slate-800">
                      📍 {t.supplier}: {currentTrackingOrder.items[0]?.product.supplierAr}
                    </div>
                    <div className="absolute bottom-3 right-3 bg-white/90 dark:bg-slate-900/90 text-[10px] font-bold px-2.5 py-1 rounded-md shadow-sm border border-slate-100 dark:border-slate-800">
                      🏡 {t.deliveryAddress}: {currentTrackingOrder.address}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Organic Products Catalog Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800/80 hover:border-emerald-500/20 dark:hover:border-emerald-500/20 shadow-sm hover:shadow-md transition duration-300 flex flex-col overflow-hidden group"
                >
                  {/* Card Image */}
                  <div className="relative aspect-video w-full overflow-hidden bg-slate-100 dark:bg-slate-950">
                    <img
                      src={product.image}
                      alt={currentLanguage === 'ar' ? product.nameAr : product.nameEn}
                      className="object-cover w-full h-full group-hover:scale-105 transition duration-500"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Category Label */}
                    <div className={`absolute top-3 ${isRtl ? "right-3" : "left-3"} bg-emerald-500 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full shadow-sm`}>
                      {t[product.category as keyof typeof t] || product.category}
                    </div>

                    {/* Stock Alert */}
                    {product.stock <= 5 && product.stock > 0 && (
                      <div className={`absolute bottom-3 ${isRtl ? "left-3" : "right-3"} bg-amber-500 text-white text-[9px] font-bold px-2 py-0.5 rounded`}>
                        {currentLanguage === 'ar' ? `متبقي ${product.stock} فقط!` : `${product.stock} left!`}
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      {/* Name & Supplier */}
                      <div className="space-y-0.5">
                        <h4 className="font-bold text-slate-800 dark:text-slate-100 group-hover:text-emerald-600 transition text-sm">
                          {currentLanguage === 'ar' ? product.nameAr : product.nameEn}
                        </h4>
                        <p className="text-[10px] text-slate-400">
                          🚜 {currentLanguage === 'ar' ? product.supplierAr : product.supplierEn}
                        </p>
                      </div>

                      {/* Ratings */}
                      <div className="flex items-center gap-1 mt-2">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                          {product.rating}
                        </span>
                        <span className="text-[10px] text-slate-400">
                          ({product.reviewsCount} {t.reviewsCount})
                        </span>
                      </div>
                    </div>

                    {/* Price and Action */}
                    <div className="flex items-center justify-between border-t border-slate-50 dark:border-slate-800/60 pt-3">
                      <div>
                        <span className="text-sm font-black text-emerald-600">
                          {product.price.toFixed(2)} د.أ
                        </span>
                        <span className="text-[10px] text-slate-400 block">
                          / {currentLanguage === 'ar' ? product.unitAr : product.unitEn}
                        </span>
                      </div>

                      {/* CTA Buttons */}
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => setSelectedProduct(product)}
                          className="p-1.5 rounded-lg border border-slate-100 dark:border-slate-800 text-slate-400 hover:text-emerald-500 hover:bg-emerald-50/50 transition"
                        >
                          <MessageSquare className="w-4 h-4" />
                        </button>
                        
                        {product.stock > 0 ? (
                          <button
                            onClick={() => addToCart(product)}
                            className="bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white text-xs font-bold py-1.5 px-3 rounded-lg transition"
                          >
                            {t.addToCart}
                          </button>
                        ) : (
                          <span className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-400 font-bold px-2.5 py-1.5 rounded-lg">
                            {t.outOfStock}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Floating Shopping Cart Drawer Trigger */}
      {cart.length > 0 && (
        <div className="fixed bottom-6 left-6 z-40">
          <button
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 font-extrabold animate-bounce"
          >
            <ShoppingCart className="w-5 h-5" />
            <span>
              {cart.reduce((sum, i) => sum + i.quantity, 0)} - {cartTotal.toFixed(2)} د.أ
            </span>
          </button>
        </div>
      )}

      {/* Product Detail & Review Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-slate-900 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-800 flex flex-col max-h-[85vh]"
          >
            {/* Modal Header */}
            <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <h3 className="font-extrabold text-slate-800 dark:text-slate-100 text-base">
                {t.details}
              </h3>
              <button 
                onClick={() => setSelectedProduct(null)}
                className="p-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-slate-600 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="overflow-y-auto p-6 space-y-6 flex-1">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Visual */}
                <div className="aspect-video md:aspect-square rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-950 border border-slate-100 dark:border-slate-800">
                  <img
                    src={selectedProduct.image}
                    alt={currentLanguage === 'ar' ? selectedProduct.nameAr : selectedProduct.nameEn}
                    className="object-cover w-full h-full"
                    referrerPolicy="no-referrer"
                  />
                </div>
                {/* Description */}
                <div className="space-y-4">
                  <div className="space-y-1">
                    <h2 className="text-xl font-extrabold text-slate-800 dark:text-slate-100">
                      {currentLanguage === 'ar' ? selectedProduct.nameAr : selectedProduct.nameEn}
                    </h2>
                    <p className="text-xs text-emerald-600 font-bold">
                      🚜 {t.supplier}: {currentLanguage === 'ar' ? selectedProduct.supplierAr : selectedProduct.supplierEn}
                    </p>
                  </div>

                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {currentLanguage === 'ar' ? selectedProduct.descriptionAr : selectedProduct.descriptionEn}
                  </p>

                  <div className="bg-slate-50 dark:bg-slate-800/40 p-3 rounded-xl space-y-1">
                    <div className="flex justify-between text-xs text-slate-500">
                      <span>{t.unit}</span>
                      <span className="font-bold text-slate-800 dark:text-slate-200">
                        {currentLanguage === 'ar' ? selectedProduct.unitAr : selectedProduct.unitEn}
                      </span>
                    </div>
                    <div className="flex justify-between text-xs text-slate-500">
                      <span>{t.stock}</span>
                      <span className="font-bold text-slate-800 dark:text-slate-200">
                        {selectedProduct.stock} {currentLanguage === 'ar' ? selectedProduct.unitAr : selectedProduct.unitEn}
                      </span>
                    </div>
                    <div className="flex justify-between text-xs pt-1 border-t border-slate-200/40">
                      <span className="font-black text-emerald-600 text-sm">
                        {selectedProduct.price.toFixed(2)} د.أ
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Reviews List & Write Section */}
              <div className="border-t border-slate-100 dark:border-slate-800 pt-6 space-y-6">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm flex items-center gap-1.5">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    {t.reviews} ({selectedProduct.reviews.length})
                  </h4>
                </div>

                {/* Review Form */}
                <form onSubmit={handleReviewSubmit} className="bg-slate-50 dark:bg-slate-800/40 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-4">
                  <h5 className="font-bold text-slate-700 dark:text-slate-300 text-xs">
                    ✍️ {t.addReview}
                  </h5>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewReviewRating(star)}
                        className="p-0.5 text-amber-400 hover:scale-110 transition"
                      >
                        <Star className={`w-5 h-5 ${star <= newReviewRating ? "fill-amber-400" : ""}`} />
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder={currentLanguage === 'ar' ? "اسمك الكريم" : "Your Name"}
                      value={newReviewUser}
                      onChange={(e) => setNewReviewUser(e.target.value)}
                      className="w-full p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs"
                      required
                    />
                    <button
                      type="submit"
                      className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-2.5 px-4 rounded-lg transition"
                    >
                      {t.submitReview}
                    </button>
                  </div>
                  <textarea
                    placeholder={t.reviewPlaceholder}
                    rows={2}
                    value={newReviewComment}
                    onChange={(e) => setNewReviewComment(e.target.value)}
                    className="w-full p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs"
                    required
                  />
                </form>

                {/* Reviews List */}
                <div className="space-y-3">
                  {selectedProduct.reviews.map((rev) => (
                    <div key={rev.id} className="p-3 bg-slate-50/50 dark:bg-slate-800/20 rounded-xl space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-slate-700 dark:text-slate-300">{rev.userName}</span>
                        <span className="text-slate-400">{rev.date}</span>
                      </div>
                      <div className="flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className={`w-3 h-3 ${i < rev.rating ? "fill-amber-400 text-amber-400" : "text-slate-200"}`} />
                        ))}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        {rev.comment}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Cart Drawer Modal */}
      {isCartOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex justify-end">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 h-full flex flex-col p-6 shadow-2xl">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
              <h3 className="font-extrabold text-slate-800 dark:text-slate-100 text-base flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-emerald-500" />
                {t.cartTitle}
              </h3>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto py-4 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-12 space-y-4">
                  <ShoppingCart className="w-12 h-12 text-slate-300 mx-auto" />
                  <p className="text-sm text-slate-400 max-w-xs mx-auto">{t.cartEmpty}</p>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.product.id} className="flex gap-3 p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-100 dark:border-slate-800">
                    <img
                      src={item.product.image}
                      alt={currentLanguage === 'ar' ? item.product.nameAr : item.product.nameEn}
                      className="w-16 h-16 rounded-lg object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1 space-y-1">
                      <h4 className="font-bold text-slate-800 dark:text-slate-100 text-xs">
                        {currentLanguage === 'ar' ? item.product.nameAr : item.product.nameEn}
                      </h4>
                      <p className="text-[10px] text-emerald-600">
                        {item.product.price.toFixed(2)} د.أ / {currentLanguage === 'ar' ? item.product.unitAr : item.product.unitEn}
                      </p>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.product.id, -1)}
                          className="p-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-md"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, 1)}
                          className="p-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-md"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="border-t border-slate-100 dark:border-slate-800 pt-4 space-y-4">
                <div className="flex justify-between items-center text-sm font-bold text-slate-800 dark:text-slate-100">
                  <span>{t.total}</span>
                  <span className="text-emerald-600 text-base">{cartTotal.toFixed(2)} د.أ</span>
                </div>
                <button
                  onClick={() => setIsCheckoutOpen(true)}
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm py-3 rounded-xl transition shadow"
                >
                  {t.checkoutBtn}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Checkout Screen Modal */}
      {isCheckoutOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-slate-900 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-800 flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <h3 className="font-extrabold text-slate-800 dark:text-slate-100 text-base flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-500" />
                {t.checkoutTitle}
              </h3>
              <button 
                onClick={() => setIsCheckoutOpen(false)}
                className="p-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-slate-600 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleCheckoutSubmit} className="overflow-y-auto p-6 space-y-5 flex-1">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">{t.customerName} *</label>
                <input
                  type="text"
                  required
                  placeholder={currentLanguage === 'ar' ? "مثال: عبد العزيز المالكي" : "e.g. Abdulaziz Al-Malki"}
                  value={checkoutName}
                  onChange={(e) => setCheckoutName(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">{t.customerPhone} *</label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. +966 500 000 000"
                  value={checkoutPhone}
                  onChange={(e) => setCheckoutPhone(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">{t.address} *</label>
                <textarea
                  required
                  placeholder={currentLanguage === 'ar' ? "الحي، الشارع، المبنى، رقم الشقة" : "District, Street, Building, Apartment No."}
                  value={checkoutAddress}
                  onChange={(e) => setCheckoutAddress(e.target.value)}
                  rows={2}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">{t.paymentMethod}</label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("mada")}
                    className={`p-2.5 rounded-xl border text-center transition flex flex-col items-center gap-1.5 ${
                      paymentMethod === "mada"
                        ? "border-emerald-500 bg-emerald-50/20 text-emerald-700"
                        : "border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400"
                    }`}
                  >
                    <CreditCard className="w-4 h-4 text-emerald-500" />
                    <span className="text-[10px] font-bold">{t.madaKnet}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("credit")}
                    className={`p-2.5 rounded-xl border text-center transition flex flex-col items-center gap-1.5 ${
                      paymentMethod === "credit"
                        ? "border-emerald-500 bg-emerald-50/20 text-emerald-700"
                        : "border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400"
                    }`}
                  >
                    <CreditCard className="w-4 h-4 text-emerald-500" />
                    <span className="text-[10px] font-bold">{t.creditCard}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("cod")}
                    className={`p-2.5 rounded-xl border text-center transition flex flex-col items-center gap-1.5 ${
                      paymentMethod === "cod"
                        ? "border-emerald-500 bg-emerald-50/20 text-emerald-700"
                        : "border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400"
                    }`}
                  >
                    <Truck className="w-4 h-4 text-emerald-500" />
                    <span className="text-[10px] font-bold">{t.cashOnDelivery}</span>
                  </button>
                </div>
              </div>

              {/* Secure payment fields for card option */}
              {paymentMethod !== "cod" && (
                <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-3">
                  <div className="space-y-1">
                    <input
                      type="text"
                      required
                      placeholder={t.cardNumber}
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      maxLength={16}
                      className="w-full p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      required
                      placeholder={t.expiry}
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      maxLength={5}
                      className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs"
                    />
                    <input
                      type="password"
                      required
                      placeholder={t.cvv}
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value)}
                      maxLength={3}
                      className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs"
                    />
                  </div>
                </div>
              )}

              <div className="text-[10px] text-slate-400 flex items-start gap-1">
                <AlertCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>{t.secureNotice}</span>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm py-3 rounded-xl transition shadow"
                >
                  {t.placeOrder}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Persistent Customer Support AI Chat Widget */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setIsChatOpen(!isChatOpen)}
          className="flex items-center justify-center w-12 h-12 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
        >
          {isChatOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6 animate-pulse" />}
        </button>

        {isChatOpen && (
          <div className={`absolute bottom-16 ${isRtl ? "left-0" : "right-0"} w-80 md:w-96 bg-white dark:bg-slate-900 h-96 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden`}>
            {/* Header */}
            <div className="bg-emerald-600 p-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bot className="w-5 h-5" />
                <div>
                  <h4 className="font-extrabold text-xs">{t.chatTitle}</h4>
                  <span className="text-[9px] text-emerald-100 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-ping" />
                    {currentLanguage === 'ar' ? 'نشط الآن للخدمة' : 'Online now'}
                  </span>
                </div>
              </div>
              <button onClick={() => setIsChatOpen(false)} className="text-white hover:text-emerald-100">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {chatMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-2 max-w-[85%] ${
                    msg.sender === "user" ? `${isRtl ? "mr-auto flex-row-reverse" : "ml-auto"}` : ""
                  }`}
                >
                  {msg.sender === "ai" && (
                    <div className="w-6 h-6 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0 border border-emerald-500/10">
                      <Bot className="w-3.5 h-3.5" />
                    </div>
                  )}
                  <div className={`p-2.5 rounded-xl text-xs space-y-1 ${
                    msg.sender === "user"
                      ? "bg-emerald-600 text-white rounded-br-none"
                      : "bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-bl-none border border-slate-100 dark:border-slate-800"
                  }`}>
                    <p className="leading-relaxed">{msg.text}</p>
                    <span className="text-[8px] text-slate-300 block text-right">{msg.time}</span>
                  </div>
                </div>
              ))}
              {isAiTyping && (
                <div className="flex gap-2 max-w-[85%]">
                  <div className="w-6 h-6 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0 border border-emerald-500/10">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                  <div className="p-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs rounded-bl-none border border-slate-100 dark:border-slate-800 flex items-center gap-1">
                    <RefreshCw className="w-3.5 h-3.5 text-emerald-500 animate-spin" />
                    <span className="text-slate-400 text-[10px]">
                      {currentLanguage === 'ar' ? 'جاري كتابة الرد الطبيعي...' : 'Typing response...'}
                    </span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Input Form */}
            <form onSubmit={handleSendMessage} className="p-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 flex gap-2">
              <input
                type="text"
                placeholder={t.chatPlaceholder}
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                className="flex-1 px-3 py-2 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-xl text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none"
              />
              <button
                type="submit"
                className="p-2 bg-emerald-600 text-white rounded-xl hover:bg-emerald-500 transition"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </div>

    </div>
  );
}
