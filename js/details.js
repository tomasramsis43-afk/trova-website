// Full product overviews, English and Arabic. Every module listed here exists in the product's code.
// Shape: DETAILS[id][lang] = { intro, groups: [{ t, items: [] }], runs: [] }
export const DETAILS = {
  hospital: {
    en: {
      intro: 'Trova Hospital follows every patient from the first booking to discharge. Each department works on its own screen, everything updates live across the building, and money, stock and staff are tracked in the same system — so management always sees the real picture.',
      groups: [
        { t: 'Patients & front desk', items: ['Reception and patient registration', 'Online booking', 'Queue display and waiting-room receipts', 'Complete patient file (EMR)', 'Complaints follow-up'] },
        { t: 'Clinical care', items: ['Clinics and doctor schedules', 'Emergency department', 'Operating rooms', 'Inpatient wards', 'Laboratory with result verification', 'Radiology', 'Pharmacy', 'Blood bank'] },
        { t: 'Finance', items: ['Cashier and treasury', 'Doctor statements', 'Contracts and service pricing', 'Full accounting', 'Fixed assets', 'Suppliers and purchasing'] },
        { t: 'Operations & management', items: ['HR and payroll', 'Inventory', 'Equipment and maintenance', 'Fleet and hotel services', 'Quality and compliance', 'Approvals and audit trail', 'Daily KPIs and reports'] },
      ],
      runs: ['Web screens for every department', 'Android app for doctors and nurses', 'Live updates across departments', 'Data separated by branch, with a role for every user'],
    },
    ar: {
      intro: 'Trova Hospital بيتابع كل مريض من أول حجز لحد الخروج. كل قسم شغال على شاشته، وكل حاجة بتتحدث لحظياً في المستشفى كله، والفلوس والمخزون والموظفين متسجلين في نفس النظام، فالإدارة شايفة الصورة الحقيقية على طول.',
      groups: [
        { t: 'المرضى والاستقبال', items: ['الاستقبال وتسجيل المرضى', 'الحجز أونلاين', 'شاشة الدور وإيصالات الانتظار', 'ملف المريض الكامل (EMR)', 'متابعة الشكاوى'] },
        { t: 'الرعاية الطبية', items: ['العيادات ومواعيد الأطباء', 'الطوارئ', 'العمليات', 'الأقسام الداخلية', 'المعمل مع اعتماد النتائج', 'الأشعة', 'الصيدلية', 'بنك الدم'] },
        { t: 'الماليات', items: ['الكاشير والخزينة', 'كشوف حساب الأطباء', 'العقود وتسعير الخدمات', 'محاسبة كاملة', 'الأصول الثابتة', 'الموردين والمشتريات'] },
        { t: 'التشغيل والإدارة', items: ['الموارد البشرية والمرتبات', 'المخازن', 'الأجهزة والصيانة', 'الأسطول والخدمات الفندقية', 'الجودة والالتزام', 'الموافقات وسجل المراجعة', 'مؤشرات وتقارير يومية'] },
      ],
      runs: ['شاشات ويب لكل قسم', 'تطبيق أندرويد للأطباء والتمريض', 'تحديث لحظي بين الأقسام', 'بيانات منفصلة لكل فرع، ودور لكل مستخدم'],
    },
  },
  training: {
    en: {
      intro: 'Trova Training Center runs the whole business of a training center: trainees and corporate clients, courses and packages, invoices and payments, and the accounts behind them. A live financial cockpit shows where the money is, and every report can be printed or exported in one click.',
      groups: [
        { t: 'Trainees & clients', items: ['Client workspace with full history', 'Search by ID', 'Follow-ups and alerts', 'Bulk operations'] },
        { t: 'Courses & companies', items: ['Courses and packages', 'Corporate clients', 'Certificate and course validity tracking'] },
        { t: 'Money', items: ['Invoices and receipts', 'Purchases', 'Treasury', 'Double-entry accounting', 'Financial cockpit: net position and cash flow, live'] },
        { t: 'Reports & control', items: ['Report studio with print and export', 'Daily activity digest', 'Notification center', 'Permissions for every user'] },
      ],
      runs: ['Web app that keeps working offline', 'Windows desktop app', 'Biometric, QR-code and two-factor login', 'Automatic backups, including to Google Drive'],
    },
    ar: {
      intro: 'Trova Training Center بيدير شغل مركز التدريب كله: المتدربين والشركات، الكورسات والباقات، الفواتير والتحصيل، والحسابات اللي وراهم. لوحة مالية لحظية بتوريك فلوسك فين، وأي تقرير تطبعه أو تصدّره بضغطة واحدة.',
      groups: [
        { t: 'المتدربين والعملاء', items: ['ملف عميل بكل تاريخه', 'بحث بالرقم القومي', 'متابعات وتنبيهات', 'عمليات جماعية'] },
        { t: 'الكورسات والشركات', items: ['الكورسات والباقات', 'عملاء الشركات', 'متابعة صلاحية الشهادات والكورسات'] },
        { t: 'الفلوس', items: ['الفواتير والإيصالات', 'المشتريات', 'الخزينة', 'محاسبة قيد مزدوج', 'لوحة مالية: صافي المركز والتدفق النقدي لحظياً'] },
        { t: 'التقارير والتحكم', items: ['استوديو تقارير مع طباعة وتصدير', 'ملخص نشاط يومي', 'مركز إشعارات', 'صلاحيات لكل مستخدم'] },
      ],
      runs: ['تطبيق ويب بيشتغل حتى من غير إنترنت', 'برنامج ويندوز', 'دخول بالبصمة أو QR أو تحقق ثنائي', 'نسخ احتياطي تلقائي، ومنه على Google Drive'],
    },
  },
  erp: {
    en: { intro: "Trova ERP is one system for a company in Saudi Arabia or Egypt: sales and cashier, purchasing, stock, cash, full accounting, employees and payroll, all on the same data. You pick your line of business and see only the sections you need.",
      groups: [
        { t: "Sales & customers", items: ["Quotes, sales orders, invoices and returns", "Cashier that works offline and prints receipts", "Price lists and recurring invoices", "Sales leads followed until they become customers", "Email marketing, a company website and an online store"] },
        { t: "Purchasing & stock", items: ["Purchase requests, orders and goods receipts", "Supplier invoices, returns and payments", "Warehouses, transfers and stock counts", "Batches, serial numbers and expiry dates", "Import items and customers from Excel"] },
        { t: "Your line of business", items: ["Restaurants: tables, kitchen screen and recipes", "Contracting: projects, progress claims and profit per project", "Manufacturing: recipes and production orders", "Maintenance: equipment, work orders and periodic plans"] },
        { t: "Money", items: ["Cash boxes, banks and cheques", "Accounting entries that are always balanced", "Trial balance, income statement and balance sheet", "Fixed assets with monthly depreciation", "VAT and more than one currency"] },
        { t: "People & control", items: ["Employees, leave and advances", "Payroll and payslips for Saudi Arabia and Egypt", "Roles, permissions and branches", "Approvals before big amounts go through", "Activity log and two-step sign-in"] },
      ],
      runs: ["Runs in the browser, on computer and phone", "The cashier keeps selling without internet", "Arabic and English interfaces"] },
    ar: { intro: "Trova ERP نظام واحد لشركتك في السعودية أو مصر: بيع وكاشير، مشتريات، مخزون، فلوس، محاسبة كاملة، وموظفين ومرتبات، كله على نفس البيانات. تختار نشاطك فتظهر لك الأقسام اللي تحتاجها بس.",
      groups: [
        { t: "المبيعات والعملاء", items: ["عروض الأسعار وأوامر البيع والفواتير والمرتجعات", "كاشير بيشتغل من غير إنترنت ويطبع الإيصال", "قوائم أسعار وفواتير متكررة", "متابعة العملاء المحتملين لحد ما يشتروا", "تسويق بالبريد وموقع لشركتك ومتجر إلكتروني"] },
        { t: "المشتريات والمخزون", items: ["طلبات وأوامر الشراء واستلام البضاعة", "فواتير الموردين والمرتجعات والسداد", "المخازن والتحويلات والجرد", "الدفعات والأرقام المسلسلة وتواريخ الصلاحية", "استيراد الأصناف والعملاء من Excel"] },
        { t: "حسب نشاطك", items: ["المطاعم: طاولات وشاشة مطبخ ومقادير", "المقاولات: مشاريع ومستخلصات ومكسب كل مشروع", "التصنيع: وصفات وأوامر إنتاج", "الصيانة: أجهزة وأوامر شغل وخطط دورية"] },
        { t: "الفلوس", items: ["الخزائن والبنوك والشيكات", "قيود محاسبية متوازنة دايماً", "ميزان المراجعة وقائمة الدخل والميزانية", "الأصول الثابتة بإهلاك شهري", "ضريبة القيمة المضافة وأكتر من عملة"] },
        { t: "الأفراد والرقابة", items: ["الموظفين والإجازات والسلف", "المرتبات وكشوف الراتب للسعودية ومصر", "الأدوار والصلاحيات والفروع", "موافقتك قبل المبالغ الكبيرة", "سجل العمليات ودخول بخطوتين"] },
      ],
      runs: ["بيشتغل من المتصفح على الكمبيوتر والموبايل", "الكاشير بيكمّل بيع من غير إنترنت", "واجهات عربي وإنجليزي"] },
  },
  water: {
    en: {
      intro: 'Trova Water is built for companies that sell and service home water filters. A customer signs a contract to buy a filter or for maintenance, pays a down payment and monthly installments, and the system schedules every cartridge change by filter model. Technicians get visit plans, collect installments in the field, and their goods and cash are tracked as custody until the daily settlement. Underneath is the full Trova ERP, so every step lands in the books.',
      groups: [
        { t: 'Contracts & installments', items: ['Filter purchase contracts and maintenance contracts', 'Down payment and equal monthly installments you can edit', 'Contracts brought by the company or by a technician on commission', 'Cancellation options within limits you set', 'Maintenance revenue recognised visit by visit'] },
        { t: 'Filters & cartridges', items: ['5-stage and 7-stage filter models', 'How often each cartridge is changed, per model', 'A list of customers with cartridges due by any date'] },
        { t: 'Technicians in the field', items: ['Visit plans and routes', 'Installments collected in the field or at the office', 'Custody of goods in the van and cash on hand', 'Daily settlement of van stock and cash', 'Android field app that works offline'] },
        { t: 'Customer service', items: ['Tickets and follow-ups', 'A 360° customer file', 'An AI assistant and an error-review screen'] },
        { t: 'The full ERP underneath', items: ['Sales, purchasing and stock', 'Treasury, banks and cheques', 'Double-entry accounting and financial statements', 'HR, attendance and payroll'] },
      ],
      runs: ['Web console you can install like an app', 'Android field app that syncs when back online', 'Windows desktop program', 'Arabic and English interfaces'],
    },
    ar: {
      intro: 'Trova Water معمول لشركات بيع وصيانة فلاتر المياه المنزلية. العميل بيمضي عقد شراء فلتر أو عقد صيانة، يدفع مقدم وأقساط شهرية، والنظام بيرتب كل تغيير شمع حسب موديل الفلتر. الفنيين بياخدوا خطط زيارات، ويحصّلوا الأقساط في الميدان، والبضاعة والنقدية اللي معاهم بتتسجل عهدة لحد التقفيل اليومي. وتحت كل ده Trova ERP كامل، فكل خطوة بتوصل للحسابات.',
      groups: [
        { t: 'العقود والأقساط', items: ['عقود شراء فلاتر وعقود صيانة', 'مقدم وأقساط شهرية متساوية تقدر تعدّلها', 'عقد من الشركة أو من فني بعمولة', 'اختيارات إلغاء في حدود انت بتحددها', 'إيراد الصيانة بيتسجل زيارة بزيارة'] },
        { t: 'الفلاتر والشمع', items: ['موديلات فلاتر 5 مراحل و7 مراحل', 'كل شمعة بتتغير كل كام شهر حسب الموديل', 'قائمة بالعملاء اللي عليهم شمع مستحق لأي تاريخ'] },
        { t: 'الفنيين في الميدان', items: ['خطط الزيارات وخطوط السير', 'تحصيل الأقساط في الميدان أو في المكتب', 'عهدة البضاعة في العربية والنقدية', 'تقفيل يومي للبضاعة والنقدية', 'تطبيق أندرويد للفنيين يشتغل من غير نت'] },
        { t: 'خدمة العملاء', items: ['الشكاوى وطلبات الخدمة والمتابعات', 'ملف عميل شامل', 'مساعد ذكي وشاشة مراجعة الأخطاء'] },
        { t: 'ERP كامل من تحت', items: ['المبيعات والمشتريات والمخزون', 'الخزينة والبنوك والشيكات', 'محاسبة قيد مزدوج وقوائم مالية', 'الموارد البشرية والحضور والمرتبات'] },
      ],
      runs: ['لوحة ويب تتثبت كأنها تطبيق', 'تطبيق أندرويد للفنيين بيتزامن لما النت يرجع', 'برنامج ويندوز', 'واجهات عربي وإنجليزي'],
    },
  },
  iptv: {
    en: {
      intro: 'Trova IPTV is a fast player for phones and Android TV. Add your own Xtream Codes or M3U playlist and get live channels with a full program guide, movies and series, recordings and multi-view — with a separate profile for everyone at home.',
      groups: [
        { t: 'Watch', items: ['Live TV with a full program guide (EPG)', 'Movies and series', 'Catch-up TV', 'Continue watching', 'Multi-view: several channels at once', 'Recordings'] },
        { t: 'Your playlists', items: ['Xtream Codes accounts', 'M3U playlists', 'Rich artwork and details for titles'] },
        { t: 'For everyone at home', items: ['Profiles', 'Favorites and fast search', 'Subtitles', 'Parental PIN lock', 'Trakt sync'] },
        { t: 'Devices & safety', items: ['Android phones', 'Android TV with remote (D-pad) navigation', 'Pair the TV from your phone', 'Backup and restore settings', 'Encrypted login details and automatic updates'] },
      ],
      runs: ['Android', 'Android TV', 'Works with the playlists you already have', 'No content included: you bring your own subscription'],
    },
    ar: {
      intro: 'Trova IPTV مشغّل سريع للموبايل وAndroid TV. ضيف حساب Xtream Codes أو قائمة M3U بتاعتك، وتاخد قنوات مباشرة بدليل برامج كامل، وأفلام ومسلسلات، وتسجيلات ومشاهدة متعددة، مع بروفايل منفصل لكل واحد في البيت.',
      groups: [
        { t: 'المشاهدة', items: ['بث مباشر بدليل برامج كامل (EPG)', 'أفلام ومسلسلات', 'مشاهدة اللي فاتك (Catch-up)', 'استكمال المشاهدة', 'مشاهدة متعددة: كذا قناة في نفس الوقت', 'التسجيلات'] },
        { t: 'القوائم بتاعتك', items: ['حسابات Xtream Codes', 'قوائم M3U', 'صور وتفاصيل غنية لكل عمل'] },
        { t: 'لكل اللي في البيت', items: ['بروفايلات', 'المفضلة وبحث سريع', 'الترجمة', 'قفل أبوي برقم سري', 'مزامنة Trakt'] },
        { t: 'الأجهزة والأمان', items: ['موبايلات أندرويد', 'Android TV بالتنقل بالريموت', 'اربط التلفزيون من موبايلك', 'نسخ واسترجاع الإعدادات', 'بيانات دخول مشفّرة وتحديثات تلقائية'] },
      ],
      runs: ['أندرويد', 'Android TV', 'بيشتغل بالقوائم اللي عندك', 'مفيش محتوى مدمج: الاشتراك بتاعك إنت'],
    },
  },
};
