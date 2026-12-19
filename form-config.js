/* النسخة الأصلية من نصوص وأسئلة استمارة Rich Code.
   التعديلات اللي بتتعمل من صفحة الطلبات بتتحفظ في Supabase وبتغطي على دي.
   الصفحتين (index.html و admin.html) بيقروا من هنا. */
window.RC_DEFAULTS = {
  hero: {
    kicker: "مواقع إلكترونية · تطبيقات موبايل · أنظمة",
    title: "نبني فكرتك رقمياً.",
    intro: "احكيلنا عن مشروعك في 5 خطوات قصيرة (حوالي دقيقتين)، ونرجعلك بنطاق سعر ومدة تنفيذ واضحين. اللي مش متأكد منه سيبه، وإحنا نساعدك تحدده.",
    trust1: "من غير أي التزام",
    trust2: "بياناتك عندنا بس",
    trust3: "رد خلال يوم عمل",
    badge: "بنرد خلال 24 ساعة"
  },
  steps: {
    type:    { name: "نوع المشروع", title: "محتاج إيه؟", sub: "اختار الأقرب لفكرتك. تقدر تغيّره بعدين." },
    idea:    { name: "الفكرة", title: "إيه فكرتك؟", sub: "مش محتاجين تفاصيل تقنية. احكيها زي ما بتحكيها لصاحبك." },
    details: { name: "التفاصيل", title: "شوية تفاصيل", sub: "كلها اختيارية، وبتخلّي السعر أدق. لو مش عارف، اختار «مش عارف» أو اضغط «تخطّي»." },
    time:    { name: "الميزانية والموعد", title: "الميزانية والموعد", sub: "ده بيساعدنا نقترح عليك الحل المناسب، مش أغلى حل." },
    contact: { name: "بيانات التواصل", title: "نكلمك على فين؟", sub: "آخر خطوة. هنتواصل معاك بنطاق السعر والمدة المتوقعة." }
  },
  fields: {
    idea:     { label: "الموقع أو التطبيق هيعمل إيه؟", ph: "مثال: عندي شركة مقاولات وعايز موقع يعرض مشاريعنا، والعميل يقدر يطلب عرض سعر" },
    status:   { label: "وضعك الحالي" },
    industry: { label: "مجال نشاطك", ph: "مطاعم، عقارات، تعليم، عيادة..." },
    refs:     { label: "فيه موقع أو تطبيق عاجبك وعايز حاجة شبهه؟", ph: "حط اللينك هنا" },
    existing: { label: "عندك موقع أو تطبيق حالي؟", ph: "لينك الموقع أو اسم التطبيق" },
    budget:   { label: "الميزانية التقريبية", hint: "مش التزام، بس بيساعدنا نقترح الحل اللي يناسبك." },
    start:    { label: "عايز تبدأ إمتى؟" },
    deadline: { label: "فيه تاريخ لازم المشروع يخلص قبله؟" },
    name:     { label: "الاسم", ph: "اسمك" },
    phone:    { label: "رقم الموبايل (واتساب)", ph: "01xxxxxxxxx" },
    company:  { label: "اسم الشركة أو النشاط", ph: "" },
    email:    { label: "الإيميل", ph: "name@example.com" },
    notes:    { label: "حاجة تانية تحب نعرفها؟", ph: "" }
  },
  types: [
    { v: "web",    t: "موقع إلكتروني",     d: "موقع شركة، حجوزات، معرض أعمال" },
    { v: "shop",   t: "متجر إلكتروني",     d: "منتجات وطلبات ودفع" },
    { v: "app",    t: "تطبيق موبايل",      d: "أندرويد أو آيفون أو الاتنين" },
    { v: "both",   t: "موقع + تطبيق",      d: "منصة كاملة على الويب والموبايل" },
    { v: "sys",    t: "نظام لإدارة شغلي",  d: "عملاء، موظفين، مخازن، فواتير" },
    { v: "ui",     t: "تصميم واجهات فقط",  d: "UI/UX قبل البرمجة" },
    { v: "unsure", t: "مش متأكد",          d: "محتاج استشارة الأول" }
  ],
  status:  ["شركة قائمة", "مشروع جديد / ستارت أب", "مشروع شخصي", "حاجة تانية"],
  budgets: ["أقل من 10 آلاف جنيه", "من 10 لـ 25 ألف", "من 25 لـ 50 ألف", "من 50 لـ 100 ألف", "أكتر من 100 ألف", "مش عارف، اقترحوا عليا"],
  starts:  ["في أقرب وقت", "خلال شهر", "خلال 3 شهور", "لسه بفكر"],
  /* أسئلة خطوة التفاصيل.
     t: radio اختيار واحد | check أكتر من اختيار | text كتابة قصيرة | textarea كتابة طويلة
     f: أنواع المشاريع اللي السؤال يظهر لها (null = الكل)
     o: [النص, الوزن] — الوزن بيحسب حجم المشروع التقديري ويظهر لك بس */
  details: [
    {k:"webkind",l:"الموقع هيكون إيه بالظبط؟",t:"radio",f:["web","both"],o:[["موقع تعريفي لشركة",0],["معرض أعمال",0],["حجز مواعيد وخدمات",3],["منصة تعليمية",3],["عقارات",3],["نظام أونلاين مخصص",5],["حاجة تانية",1]]},
    {k:"langs",l:"لغة الموقع",t:"radio",f:["web","shop","both"],two:1,o:[["عربي",0],["إنجليزي",0],["عربي وإنجليزي",1],["مش عارف",0]]},
    {k:"webfeat",l:"إيه اللي محتاجه في الموقع؟",h:"اختار كل اللي ينطبق",t:"check",f:["web","shop","both"],two:1,o:[["حسابات للمستخدمين",1],["لوحة تحكم أعدّل منها",2],["دفع إلكتروني",2],["سلة وطلبات",2],["حجز مواعيد",2],["بحث وفلترة",1],["ربط بشركة شحن",2],["تقارير وإحصائيات",1]]},
    {k:"platform",l:"التطبيق على أنهي نظام؟",t:"radio",f:["app","both"],two:1,o:[["أندرويد",0],["آيفون",0],["الاتنين",2],["مش عارف",1]]},
    {k:"approles",l:"مين هيستخدم التطبيق؟",h:"اختار كل اللي ينطبق",t:"check",f:["app","both"],two:1,o:[["عملاء",0],["موظفين",1],["مناديب أو مقدمي خدمة",2],["الإدارة",1]]},
    {k:"appfeat",l:"إيه اللي محتاجه في التطبيق؟",h:"اختار كل اللي ينطبق",t:"check",f:["app","both"],two:1,o:[["حسابات وتسجيل دخول",1],["إشعارات",1],["دفع إلكتروني",2],["خرائط وتحديد موقع",1],["تتبع مباشر",2],["حجوزات",2],["شات",2],["لوحة تحكم للإدارة",2]]},
    {k:"sysmod",l:"النظام هيغطي إيه؟",h:"اختار كل اللي ينطبق",t:"check",f:["sys"],two:1,o:[["عملاء ومبيعات",2],["مخازن",2],["حسابات وفواتير",3],["موظفين وحضور",2],["حجوزات",2],["تقارير",1]]},
    {k:"sysnow",l:"بتدير الشغل دلوقتي بإيه؟",t:"radio",f:["sys"],two:1,o:[["إكسيل",0],["ورق",0],["واتساب",0],["برنامج جاهز",0]]},
    {k:"sysusers",l:"كام واحد هيستخدم النظام؟",t:"radio",f:["sys"],two:1,o:[["1 لـ 5",0],["6 لـ 20",1],["21 لـ 100",2],["أكتر من 100",3]]},
    {k:"uiwhat",l:"التصميم لإيه؟",t:"radio",f:["ui"],two:1,o:[["موقع",1],["تطبيق",2],["الاتنين",3]]},
    {k:"uiscreens",l:"تقريباً كام صفحة أو شاشة؟",t:"radio",f:["ui"],two:1,o:[["أقل من 5",0],["5 لـ 15",1],["15 لـ 30",2],["أكتر من 30",3],["مش عارف",1]]},
    {k:"design",l:"عندك هوية وشعار؟",t:"radio",f:["web","shop","app","both","sys"],two:1,o:[["أيوه، جاهزين",0],["عندي شعار بس",1],["لأ، محتاج تصميم",2]]},
    {k:"domain",l:"عندك دومين واستضافة؟",t:"radio",f:["web","shop","both"],two:1,o:[["أيوه",0],["لأ",0],["مش عارف",0]]},
    {k:"support",l:"محتاج دعم وصيانة بعد التسليم؟",t:"radio",f:null,two:1,o:[["أيوه",0],["لأ",0],["عايز أعرف أكتر",0]]}
  ],
  done: {
    title: "وصلنا طلبك، شكراً!",
    msg: "فريق Rich Code هيراجع طلبك ويتواصل معاك خلال يوم عمل على الرقم اللي كتبته."
  }
};

/* دمج التعديلات المحفوظة مع النسخة الأصلية بأمان: أي حاجة ناقصة أو مش سليمة بترجع للأصل */
window.RC_mergeConfig = function (saved) {
  const D = JSON.parse(JSON.stringify(window.RC_DEFAULTS));
  if (!saved || typeof saved !== "object") return D;
  const str = (v, d, max) => (typeof v === "string" ? v.slice(0, max || 600) : d);
  const strList = (v, d) => (Array.isArray(v) ? v.filter(x => typeof x === "string" && x.trim()).map(x => x.trim().slice(0, 120)).slice(0, 20) : d);
  const textGroup = (src, def) => {
    const out = {};
    for (const k in def) {
      if (def[k] && typeof def[k] === "object") out[k] = textGroup(src && src[k], def[k]);
      else out[k] = str(src && src[k], def[k], 1000);
    }
    return out;
  };
  const C = {};
  C.hero = textGroup(saved.hero, D.hero);
  C.steps = textGroup(saved.steps, D.steps);
  C.fields = textGroup(saved.fields, D.fields);
  C.done = textGroup(saved.done, D.done);
  C.types = D.types.map(t => {
    const s = Array.isArray(saved.types) ? saved.types.find(x => x && x.v === t.v) : null;
    return { v: t.v, t: str(s && s.t, t.t, 60) || t.t, d: str(s && s.d, t.d, 120) };
  });
  C.status = strList(saved.status, D.status);
  C.budgets = strList(saved.budgets, D.budgets);
  C.starts = strList(saved.starts, D.starts);
  const TV = D.types.map(t => t.v);
  if (Array.isArray(saved.details)) {
    const seen = new Set();
    C.details = saved.details.slice(0, 40).map((q, i) => {
      if (!q || typeof q !== "object" || typeof q.l !== "string" || !q.l.trim()) return null;
      let k = typeof q.k === "string" && /^[a-z][a-z0-9_]{0,30}$/.test(q.k) ? q.k : "q" + i;
      while (seen.has(k)) k += "x";
      seen.add(k);
      const t = ["radio", "check", "text", "textarea"].includes(q.t) ? q.t : "radio";
      const f = Array.isArray(q.f) ? q.f.filter(v => TV.includes(v)) : null;
      const o = Array.isArray(q.o) ? q.o.map(x => Array.isArray(x) ? [String(x[0] || "").trim().slice(0, 120), Math.max(0, Math.min(10, Number(x[1]) || 0))] : [String(x || "").trim().slice(0, 120), 0]).filter(x => x[0]).slice(0, 20) : [];
      if ((t === "radio" || t === "check") && !o.length) return null;
      return { k, l: q.l.trim().slice(0, 200), h: str(q.h, "", 200), t, f: f && f.length ? f : null, two: q.two ? 1 : 0, o, ph: str(q.ph, "", 200) };
    }).filter(Boolean);
  } else C.details = D.details;
  return C;
};
