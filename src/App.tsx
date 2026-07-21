import React, { useState, useEffect } from "react";
import { 
  Sun, Moon, Globe, ShieldAlert, Users, ShoppingBag, 
  UserCheck, Bell, LogIn, CheckCircle2, ChevronRight, X, Sparkles, Bot, LogOut
} from "lucide-react";
import { Product, Order, Notification, UserRole, AppLanguage, OrderItem, OrderStatus } from "./types";
import { INITIAL_PRODUCTS } from "./data";
import CustomerView from "./components/CustomerView";
import VendorView from "./components/VendorView";
import AdminView from "./components/AdminView";
import { motion, AnimatePresence } from "motion/react";

// Real Firebase integrations
import { db, auth, googleProvider, handleFirestoreError, OperationType } from "./firebase";
import { onAuthStateChanged, signInWithPopup, signOut } from "firebase/auth";
import { collection, doc, setDoc, updateDoc, deleteDoc, onSnapshot } from "firebase/firestore";

export default function App() {
  // Global App States
  const [currentRole, setCurrentRole] = useState<UserRole>("customer");
  const [currentLanguage, setCurrentLanguage] = useState<AppLanguage>("ar");
  const [darkMode, setDarkMode] = useState<boolean>(false);
  
  // Real Database States (synchronized with Firebase)
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  // Floating Toast Alert
  const [activeToast, setActiveToast] = useState<{ titleAr: string; titleEn: string; bodyAr: string; bodyEn: string } | null>(null);

  // Real Auth States
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userSession, setUserSession] = useState<{ name: string; email: string; avatar: string } | null>(null);
  const [isLoginLoading, setIsLoginLoading] = useState(false);

  // Notification Indicator count
  const [showNotificationsList, setShowNotificationsList] = useState(false);

  // Listen to Products in real-time
  useEffect(() => {
    const q = collection(db, "products");
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const prodsList: Product[] = [];
      snapshot.forEach((doc) => {
        prodsList.push(doc.data() as Product);
      });
      if (prodsList.length === 0) {
        // Seed initial products to Firestore
        INITIAL_PRODUCTS.forEach(async (p) => {
          try {
            await setDoc(doc(db, "products", p.id), p);
          } catch (err) {
            console.error("Seeding products failed", err);
          }
        });
      } else {
        setProducts(prodsList);
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, "products");
    });
    return () => unsubscribe();
  }, []);

  // Listen to Notifications in real-time
  useEffect(() => {
    const q = collection(db, "notifications");
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const notifiesList: Notification[] = [];
      snapshot.forEach((doc) => {
        notifiesList.push(doc.data() as Notification);
      });
      if (notifiesList.length === 0) {
        const initialNotify: Notification = {
          id: "notify-1",
          titleAr: "مرحباً بك في سوق العضوي المحلي! 🌾",
          titleEn: "Welcome to Local Organic Market! 🌾",
          bodyAr: "نحن سعداء بانضمامك إلينا. جميع منتجاتنا طازجة ومضمونة المصدر بنسبة 100%.",
          bodyEn: "We are thrilled to have you. All our products are 100% fresh and certified organic.",
          time: "منذ دقيقة",
          type: "system",
          read: false
        };
        try {
          setDoc(doc(db, "notifications", initialNotify.id), initialNotify);
        } catch (err) {
          console.error("Seeding notifications failed", err);
        }
      } else {
        notifiesList.sort((a, b) => b.id.localeCompare(a.id));
        setNotifications(notifiesList);
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, "notifications");
    });
    return () => unsubscribe();
  }, []);

  // Listen to Orders in real-time (only if signed in)
  useEffect(() => {
    if (!isLoggedIn) {
      setOrders([]);
      return;
    }
    const q = collection(db, "orders");
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const ordersList: Order[] = [];
      snapshot.forEach((doc) => {
        ordersList.push(doc.data() as Order);
      });
      if (ordersList.length === 0) {
        const initialOrder: Order = {
          id: "ORG-8492",
          date: new Date().toLocaleDateString(),
          customerName: "سليمان العبد الله",
          address: "المملكة العربية السعودية، الرياض، حي النخيل، شارع الأمير نايف",
          paymentMethod: "mada",
          total: 19.00,
          status: "preparing",
          items: [
            { product: INITIAL_PRODUCTS[0], quantity: 2 },
            { product: INITIAL_PRODUCTS[2], quantity: 1 }
          ],
          trackingMilestones: [
            { status: "pending", time: "10:30 ص", completed: true },
            { status: "preparing", time: "10:45 ص", completed: true },
            { status: "on_way", time: "---", completed: false },
            { status: "delivered", time: "---", completed: false }
          ]
        };
        try {
          setDoc(doc(db, "orders", initialOrder.id), initialOrder);
        } catch (err) {
          console.error("Seeding orders failed", err);
        }
      } else {
        ordersList.sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
        setOrders(ordersList);
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, "orders");
    });
    return () => unsubscribe();
  }, [isLoggedIn]);

  // Real Auth Listener
  useEffect(() => {
    return onAuthStateChanged(auth, (user) => {
      if (user) {
        setIsLoggedIn(true);
        setUserSession({
          name: user.displayName || "مستخدم عضوي",
          email: user.email || "",
          avatar: user.photoURL || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150"
        });
      } else {
        setIsLoggedIn(false);
        setUserSession(null);
      }
    });
  }, []);

  // Dark Mode Class Toggle
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  // Add notification function (writing to Firestore)
  const addNotification = async (
    titleAr: string,
    titleEn: string,
    bodyAr: string,
    bodyEn: string,
    type: 'status' | 'stock' | 'system'
  ) => {
    const newNotify: Notification = {
      id: `notify-${Date.now()}`,
      titleAr,
      titleEn,
      bodyAr,
      bodyEn,
      time: currentLanguage === 'ar' ? 'الآن' : 'Just now',
      type,
      read: false
    };
    try {
      await setDoc(doc(db, "notifications", newNotify.id), newNotify);
      
      // Trigger floating toast alert immediately
      setActiveToast({ titleAr, titleEn, bodyAr, bodyEn });
      setTimeout(() => setActiveToast(null), 6000);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `notifications/${newNotify.id}`);
    }
  };

  // Vendor Functions (writing to Firestore)
  const handleAddProduct = async (newProd: Omit<Product, "id" | "reviews" | "rating" | "reviewsCount">) => {
    const fullProduct: Product = {
      ...newProd,
      id: `prod-${Date.now()}`,
      rating: 5.0,
      reviewsCount: 0,
      reviews: []
    };
    try {
      await setDoc(doc(db, "products", fullProduct.id), fullProduct);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `products/${fullProduct.id}`);
    }
  };

  const handleUpdateProductStock = async (productId: string, newStock: number) => {
    const p = products.find(prod => prod.id === productId);
    if (!p) return;
    try {
      if (currentRole === "vendor" || currentRole === "admin") {
        await updateDoc(doc(db, "products", productId), { stock: newStock });
        if (newStock <= 5 && p.stock > 5) {
          addNotification(
            `مخزون حرج لمنتج ${p.nameAr}`,
            `Critical stock alert for ${p.nameEn}`,
            `تنبيه! انخفض مخزون ${p.nameAr} إلى ${newStock} وحدات فقط. يرجى تزويد المخزن لتفادي نفاذ المنتجات.`,
            `Warning! Stock for ${p.nameEn} dropped to ${newStock} units. Please replenish immediately.`,
            'stock'
          );
        }
      } else {
        // Fallback for customers: update stock in-memory only since Firestore rules prevent direct customer edits to products
        setProducts(prev => prev.map(prod => prod.id === productId ? { ...prod, stock: newStock } : prod));
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `products/${productId}`);
    }
  };

  const handleUpdateProductPrice = async (productId: string, newPrice: number) => {
    try {
      await updateDoc(doc(db, "products", productId), { price: newPrice });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `products/${productId}`);
    }
  };

  const handleDeleteProduct = async (productId: string) => {
    try {
      await deleteDoc(doc(db, "products", productId));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `products/${productId}`);
    }
  };

  // Customer review added (writing to Firestore)
  const handleAddReview = async (productId: string, rating: number, comment: string, userName: string) => {
    const p = products.find(prod => prod.id === productId);
    if (p) {
      const newReview = { id: `rev-${Date.now()}`, userName, rating, comment, date: new Date().toISOString().split('T')[0] };
      const updatedReviews = [newReview, ...p.reviews];
      const updatedReviewsCount = p.reviewsCount + 1;
      const updatedRating = parseFloat(((p.rating * p.reviewsCount + rating) / updatedReviewsCount).toFixed(1));
      
      try {
        await updateDoc(doc(db, "products", productId), {
          reviews: updatedReviews,
          reviewsCount: updatedReviewsCount,
          rating: updatedRating
        });
        
        addNotification(
          `تقييم جديد لـ ${p.nameAr}`,
          `New Review for ${p.nameEn}`,
          `تمت إضافة تقييم ${rating} نجوم بواسطة ${userName}: "${comment}"`,
          `New ${rating} star review added by ${userName}: "${comment}"`,
          'system'
        );
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `products/${productId}`);
      }
    }
  };

  // Order Placement (writing to Firestore)
  const handlePlaceOrder = async (items: OrderItem[], address: string, name: string, paymentMethod: string) => {
    const orderId = `ORG-${Math.floor(1000 + Math.random() * 9000)}`;
    const totalValue = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

    const newOrder: Order = {
      id: orderId,
      date: new Date().toLocaleDateString(),
      customerName: name,
      address: address,
      paymentMethod: paymentMethod,
      total: totalValue,
      status: "pending",
      items: items,
      trackingMilestones: [
        { status: "pending", time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), completed: true },
        { status: "preparing", time: "---", completed: false },
        { status: "on_way", time: "---", completed: false },
        { status: "delivered", time: "---", completed: false }
      ]
    };

    // Update stock levels
    items.forEach(async (item) => {
      const p = products.find(prod => prod.id === item.product.id);
      if (p) {
        await handleUpdateProductStock(p.id, Math.max(0, p.stock - item.quantity));
      }
    });

    try {
      await setDoc(doc(db, "orders", orderId), newOrder);
      
      addNotification(
        `تم استلام طلبك العضوي #${orderId}`,
        `Organic Order #${orderId} Received`,
        `شكراً لك ${name}! تم تسجيل طلبك بقيمة ${totalValue.toFixed(2)} د.أ وجاري مراجعته من قبل المورد المعتمد للتسليم السريع.`,
        `Thank you ${name}! Your order worth ${totalValue.toFixed(2)} JOD has been registered and is being reviewed for fast delivery.`,
        'status'
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `orders/${orderId}`);
    }
  };

  // Admin status update (writing to Firestore)
  const handleUpdateOrderStatus = async (orderId: string, nextStatus: OrderStatus) => {
    const o = orders.find(ord => ord.id === orderId);
    if (o) {
      const updatedMilestones = o.trackingMilestones.map(m => {
        if (m.status === nextStatus) {
          return { ...m, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), completed: true };
        }
        if (
          (nextStatus === 'preparing' && m.status === 'pending') ||
          (nextStatus === 'on_way' && (m.status === 'pending' || m.status === 'preparing')) ||
          (nextStatus === 'delivered')
        ) {
          return { ...m, completed: true };
        }
        return m;
      });

      try {
        await updateDoc(doc(db, "orders", orderId), {
          status: nextStatus,
          trackingMilestones: updatedMilestones
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `orders/${orderId}`);
      }
    }
  };

  // Real Google Sign-In with popup, falling back securely
  const handleSocialLogin = async (platform: 'google' | 'facebook' | 'apple') => {
    setIsLoginLoading(true);
    try {
      if (platform === 'google') {
        await signInWithPopup(auth, googleProvider);
      } else {
        // Safe simulator fallback for other socials
        const mockUser = { name: "عبد العزيز المالكي", email: "abdulaziz@organic.local", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150" };
        setIsLoggedIn(true);
        setUserSession(mockUser);
      }
      setIsLoginModalOpen(false);

      addNotification(
        `أهلاً بك معنا! 👋`,
        `Welcome to the Community! 👋`,
        `تم تسجيل دخولك بنجاح وسرعة فائقة. استمتع بتجربة تسوق عضوية مميزة ومخصصة لك.`,
        `Successfully logged in. Enjoy your customized healthy shopping experience.`,
        'system'
      );
    } catch (error) {
      console.error("Login failed: ", error);
    } finally {
      setIsLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout failed: ", error);
    }
    setIsLoggedIn(false);
    setUserSession(null);
    addNotification(
      "تم تسجيل الخروج",
      "Logged Out Successfully",
      "نأمل رؤيتك قريباً للاستمتاع بغذاء صحي طازج من مزارعنا.",
      "Hope to see you soon to enjoy fresh healthy produce from our local farms.",
      "system"
    );
  };

  const unreadNotificationsCount = notifications.filter(n => !n.read).length;

  const markAllNotificationsAsRead = () => {
    notifications.forEach(async (n) => {
      if (!n.read) {
        try {
          await updateDoc(doc(db, "notifications", n.id), { read: true });
        } catch (err) {
          console.error(err);
        }
      }
    });
  };

  const isRtl = currentLanguage === "ar";

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-800"}`}>
      
      {/* Dynamic Toast Alert (Floating) */}
      <AnimatePresence>
        {activeToast && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 16 }}
            exit={{ opacity: 0, y: -20 }}
            className={`fixed top-4 left-4 right-4 md:left-auto md:right-4 z-50 p-4 max-w-sm rounded-2xl bg-slate-900 text-white shadow-2xl border border-emerald-500/30 flex gap-3 ${isRtl ? "text-right" : "text-left"}`}
          >
            <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white shrink-0">
              <Bell className="w-4 h-4" />
            </div>
            <div className="flex-1 space-y-1">
              <h4 className="font-extrabold text-xs text-emerald-400">
                {isRtl ? activeToast.titleAr : activeToast.titleEn}
              </h4>
              <p className="text-[10px] text-slate-300 leading-relaxed">
                {isRtl ? activeToast.bodyAr : activeToast.bodyEn}
              </p>
            </div>
            <button 
              onClick={() => setActiveToast(null)} 
              className="text-slate-400 hover:text-white shrink-0 self-start"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Header */}
      <header className="sticky top-0 z-30 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Logo & Platform Name */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-sm">
                <Sparkles className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <h1 className="text-base font-black text-slate-800 dark:text-slate-100">
                  {currentLanguage === 'ar' ? 'سوق العضوي المحلي' : 'Local Organic Market'}
                </h1>
                <span className="text-[10px] text-emerald-600 font-extrabold block">
                  {currentLanguage === 'ar' ? 'غذاء طازج ومضمون 100%' : '100% Certified Local Freshness'}
                </span>
              </div>
            </div>

            {/* Quick mobile controllers */}
            <div className="flex items-center gap-2 md:hidden">
              <button 
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-emerald-600 transition"
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
              <button 
                onClick={() => setCurrentLanguage(currentLanguage === 'ar' ? 'en' : 'ar')}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-emerald-600 transition text-[10px] font-bold"
              >
                {currentLanguage === 'ar' ? 'EN' : 'العربية'}
              </button>
            </div>
          </div>

          {/* Interactive Role Switching Bar - Center */}
          <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl self-center">
            {[
              { id: "customer", label: currentLanguage === 'ar' ? '🛍️ تسوق كعميل' : '🛍️ Customer' },
              { id: "vendor", label: currentLanguage === 'ar' ? '🚜 لوحة المورد' : '🚜 Supplier' },
              { id: "admin", label: currentLanguage === 'ar' ? '🛡️ الإدارة' : '🛡️ Admin' }
            ].map(role => (
              <button
                key={role.id}
                onClick={() => setCurrentRole(role.id as UserRole)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  currentRole === role.id
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-100"
                }`}
              >
                {role.label}
              </button>
            ))}
          </div>

          {/* Desktop Controllers, Notifications & Profile Card */}
          <div className="hidden md:flex items-center gap-3">
            
            {/* Theme Toggle */}
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 transition"
              title={currentLanguage === 'ar' ? "الوضع الليلي" : "Dark Mode"}
            >
              {darkMode ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
            </button>

            {/* Language Toggle */}
            <button 
              onClick={() => setCurrentLanguage(currentLanguage === 'ar' ? 'en' : 'ar')}
              className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 transition text-xs font-bold flex items-center gap-1"
            >
              <Globe className="w-4 h-4" />
              <span>{currentLanguage === 'ar' ? 'English' : 'العربية'}</span>
            </button>

            {/* Notification Hub Trigger */}
            <div className="relative">
              <button 
                onClick={() => {
                  setShowNotificationsList(!showNotificationsList);
                  if (!showNotificationsList) markAllNotificationsAsRead();
                }}
                className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 transition relative"
              >
                <Bell className="w-4.5 h-4.5" />
                {unreadNotificationsCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                )}
              </button>

              {/* Notification dropdown menu */}
              {showNotificationsList && (
                <div className={`absolute top-12 ${isRtl ? "left-0" : "right-0"} w-80 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-2xl p-4 z-40 space-y-3 max-h-96 overflow-y-auto`}>
                  <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2 text-xs font-bold text-slate-700 dark:text-slate-300">
                    <span>🔔 {currentLanguage === 'ar' ? 'الإشعارات الفورية' : 'Instant Alerts'}</span>
                    <button onClick={() => setShowNotificationsList(false)} className="text-slate-400 hover:text-slate-600">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="space-y-2.5">
                    {notifications.map((notify) => (
                      <div key={notify.id} className={`p-2.5 rounded-xl text-xs space-y-1 ${notify.read ? "bg-slate-50/50 dark:bg-slate-800/10" : "bg-emerald-50/15 border-l-2 border-emerald-500"}`}>
                        <h5 className="font-extrabold text-slate-800 dark:text-slate-100">
                          {isRtl ? notify.titleAr : notify.titleEn}
                        </h5>
                        <p className="text-[10px] text-slate-500 leading-relaxed">
                          {isRtl ? notify.bodyAr : notify.bodyEn}
                        </p>
                        <span className="text-[8px] text-slate-400 block text-right">{notify.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Social Login Button / Session Avatar */}
            {isLoggedIn && userSession ? (
              <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-200/50 dark:border-slate-700">
                <img 
                  src={userSession.avatar} 
                  alt="" 
                  className="w-7 h-7 rounded-full object-cover shrink-0" 
                  referrerPolicy="no-referrer"
                />
                <div className="text-right">
                  <span className="text-[10px] font-bold block max-w-[100px] truncate">{userSession.name}</span>
                  <button onClick={handleLogout} className="text-[8px] text-rose-500 font-extrabold block hover:underline">
                    {currentLanguage === 'ar' ? 'تسجيل الخروج' : 'Log Out'}
                  </button>
                </div>
              </div>
            ) : (
              <button 
                onClick={() => setIsLoginModalOpen(true)}
                className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2.5 rounded-xl text-xs font-bold transition shadow"
              >
                <LogIn className="w-4 h-4" />
                <span>{currentLanguage === 'ar' ? 'تسجيل سريع' : 'Quick Login'}</span>
              </button>
            )}

          </div>

        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 py-6 md:py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentRole}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
          >
            {currentRole === "customer" && (
              <CustomerView
                products={products}
                currentLanguage={currentLanguage}
                orders={orders}
                onPlaceOrder={handlePlaceOrder}
                onAddReview={handleAddReview}
                notifications={notifications}
                addNotification={addNotification}
              />
            )}

            {currentRole === "vendor" && (
              <VendorView
                products={products}
                currentLanguage={currentLanguage}
                onAddProduct={handleAddProduct}
                onUpdateProductStock={handleUpdateProductStock}
                onUpdateProductPrice={handleUpdateProductPrice}
                onDeleteProduct={handleDeleteProduct}
              />
            )}

            {currentRole === "admin" && (
              <AdminView
                orders={orders}
                products={products}
                currentLanguage={currentLanguage}
                onUpdateOrderStatus={handleUpdateOrderStatus}
                addNotification={addNotification}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Social Login Modal Dialog */}
      {isLoginModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-slate-900 rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-800 p-6 space-y-6"
          >
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div>
                <h3 className="font-extrabold text-slate-800 dark:text-slate-100 text-sm">
                  {currentLanguage === 'ar' ? 'انضم للمجتمع العضوي بضغطة زر' : 'Join Organic Community in 1-Click'}
                </h3>
                <span className="text-[10px] text-slate-400">
                  {currentLanguage === 'ar' ? 'تسجيل دخول آمن وسريع عبر حساباتك' : 'Secure and rapid social login'}
                </span>
              </div>
              <button 
                onClick={() => setIsLoginModalOpen(false)}
                className="p-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-slate-600 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {isLoginLoading ? (
              <div className="py-12 text-center space-y-3">
                <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto" />
                <p className="text-xs text-slate-500 font-bold">
                  {currentLanguage === 'ar' ? 'جاري ربط حسابك الاجتماعي الآمن...' : 'Connecting your secure account...'}
                </p>
              </div>
            ) : (
              <div className="space-y-3 pt-2">
                <button
                  onClick={() => handleSocialLogin('google')}
                  className="w-full flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition shadow-sm"
                >
                  <span className="w-4 h-4 bg-red-500 text-white rounded-full flex items-center justify-center text-[10px] font-black">G</span>
                  <span>{currentLanguage === 'ar' ? 'متابعة باستخدام Google' : 'Continue with Google'}</span>
                </button>
                <button
                  onClick={() => handleSocialLogin('facebook')}
                  className="w-full flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition shadow-sm"
                >
                  <span className="w-4 h-4 bg-blue-600 text-white rounded-full flex items-center justify-center text-[10px] font-black">f</span>
                  <span>{currentLanguage === 'ar' ? 'متابعة باستخدام Facebook' : 'Continue with Facebook'}</span>
                </button>
              </div>
            )}

            <div className="text-[10px] text-slate-400 text-center leading-relaxed">
              {currentLanguage === 'ar' 
                ? "بتسجيل دخولك، أنت توافق على شروط الخدمة العضوية المحلية وحماية الخصوصية ومراقبة الجودة."
                : "By logging in, you agree to our local organic terms of service and quality control audits."}
            </div>
          </motion.div>
        </div>
      )}

    </div>
  );
}
