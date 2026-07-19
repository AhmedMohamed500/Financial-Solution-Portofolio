export type Locale = "en" | "ar";
export type Copy = { en: string; ar: string };

export const copy = (en: string, ar: string): Copy => ({ en, ar });

export const nav = [
  ["solutions", copy("Solutions", "الحلول")], ["industries", copy("Industries", "القطاعات")],
  ["showroom", copy("Showroom", "المعرض")], ["impact", copy("Impact", "الأثر")],
  ["process", copy("Process", "المنهجية")], ["contact", copy("Contact", "تواصل")],
] as const;

export const technologies = ["ERPNext", "Microsoft Excel", "Power BI", "Next.js", "React", "TypeScript", "Python", "n8n", "Docker", "OpenAI", "Supabase", "Vercel"];

export const industries = [
  { icon: "HeartPulse", name: copy("Medical Centers", "المراكز الطبية"), label: "01", problem: copy("Fragmented patient billing and slow reconciliation", "تشتت فواتير المرضى وبطء التسويات"), solution: copy("One operating layer for appointments, billing and inventory", "منصة موحدة للمواعيد والفوترة والمخزون"), kpi: "−42%", metric: copy("billing cycle", "دورة الفوترة") },
  { icon: "Utensils", name: copy("Restaurants & Cafés", "المطاعم والمقاهي"), label: "02", problem: copy("Margin leakage across branches and suppliers", "تسرب الهوامش بين الفروع والموردين"), solution: copy("Real-time POS, recipe costing and purchasing control", "نقاط بيع وتكلفة وصفات وتحكم بالمشتريات لحظياً"), kpi: "+18%", metric: copy("gross margin", "هامش الربح") },
  { icon: "ShoppingBag", name: copy("Retail & Distribution", "التجزئة والتوزيع"), label: "03", problem: copy("Stockouts, excess inventory and delayed visibility", "نفاد وتكدس المخزون وتأخر الرؤية"), solution: copy("Predictive inventory and multi-location fulfillment", "مخزون تنبؤي وتلبية متعددة المواقع"), kpi: "−31%", metric: copy("stock holding", "تكلفة التخزين") },
  { icon: "Factory", name: copy("Manufacturing", "التصنيع"), label: "04", problem: copy("Unknown production cost and disconnected planning", "تكلفة إنتاج غير واضحة وتخطيط منفصل"), solution: copy("MRP, production costing and live operations intelligence", "تخطيط موارد وتكلفة إنتاج وذكاء تشغيلي مباشر"), kpi: "+24%", metric: copy("throughput", "الإنتاجية") },
  { icon: "Landmark", name: copy("Finance & Holdings", "المالية والشركات القابضة"), label: "05", problem: copy("Manual consolidation across complex entities", "تجميع يدوي عبر كيانات متعددة"), solution: copy("Automated consolidation with executive intelligence", "تجميع آلي وذكاء تنفيذي موحد"), kpi: "9×", metric: copy("faster close", "إقفال أسرع") },
];

export const projects = [
  { id: "atlas", eyebrow: "Frontend Application", title: copy("Inventory Management System", "نظام إدارة المخزون"), desc: copy("A responsive frontend prototype for managing products, branches and inventory movements.", "واجهة أمامية متجاوبة لإدارة المنتجات والفروع وحركات المخزون."), accent: "#21c99a", metric: "100%", metricLabel: copy("Responsive interface", "واجهة متجاوبة"), delta: "RTL", duration: copy("Frontend build", "تطوير الواجهة"), stack: ["React", "Next.js", "TypeScript"], bars: [42, 68, 55, 82, 63, 91, 76] },
  { id: "pulse", eyebrow: "Medical Finance", title: copy("Pulse Revenue OS", "نظام بَلس للإيرادات"), desc: copy("Patient revenue, claims and cost intelligence in one calm workspace.", "إيرادات المرضى والمطالبات وذكاء التكلفة في مساحة عمل واحدة."), accent: "#8b7cff", metric: "96.8%", metricLabel: copy("Claims accuracy", "دقة المطالبات"), delta: "+8.2%", duration: copy("12 weeks", "12 أسبوعاً"), stack: ["React", "Python", "Supabase"], bars: [35, 52, 72, 64, 87, 77, 94] },
  { id: "harvest", eyebrow: "Inventory Intelligence", title: copy("Harvest Flow", "هارفست فلو"), desc: copy("Predictive demand, warehouse execution and purchasing automation.", "طلب تنبؤي وتنفيذ مخزني وأتمتة للمشتريات."), accent: "#00c896", metric: "1.8M", metricLabel: copy("Units orchestrated", "وحدة مُدارة"), delta: "−31%", duration: copy("10 weeks", "10 أسابيع"), stack: ["TypeScript", "n8n", "Docker"], bars: [62, 48, 69, 86, 72, 88, 96] },
  { id: "service", eyebrow: "Restaurant Operations", title: copy("Service One", "سيرفس ون"), desc: copy("Multi-branch POS, food costing and live profitability for modern hospitality.", "نقاط بيع متعددة الفروع وتكلفة طعام وربحية مباشرة للضيافة الحديثة."), accent: "#ffb020", metric: "4.7s", metricLabel: copy("Average checkout", "متوسط إنهاء الطلب"), delta: "+22%", duration: copy("8 weeks", "8 أسابيع"), stack: ["Next.js", "ERPNext", "Vercel"], bars: [48, 71, 63, 78, 82, 91, 86] },
  { id: "excel-revenue", eyebrow: "Excel VBA Automation", title: copy("Revenue Intelligence Workbook", "لوحة الإيرادات الذكية"), desc: copy("Automated revenue tracking, targets and regional performance in one controlled Excel workbook.", "متابعة آلية للإيرادات والمستهدفات وأداء المناطق داخل ملف Excel واحد محكوم."), accent: "#18864b", metric: "125.4M", metricLabel: copy("Revenue analyzed", "إيرادات تم تحليلها"), delta: "+15.9%", duration: copy("3 weeks", "3 أسابيع"), stack: ["Excel", "VBA", "Power Query"], bars: [48, 61, 58, 74, 69, 86, 94] },
  { id: "excel-expenses", eyebrow: "Excel VBA Automation", title: copy("Expense Control Workbook", "نظام مراقبة المصروفات"), desc: copy("Budget controls, variance alerts and automated expense reporting for finance teams.", "رقابة على الميزانية وتنبيهات الانحراف وتقارير مصروفات آلية للفرق المالية."), accent: "#b21f31", metric: "2.18M", metricLabel: copy("Expenses controlled", "مصروفات تحت الرقابة"), delta: "-9.3%", duration: copy("3 weeks", "3 أسابيع"), stack: ["Excel", "VBA", "Power Query"], bars: [84, 72, 66, 58, 63, 49, 41] },
  { id: "excel-restaurant", eyebrow: "Restaurant Finance VBA", title: copy("Restaurant Performance Workbook", "نظام الأداء المالي للمطاعم"), desc: copy("Daily sales, food cost, branch profitability and inventory waste in one automated workbook.", "المبيعات اليومية وتكلفة الطعام وربحية الفروع وهدر المخزون في ملف مؤتمت واحد."), accent: "#d39a22", metric: "482K", metricLabel: copy("Daily sales monitored", "مبيعات يومية تحت المتابعة"), delta: "+12.6%", duration: copy("4 weeks", "4 أسابيع"), stack: ["Excel", "VBA", "Power Query"], bars: [44, 57, 63, 71, 68, 83, 91] },
];

export const services = [
  { icon: "ChartNoAxesCombined", title: copy("Financial Intelligence", "الذكاء المالي"), text: copy("Executive dashboards that turn financial complexity into clear decisions.", "لوحات تنفيذية تحول التعقيد المالي إلى قرارات واضحة."), size: "large" },
  { icon: "Boxes", title: copy("ERP Systems", "أنظمة ERP"), text: copy("Connected operations engineered around how your business actually works.", "عمليات مترابطة مصممة حول طريقة عمل شركتك فعلياً."), size: "small" },
  { icon: "Workflow", title: copy("Business Automation", "أتمتة الأعمال"), text: copy("Remove repetitive work with reliable, observable workflows.", "إزالة العمل المتكرر بتدفقات موثوقة وقابلة للمتابعة."), size: "small" },
  { icon: "BrainCircuit", title: copy("Applied AI", "الذكاء الاصطناعي التطبيقي"), text: copy("Purpose-built copilots grounded in your processes and data.", "مساعدون أذكياء مبنيون على عملياتك وبياناتك."), size: "wide" },
  { icon: "PlugZap", title: copy("Systems Integration", "تكامل الأنظمة"), text: copy("APIs and data pipelines that make every tool work as one.", "واجهات وتدفقات بيانات تجعل كل أدواتك تعمل كنظام واحد."), size: "small" },
];

export const stats = [
  ["48+", copy("Systems delivered", "نظاماً تم تسليمه")], ["11", copy("Industries transformed", "قطاعاً تم تطويره")],
  ["38K", copy("Hours saved annually", "ساعة موفرة سنوياً")], ["99.98%", copy("Workflow reliability", "موثوقية التدفقات")],
] as const;

export const process = [
  copy("Discover", "اكتشاف"), copy("Model", "تحليل"), copy("Design", "تصميم"), copy("Build", "تطوير"), copy("Validate", "اختبار"), copy("Evolve", "تطوير مستمر"),
];

export const testimonials = [
  { quote: copy("For the first time, every leader is looking at the same numbers—and acting on them.", "للمرة الأولى، يرى كل قائد الأرقام نفسها ويتخذ قراراته بناءً عليها."), name: copy("Omar H.", "عمر ح."), role: copy("Group Finance Director", "مدير مالية المجموعة") },
  { quote: copy("They didn’t digitize our old process. They designed the operating model we needed next.", "لم يقوموا برقمنة عمليتنا القديمة؛ بل صمموا نموذج التشغيل الذي نحتاجه للمستقبل."), name: copy("Mariam A.", "مريم أ."), role: copy("Chief Operating Officer", "الرئيس التنفيذي للعمليات") },
];

export const articles = [
  { tag: "ERP", title: copy("Why finance transformation fails before the software starts", "لماذا يفشل التحول المالي قبل أن يبدأ البرنامج؟"), time: copy("7 min read", "7 دقائق") },
  { tag: "AI", title: copy("From automation theater to measurable operating leverage", "من استعراض الأتمتة إلى أثر تشغيلي قابل للقياس"), time: copy("5 min read", "5 دقائق") },
  { tag: "BI", title: copy("The executive dashboard is a product—not a report", "لوحة الإدارة منتج وليست تقريراً"), time: copy("6 min read", "6 دقائق") },
];
