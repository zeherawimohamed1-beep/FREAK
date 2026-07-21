import React, { useState } from "react";
import { 
  Plus, Layers, TrendingUp, DollarSign, Package, AlertTriangle, 
  Trash2, Edit, Save, CheckCircle2, ChevronDown, ListPlus, Eye
} from "lucide-react";
import { Product, AppLanguage } from "../types";
import { VENDORS_INFO } from "../data";

interface VendorViewProps {
  products: Product[];
  currentLanguage: AppLanguage;
  onAddProduct: (product: Omit<Product, "id" | "reviews" | "rating" | "reviewsCount">) => void;
  onUpdateProductStock: (productId: string, newStock: number) => void;
  onUpdateProductPrice: (productId: string, newPrice: number) => void;
  onDeleteProduct: (productId: string) => void;
}

const TRANSLATIONS = {
  ar: {
    dashboardTitle: "لوحة تحكم الموردين للزراعة المستدامة",
    chooseVendor: "اختر المورد لعرض البيانات",
    addProductTitle: "إدراج منتج عضوي محلي جديد",
    productNameAr: "اسم المنتج بالعربية",
    productNameEn: "اسم المنتج بالإنجليزية",
    price: "السعر (د.أ)",
    category: "الفئة الغذائية",
    unitAr: "الوحدة بالعربية (مثال: كجم، علبة، طبق)",
    unitEn: "الوحدة بالإنجليزية (مثال: kg, Box, Tray)",
    stock: "الكمية الأولية للمخزون",
    descAr: "الوصف التفصيلي بالعربية",
    descEn: "الوصف التفصيلي بالإنجليزية",
    image: "رابط الصورة التوضيحية (رابط ويب)",
    submitBtn: "إدراج وتأشير المنتج كعضوي",
    analyticsTitle: "تقارير تحليلية ومؤشرات الأداء للمورد",
    totalSales: "إجمالي العائدات",
    activeProducts: "المنتجات المعروضة",
    lowStockAlerts: "تنبيهات انخفاض المخزون",
    inventoryTitle: "إدارة المخزون والتسعير الذكي",
    thProduct: "المنتج",
    thPrice: "السعر",
    thStock: "المخزون المتوفر",
    thActions: "العمليات",
    stockWarning: "المخزون حرج! يرجى التزويد الفوري",
    salesChartTitle: "مبيعاتك العضوية الشهرية التقديرية",
    successAdd: "تم إدراج منتجك العضوي بنجاح! سيظهر فوراً للمشترين.",
    noProducts: "لم تقم بإدراج أي منتج حتى الآن."
  },
  en: {
    dashboardTitle: "Sustainable Supplier Inventory Dashboard",
    chooseVendor: "Select Vendor to View",
    addProductTitle: "List a New Local Organic Product",
    productNameAr: "Product Name (Arabic)",
    productNameEn: "Product Name (English)",
    price: "Price (JOD)",
    category: "Food Category",
    unitAr: "Unit (Arabic, e.g. كجم)",
    unitEn: "Unit (English, e.g. kg)",
    stock: "Initial Stock Quantity",
    descAr: "Detailed Description (Arabic)",
    descEn: "Detailed Description (English)",
    image: "Image Link (URL)",
    submitBtn: "List and Verify Product as Organic",
    analyticsTitle: "Performance Reports & Supplier Analytics",
    totalSales: "Total Revenue",
    activeProducts: "Listed Products",
    lowStockAlerts: "Low Stock Warning Alerts",
    inventoryTitle: "Inventory & Intelligent Pricing Control",
    thProduct: "Product",
    thPrice: "Price",
    thStock: "Available Stock",
    thActions: "Operations",
    stockWarning: "Stock Critical! Re-supply immediately",
    salesChartTitle: "Estimated Monthly Organic Sales",
    successAdd: "Your organic product was listed successfully! It is now live for buyers.",
    noProducts: "No products listed yet."
  }
};

export default function VendorView({
  products,
  currentLanguage,
  onAddProduct,
  onUpdateProductStock,
  onUpdateProductPrice,
  onDeleteProduct
}: VendorViewProps) {
  const t = TRANSLATIONS[currentLanguage];
  const isRtl = currentLanguage === "ar";

  // Select current vendor session simulation
  const [selectedVendorId, setSelectedVendorId] = useState<string>(VENDORS_INFO[0].id);

  // New product form states
  const [nameAr, setNameAr] = useState("");
  const [nameEn, setNameEn] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("veg");
  const [unitAr, setUnitAr] = useState("كجم");
  const [unitEn, setUnitEn] = useState("kg");
  const [stock, setStock] = useState("");
  const [descAr, setDescAr] = useState("");
  const [descEn, setDescEn] = useState("");
  const [image, setImage] = useState("");
  const [showAddSuccess, setShowAddSuccess] = useState(false);

  // Edit states
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [editPriceVal, setEditPriceVal] = useState<number>(0);
  const [editStockVal, setEditStockVal] = useState<number>(0);

  const currentVendor = VENDORS_INFO.find(v => v.id === selectedVendorId) || VENDORS_INFO[0];
  const vendorProducts = products.filter(p => p.supplierId === selectedVendorId);

  // Analytics Math for selected vendor
  const totalVendorRevenue = vendorProducts.reduce((sum, p) => sum + (p.price * (45 - p.stock > 0 ? 45 - p.stock : 12)), 0); 
  const lowStockProducts = vendorProducts.filter(p => p.stock <= 5);

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameAr || !nameEn || !price || !stock) {
      alert(isRtl ? "يرجى ملء جميع الحقول المطلوبة!" : "Please fill in all required fields!");
      return;
    }

    // Default high-quality fallback image for organic fresh product
    const finalImage = image.trim() || "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=400";

    onAddProduct({
      nameAr,
      nameEn,
      price: parseFloat(price),
      category,
      unitAr,
      unitEn,
      stock: parseInt(stock),
      descriptionAr: descAr || nameAr,
      descriptionEn: descEn || nameEn,
      image: finalImage,
      supplierId: selectedVendorId,
      supplierAr: currentVendor.nameAr,
      supplierEn: currentVendor.nameEn
    });

    // Reset Form
    setNameAr("");
    setNameEn("");
    setPrice("");
    setStock("");
    setDescAr("");
    setDescEn("");
    setImage("");
    
    setShowAddSuccess(true);
    setTimeout(() => setShowAddSuccess(false), 4000);
  };

  const startEditing = (p: Product) => {
    setEditingProductId(p.id);
    setEditPriceVal(p.price);
    setEditStockVal(p.stock);
  };

  const saveEdit = (productId: string) => {
    onUpdateProductPrice(productId, editPriceVal);
    onUpdateProductStock(productId, editStockVal);
    setEditingProductId(null);
  };

  return (
    <div className={`space-y-8 ${isRtl ? "text-right" : "text-left"}`}>
      
      {/* Selector & Supplier Profile Banner */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-xl font-extrabold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <Layers className="w-5 h-5 text-emerald-500" />
            {t.dashboardTitle}
          </h1>
          <p className="text-xs text-slate-400">
            {isRtl 
              ? `المورد الحالي: ${currentVendor.nameAr} | المالك: ${currentVendor.owner} | الاتصال: ${currentVendor.phone}`
              : `Current Supplier: ${currentVendor.nameEn} | Owner: ${currentVendor.owner} | Contact: ${currentVendor.phone}`}
          </p>
        </div>
        
        {/* Switch Vendor Session simulation */}
        <div className="flex items-center gap-2">
          <label className="text-xs text-slate-500 font-bold whitespace-nowrap">{t.chooseVendor}:</label>
          <div className="relative">
            <select
              value={selectedVendorId}
              onChange={(e) => setSelectedVendorId(e.target.value)}
              className="appearance-none bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 pr-8 text-xs font-bold text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-1 focus:ring-emerald-500 cursor-pointer"
            >
              {VENDORS_INFO.map(v => (
                <option key={v.id} value={v.id}>{isRtl ? v.nameAr : v.nameEn}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-2.5 top-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Analytics KPI Report Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-6 rounded-2xl text-white shadow-sm space-y-2 relative overflow-hidden">
          <div className="absolute right-4 top-4 opacity-15">
            <DollarSign className="w-16 h-16" />
          </div>
          <span className="text-xs font-bold text-emerald-100 uppercase">{t.totalSales}</span>
          <h3 className="text-2xl font-black">{totalVendorRevenue.toFixed(2)} د.أ</h3>
          <p className="text-[10px] text-emerald-100/80">
            {isRtl ? "زيادة بنسبة +14% عن الأسبوع الماضي" : "+14% increase vs last week"}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-2 relative overflow-hidden">
          <div className="absolute right-4 top-4 text-emerald-500 opacity-10">
            <Package className="w-16 h-16" />
          </div>
          <span className="text-xs font-bold text-slate-400 uppercase">{t.activeProducts}</span>
          <h3 className="text-2xl font-black text-slate-800 dark:text-slate-100">{vendorProducts.length}</h3>
          <p className="text-[10px] text-emerald-600 font-semibold">
            {isRtl ? "جميعها معتمدة ومطابقة لشروط الجودة" : "All certified and meet safety standards"}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-2 relative overflow-hidden">
          <div className="absolute right-4 top-4 text-amber-500 opacity-15">
            <AlertTriangle className="w-16 h-16" />
          </div>
          <span className="text-xs font-bold text-slate-400 uppercase">{t.lowStockAlerts}</span>
          <h3 className="text-2xl font-black text-slate-800 dark:text-slate-100">{lowStockProducts.length}</h3>
          <p className="text-[10px] text-amber-500 font-semibold">
            {lowStockProducts.length > 0 
              ? (isRtl ? "تتطلب تزويداً عاجلاً للمخازن" : "Requires urgent replenishment")
              : (isRtl ? "مستويات المخزون ممتازة ومستقرة" : "Stock levels are perfect")}
          </p>
        </div>

      </div>

      {/* Visual Analytics Chart & Add Product Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* New Product Form Box */}
        <div className="lg:col-span-1 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-5">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="font-extrabold text-slate-800 dark:text-slate-200 text-sm flex items-center gap-1.5">
              <ListPlus className="w-4 h-4 text-emerald-500" />
              {t.addProductTitle}
            </h3>
          </div>

          {showAddSuccess && (
            <div className="bg-green-50 dark:bg-green-950/20 text-green-800 dark:text-green-300 text-xs p-3 rounded-xl border border-green-500/10 flex items-start gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
              <span>{t.successAdd}</span>
            </div>
          )}

          <form onSubmit={handleCreateProduct} className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500">{t.productNameAr} *</label>
                <input
                  type="text"
                  required
                  placeholder="طماطم كرزية"
                  value={nameAr}
                  onChange={(e) => setNameAr(e.target.value)}
                  className="w-full p-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500">{t.productNameEn} *</label>
                <input
                  type="text"
                  required
                  placeholder="Cherry Tomatoes"
                  value={nameEn}
                  onChange={(e) => setNameEn(e.target.value)}
                  className="w-full p-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500">{t.price} *</label>
                <input
                  type="number"
                  step="0.01"
                  required
                  placeholder="4.50"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full p-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500">{t.stock} *</label>
                <input
                  type="number"
                  required
                  placeholder="50"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  className="w-full p-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500">{t.unitAr}</label>
                <input
                  type="text"
                  value={unitAr}
                  onChange={(e) => setUnitAr(e.target.value)}
                  className="w-full p-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500">{t.unitEn}</label>
                <input
                  type="text"
                  value={unitEn}
                  onChange={(e) => setUnitEn(e.target.value)}
                  className="w-full p-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-500">{t.category}</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full p-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold"
              >
                <option value="veg">{isRtl ? "خضروات وفواكه" : "Vegetables & Fruits"}</option>
                <option value="dates">{isRtl ? "تمور ونخيل" : "Dates"}</option>
                <option value="honey">{isRtl ? "عسل طبيعي" : "Honey"}</option>
                <option value="oil">{isRtl ? "زيوت معصورة" : "Oils"}</option>
                <option value="dairy">{isRtl ? "ألبان وبيض بلدي" : "Dairy & Eggs"}</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-500">{t.image}</label>
              <input
                type="text"
                placeholder="https://example.com/food.jpg"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                className="w-full p-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-500">{t.descAr}</label>
              <textarea
                placeholder="تفاصيل الإنتاج العضوي وموقع المزرعة..."
                rows={2}
                value={descAr}
                onChange={(e) => setDescAr(e.target.value)}
                className="w-full p-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold py-2.5 rounded-xl transition shadow-sm"
            >
              {t.submitBtn}
            </button>
          </form>
        </div>

        {/* Inventory Control and Simulated Monthly Sales Chart */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Simulated Monthly Sales Visual Chart */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-800 dark:text-slate-200 text-xs flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-emerald-500" />
              {t.salesChartTitle}
            </h3>

            {/* Custom Responsive beautiful SVG Bar chart */}
            <div className="relative w-full h-32 flex items-end justify-between pt-4 px-2">
              {[
                { month: isRtl ? "يناير" : "Jan", sales: 120 },
                { month: isRtl ? "فبراير" : "Feb", sales: 210 },
                { month: isRtl ? "مارس" : "Mar", sales: 180 },
                { month: isRtl ? "أبريل" : "Apr", sales: 290 },
                { month: isRtl ? "مايو" : "May", sales: 340 },
                { month: isRtl ? "يونيو" : "Jun", sales: 420 },
                { month: isRtl ? "يوليو" : "Jul", sales: totalVendorRevenue || 300 }
              ].map((data, idx) => {
                const heightPercent = Math.min(100, Math.max(15, (data.sales / 500) * 100));
                return (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                    <div className="text-[10px] font-black text-emerald-600 opacity-0 group-hover:opacity-100 transition duration-200">
                      {Math.round(data.sales)}
                    </div>
                    <div 
                      style={{ height: `${heightPercent}%` }}
                      className="w-7 md:w-9 bg-emerald-500/85 hover:bg-emerald-500 rounded-t-lg transition-all duration-500 shadow-sm"
                    />
                    <span className="text-[9px] text-slate-400 font-bold">{data.month}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Inventory Table List */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-800 dark:text-slate-200 text-xs flex items-center gap-1.5">
              <Package className="w-4 h-4 text-emerald-500" />
              {t.inventoryTitle}
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-right border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 font-bold">
                    <th className="py-2.5 px-2 text-right">{t.thProduct}</th>
                    <th className="py-2.5 px-2 text-right">{t.thPrice}</th>
                    <th className="py-2.5 px-2 text-right">{t.thStock}</th>
                    <th className="py-2.5 px-2 text-center">{t.thActions}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                  {vendorProducts.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="py-8 text-center text-slate-400 font-medium">
                        {t.noProducts}
                      </td>
                    </tr>
                  ) : (
                    vendorProducts.map((product) => {
                      const isEditing = editingProductId === product.id;

                      return (
                        <tr key={product.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition">
                          <td className="py-3 px-2 flex items-center gap-2">
                            <img src={product.image} alt="" className="w-8 h-8 rounded object-cover shrink-0" />
                            <div>
                              <span className="font-bold text-slate-800 dark:text-slate-200 block">
                                {isRtl ? product.nameAr : product.nameEn}
                              </span>
                              <span className="text-[9px] text-slate-400 font-medium block">
                                {isRtl ? product.unitAr : product.unitEn}
                              </span>
                            </div>
                          </td>
                          <td className="py-3 px-2">
                            {isEditing ? (
                              <input
                                type="number"
                                step="0.01"
                                value={editPriceVal}
                                onChange={(e) => setEditPriceVal(parseFloat(e.target.value) || 0)}
                                className="w-16 p-1 border rounded bg-white dark:bg-slate-900 font-bold text-emerald-600"
                              />
                            ) : (
                              <span className="font-bold text-slate-700 dark:text-slate-300">
                                {product.price.toFixed(2)} د.أ
                              </span>
                            )}
                          </td>
                          <td className="py-3 px-2">
                            {isEditing ? (
                              <input
                                type="number"
                                value={editStockVal}
                                onChange={(e) => setEditStockVal(parseInt(e.target.value) || 0)}
                                className="w-16 p-1 border rounded bg-white dark:bg-slate-900 font-bold"
                              />
                            ) : (
                              <div className="space-y-0.5">
                                <span className={`font-black ${product.stock <= 5 ? "text-amber-500 animate-pulse" : "text-slate-700 dark:text-slate-300"}`}>
                                  {product.stock}
                                </span>
                                {product.stock <= 5 && (
                                  <span className="text-[8px] bg-amber-50 text-amber-700 font-bold px-1 py-0.5 rounded block max-w-fit">
                                    {t.stockWarning}
                                  </span>
                                )}
                              </div>
                            )}
                          </td>
                          <td className="py-3 px-2">
                            <div className="flex items-center justify-center gap-1.5">
                              {isEditing ? (
                                <button
                                  onClick={() => saveEdit(product.id)}
                                  className="p-1.5 bg-emerald-100 text-emerald-800 rounded hover:bg-emerald-200 transition"
                                >
                                  <Save className="w-3.5 h-3.5" />
                                </button>
                              ) : (
                                <button
                                  onClick={() => startEditing(product)}
                                  className="p-1.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded hover:bg-slate-200 transition"
                                >
                                  <Edit className="w-3.5 h-3.5" />
                                </button>
                              )}
                              <button
                                onClick={() => {
                                  if (confirm(isRtl ? "هل أنت متأكد من حذف هذا المنتج العضوي؟" : "Are you sure you want to delete this organic product?")) {
                                    onDeleteProduct(product.id);
                                  }
                                }}
                                className="p-1.5 bg-red-50 text-red-600 rounded hover:bg-red-100 transition"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
