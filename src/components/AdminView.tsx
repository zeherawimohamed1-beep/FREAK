import React from "react";
import { 
  BarChart, Users, ShoppingBag, ShieldAlert, CheckSquare, 
  MapPin, RefreshCw, Star, ArrowLeftRight, Landmark, Mail, Phone, Calendar
} from "lucide-react";
import { Order, Product, AppLanguage, OrderStatus, Notification } from "../types";
import { VENDORS_INFO } from "../data";

interface AdminViewProps {
  orders: Order[];
  products: Product[];
  currentLanguage: AppLanguage;
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  addNotification: (titleAr: string, titleEn: string, bodyAr: string, bodyEn: string, type: 'status' | 'stock' | 'system') => void;
}

const TRANSLATIONS = {
  ar: {
    title: "لوحة تحكم المدير العام والرقابة والمتابعة",
    kpiRevenue: "إجمالي مبيعات المنصة",
    kpiOrders: "إجمالي الطلبات المستلمة",
    kpiVendors: "الموردون المزارعون النشطون",
    kpiProducts: "المنتجات المدرجة",
    orderListTitle: "إدارة ومراقبة طلبات التوصيل المباشرة",
    thOrderId: "رقم الطلب",
    thCustomer: "المشتري والعنوان",
    thTotal: "القيمة الكلية",
    thStatus: "الحالة الحالية",
    thChangeStatus: "تحديث الحالة والتحكم",
    changePending: "تأكيد واستلام",
    changePreparing: "تجهيز السلة",
    changeOnWay: "بدء التوصيل",
    changeDelivered: "تسليم للعميل",
    vendorsListTitle: "سجل الموردين المحليين المسجلين بالموقع",
    supplierName: "اسم المزرعة",
    owner: "المالك المسؤول",
    contactInfo: "معلومات الاتصال",
    statusCertified: "معتمد عضوي نشط",
    recentRatingsTitle: "آخر تقييمات العملاء لزيادة الثقة",
    certifiedBadge: "مراقب الجودة العضوية",
    triggerSuccess: "تم تحديث حالة الطلب وإرسال إشعار فوري للعميل بنجاح!"
  },
  en: {
    title: "Platform Administration & Supervisor Panel",
    kpiRevenue: "Total Platform Sales",
    kpiOrders: "Total Orders Received",
    kpiVendors: "Active Organic Farmers",
    kpiProducts: "Verified Products",
    orderListTitle: "Live Delivery Order Management & Dispatch",
    thOrderId: "Order ID",
    thCustomer: "Buyer & Address",
    thTotal: "Total Value",
    thStatus: "Current Status",
    thChangeStatus: "Update Status & Action",
    changePending: "Approve Order",
    changePreparing: "Start Prep",
    changeOnWay: "Dispatch Live",
    changeDelivered: "Hand over",
    vendorsListTitle: "Local Farm Suppliers Directory",
    supplierName: "Farm Name",
    owner: "Responsible Owner",
    contactInfo: "Contact Information",
    statusCertified: "Active Certified Organic",
    recentRatingsTitle: "Latest Buyer Reviews & Trust Logs",
    certifiedBadge: "Organic Quality Auditor",
    triggerSuccess: "Order status updated and notification dispatched successfully!"
  }
};

export default function AdminView({
  orders,
  products,
  currentLanguage,
  onUpdateOrderStatus,
  addNotification
}: AdminViewProps) {
  const t = TRANSLATIONS[currentLanguage];
  const isRtl = currentLanguage === "ar";

  // Calculate stats
  const totalPlatformSales = orders.reduce((sum, o) => sum + o.total, 0);
  const totalOrdersCount = orders.length;
  const activeVendorsCount = VENDORS_INFO.length;
  const totalProductsCount = products.length;

  // Change order status with notification trigger
  const handleStatusChange = (orderId: string, nextStatus: OrderStatus) => {
    onUpdateOrderStatus(orderId, nextStatus);

    // Dynamic custom notifications depending on nextStatus
    let titleAr = "";
    let titleEn = "";
    let bodyAr = "";
    let bodyEn = "";

    switch (nextStatus) {
      case "preparing":
        titleAr = `بدء تجهيز طلبك العضوي #${orderId}`;
        titleEn = `Preparing your organic order #${orderId}`;
        bodyAr = "أهلاً بك! يقوم المزارع الآن باختيار أفضل الخضروات والمنتجات العضوية الطازجة وتعبئتها لك بعناية فائقة.";
        bodyEn = "Hello! The local farmer is now handpicking your fresh organic produce and packing it with absolute care.";
        break;
      case "on_way":
        titleAr = `طلبك العضوي #${orderId} في الطريق إليك!`;
        titleEn = `Your organic order #${orderId} is on the way!`;
        bodyAr = "بشرى سارة! تم تسليم سلتك العضوية الطازجة لمندوب التوصيل المستدام وهي الآن في طريقها لباب منزلك.";
        bodyEn = "Great news! Your fresh organic basket has been handed to our eco-friendly driver and is heading to your door.";
        break;
      case "delivered":
        titleAr = `تم تسليم طلبك العضوي #${orderId} بالهناء والعافية`;
        titleEn = `Your organic order #${orderId} has been delivered`;
        bodyAr = "نتمنى لك وجبة صحية وشهية! نسعد دائماً بدعمك للمنتجات العضوية والمزارع المحلية المستدامة.";
        bodyEn = "We hope you enjoy your healthy food! Thank you for supporting local organic farmers and sustainable agriculture.";
        break;
    }

    if (titleAr) {
      addNotification(titleAr, titleEn, bodyAr, bodyEn, 'status');
    }
  };

  // Get all reviews across all products to display on admin panel for audit
  const allReviews = products.flatMap(p => 
    p.reviews.map(r => ({
      ...r,
      productNameAr: p.nameAr,
      productNameEn: p.nameEn,
      productId: p.id
    }))
  ).sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className={`space-y-8 ${isRtl ? "text-right" : "text-left"}`}>
      
      {/* Platform Title Banner */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-xl font-extrabold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <Landmark className="w-5 h-5 text-emerald-500" />
            {t.title}
          </h1>
          <p className="text-xs text-slate-400">
            {isRtl 
              ? "رقابة مباشرة على الموردين والمزارع وتوصيل السلال العضوية للمشترين محلياً."
              : "Live supervision of local farms, supply chain logistics, and fresh basket dispatching."}
          </p>
        </div>
        <span className="inline-flex items-center gap-1 text-[10px] font-black bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 px-3 py-1 rounded-full border border-emerald-500/15">
          <ShieldAlert className="w-3.5 h-3.5 animate-pulse" />
          {t.certifiedBadge}
        </span>
      </div>

      {/* KPI Stats Block */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-1.5">
          <span className="text-[10px] text-slate-400 font-extrabold block uppercase">{t.kpiRevenue}</span>
          <h3 className="text-xl font-black text-emerald-600">{totalPlatformSales.toFixed(2)} د.أ</h3>
          <span className="text-[9px] text-slate-400 font-medium block">
            {isRtl ? "شامل بوابات الدفع مدى و kNET" : "Includes Mada & KNET gateways"}
          </span>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-1.5">
          <span className="text-[10px] text-slate-400 font-extrabold block uppercase">{t.kpiOrders}</span>
          <h3 className="text-xl font-black text-slate-800 dark:text-slate-100">{totalOrdersCount}</h3>
          <span className="text-[9px] text-emerald-600 font-bold block">
            {isRtl ? "معدل نمو +8.5% هذا الأسبوع" : "+8.5% growth rate this week"}
          </span>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-1.5">
          <span className="text-[10px] text-slate-400 font-extrabold block uppercase">{t.kpiVendors}</span>
          <h3 className="text-xl font-black text-slate-800 dark:text-slate-100">{activeVendorsCount}</h3>
          <span className="text-[9px] text-slate-400 font-medium block">
            {isRtl ? "مزارع معتمدة ومراقبة باستمرار" : "Registered certified farms"}
          </span>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-1.5">
          <span className="text-[10px] text-slate-400 font-extrabold block uppercase">{t.kpiProducts}</span>
          <h3 className="text-xl font-black text-slate-800 dark:text-slate-100">{totalProductsCount}</h3>
          <span className="text-[9px] text-emerald-600 font-bold block">
            {isRtl ? "100% طبيعي بدون مبيدات" : "100% natural, pesticide-free"}
          </span>
        </div>

      </div>

      {/* Main Layout: Orders Dispatch Table & Audit sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left/Col-2: Dispatch Order Manager */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-5">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center justify-between">
            <h3 className="font-extrabold text-slate-800 dark:text-slate-200 text-sm flex items-center gap-1.5">
              <CheckSquare className="w-4 h-4 text-emerald-500" />
              {t.orderListTitle}
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-right border-collapse">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 font-bold">
                  <th className="py-2.5 px-2 text-right">{t.thOrderId}</th>
                  <th className="py-2.5 px-2 text-right">{t.thCustomer}</th>
                  <th className="py-2.5 px-2 text-right">{t.thTotal}</th>
                  <th className="py-2.5 px-2 text-center">{t.thStatus}</th>
                  <th className="py-2.5 px-2 text-center">{t.thChangeStatus}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                {orders.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-slate-400 font-medium">
                      {isRtl ? "لا توجد طلبات جارية بالمنصة حالياً." : "No orders found on the platform."}
                    </td>
                  </tr>
                ) : (
                  orders.map((order) => (
                    <tr key={order.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition">
                      <td className="py-3.5 px-2 font-bold text-slate-800 dark:text-slate-100">
                        #{order.id}
                        <span className="text-[9px] text-slate-400 block font-normal">{order.date}</span>
                      </td>
                      <td className="py-3.5 px-2">
                        <span className="font-bold text-slate-700 dark:text-slate-300 block">{order.customerName}</span>
                        <span className="text-[10px] text-slate-400 block max-w-xs truncate">📍 {order.address}</span>
                      </td>
                      <td className="py-3.5 px-2 font-black text-emerald-600">
                        {order.total.toFixed(2)} د.أ
                        <span className="text-[9px] text-slate-400 block font-normal">({order.paymentMethod.toUpperCase()})</span>
                      </td>
                      <td className="py-3.5 px-2 text-center">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold ${
                          order.status === 'delivered' ? 'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300' :
                          order.status === 'on_way' ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300' :
                          order.status === 'preparing' ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300' :
                          'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300'
                        }`}>
                          {isRtl ? 
                            (order.status === 'pending' ? 'قيد المراجعة' : order.status === 'preparing' ? 'جاري التجهيز' : order.status === 'on_way' ? 'في الطريق' : 'تم التسليم') :
                            order.status.toUpperCase()
                          }
                        </span>
                      </td>
                      <td className="py-3.5 px-2">
                        <div className="flex items-center justify-center gap-1">
                          {order.status === "pending" && (
                            <button
                              onClick={() => handleStatusChange(order.id, "preparing")}
                              className="px-2 py-1 bg-amber-500 hover:bg-amber-600 text-white font-bold text-[9px] rounded transition"
                            >
                              {t.changePreparing}
                            </button>
                          )}
                          {order.status === "preparing" && (
                            <button
                              onClick={() => handleStatusChange(order.id, "on_way")}
                              className="px-2 py-1 bg-blue-500 hover:bg-blue-600 text-white font-bold text-[9px] rounded transition"
                            >
                              {t.changeOnWay}
                            </button>
                          )}
                          {order.status === "on_way" && (
                            <button
                              onClick={() => handleStatusChange(order.id, "delivered")}
                              className="px-2 py-1 bg-green-600 hover:bg-green-500 text-white font-bold text-[9px] rounded transition"
                            >
                              {t.changeDelivered}
                            </button>
                          )}
                          {order.status === "delivered" && (
                            <span className="text-[10px] text-slate-400 font-bold">✔️ {isRtl ? "مكتمل" : "Complete"}</span>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right/Col-1: Certified Farms Directory & Live Ratings Review Auditor */}
        <div className="lg:col-span-1 space-y-6">
          
          {/* Registered Farmers Directory */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-800 dark:text-slate-200 text-xs flex items-center gap-1.5">
              <Users className="w-4 h-4 text-emerald-500" />
              {t.vendorsListTitle}
            </h3>
            <div className="space-y-3">
              {VENDORS_INFO.map((vendor) => (
                <div key={vendor.id} className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-100 dark:border-slate-800 space-y-2 text-xs">
                  <div className="flex items-center justify-between font-bold text-slate-700 dark:text-slate-300">
                    <span>{isRtl ? vendor.nameAr : vendor.nameEn}</span>
                    <span className="text-[9px] text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-full">
                      {t.statusCertified}
                    </span>
                  </div>
                  <div className="space-y-1 text-slate-500">
                    <p className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-slate-400" /> {isRtl ? `المالك: ${vendor.owner}` : `Owner: ${vendor.owner}`}
                    </p>
                    <p className="flex items-center gap-1">
                      <Mail className="w-3.5 h-3.5 text-slate-400" /> {vendor.email}
                    </p>
                    <p className="flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-slate-400" /> {vendor.phone}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Client Reviews Log Audit */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-800 dark:text-slate-200 text-xs flex items-center gap-1.5">
              <Star className="w-4 h-4 text-emerald-500" />
              {t.recentRatingsTitle}
            </h3>
            <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
              {allReviews.map((rev, i) => (
                <div key={i} className="p-2.5 bg-slate-50/50 dark:bg-slate-800/20 rounded-xl space-y-1.5 text-[11px]">
                  <div className="flex items-center justify-between font-bold text-slate-700 dark:text-slate-300">
                    <span>{rev.userName}</span>
                    <span className="text-slate-400 font-medium text-[9px]">{rev.date}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-slate-400">
                      🍏 {isRtl ? rev.productNameAr : rev.productNameEn}
                    </span>
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star key={idx} className={`w-2.5 h-2.5 ${idx < rev.rating ? "fill-amber-400 text-amber-400" : "text-slate-200"}`} />
                      ))}
                    </div>
                  </div>
                  <p className="text-slate-500 italic mt-0.5 leading-relaxed">
                    "{rev.comment}"
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
