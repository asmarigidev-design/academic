import { useId } from 'react';

type Tone = 'a' | 'b' | 'c';
type Shape = 'box' | 'circle' | 'cube' | 'table';
type Node = {
  id: string;
  x: number;
  y: number;
  w?: number;
  h?: number;
  title: string;
  sub?: string;
  tone?: Tone;
  shape?: Shape;
  rows?: string[];
};
type Edge = { from: string; to: string; tone?: Tone; dashed?: boolean; label?: string };
type Group = { x: number; y: number; w: number; h: number; label: string; tone?: Tone };
type Spec = {
  caption: string;
  note: string;
  layout: 'flow' | 'cycle' | 'layers' | 'network' | 'comparison' | 'cluster' | 'database' | 'hub';
  nodes: Node[];
  edges?: Edge[];
  groups?: Group[];
};

const specs: Record<string, Spec> = {
  'social-networks-s3-q1': {
    caption: 'حلقه تقویت رفتار و تداوم استفاده', layout: 'cycle',
    nodes: [
      { id: 'trigger', x: 34, y: 92, w: 132, title: 'محرک', sub: 'اعلان · پیام · لایک', tone: 'a' },
      { id: 'reward', x: 205, y: 92, w: 132, title: 'پاداش نامنظم', sub: 'تقویت متناوب', tone: 'b' },
      { id: 'check', x: 376, y: 92, w: 132, title: 'بررسی دوباره', sub: 'بازگشت به برنامه', tone: 'c' },
      { id: 'feed', x: 547, y: 92, w: 166, title: 'محتوای پیوسته', sub: 'پیشنهاد · پخش خودکار', tone: 'a' },
    ],
    edges: [{ from: 'trigger', to: 'reward' }, { from: 'reward', to: 'check', tone: 'b' }, { from: 'check', to: 'feed', tone: 'c' }],
    note: 'پاداش اجتماعی و طراحی بدون نقطه توقف، رفتار بررسی مکرر را تقویت می‌کنند.'
  },
  'social-networks-s3-q2': {
    caption: 'حلقه بازخورد توصیه‌گر و شکل‌گیری حباب فیلتر', layout: 'cycle',
    nodes: [
      { id: 'signals', x: 24, y: 92, w: 130, title: 'سیگنال کاربر', sub: 'کلیک · مکث · پسند', tone: 'a' },
      { id: 'model', x: 185, y: 92, w: 130, title: 'مدل توصیه‌گر', sub: 'محتوا / مشارکتی', tone: 'b' },
      { id: 'feed', x: 346, y: 92, w: 130, title: 'فید شخصی', sub: 'محتوای مشابه', tone: 'c' },
      { id: 'interaction', x: 507, y: 92, w: 130, title: 'تعامل بیشتر', sub: 'کلیک و مکث', tone: 'a' },
    ],
    edges: [{ from: 'signals', to: 'model' }, { from: 'model', to: 'feed', tone: 'b' }, { from: 'feed', to: 'interaction', tone: 'c' }],
    groups: [{ x: 654, y: 76, w: 88, h: 112, label: 'تنوع منابع', tone: 'b' }],
    note: 'بازخورد مشابه می‌تواند تنوع مواجهه را کاهش دهد؛ اتاق پژواک مفهوم جداگانه‌ای است.'
  },
  'social-networks-s3-q3': {
    caption: 'مدل لایه‌ای معماری شبکه اجتماعی', layout: 'layers',
    nodes: [
      { id: 'infra', x: 66, y: 49, w: 628, h: 25, title: 'زیرساخت: مرکز داده · سرور · شبکه · ذخیره‌سازی', tone: 'a' },
      { id: 'identity', x: 66, y: 79, w: 628, h: 25, title: 'هویت و داده: حساب · پروفایل · تنظیمات · داده کاربر', tone: 'b' },
      { id: 'graph', x: 66, y: 109, w: 628, h: 25, title: 'گراف اجتماعی: دنبال‌کردن · دوستی · عضویت گروه', tone: 'c' },
      { id: 'content', x: 66, y: 139, w: 628, h: 25, title: 'تعامل و محتوا: پست · پیام · نظر · واکنش · اشتراک', tone: 'a' },
      { id: 'algorithm', x: 66, y: 169, w: 628, h: 25, title: 'لایه الگوریتمی: جست‌وجو · رتبه‌بندی · توصیه محتوا', tone: 'b' },
      { id: 'trust', x: 66, y: 199, w: 628, h: 25, title: 'اعتماد و حاکمیت: حریم خصوصی · تعدیل · دسترسی · پاسخ‌گویی', tone: 'c' },
    ],
    note: 'لایه‌بندی مفهومی برای تحلیل معماری است و استاندارد اجباری یا معادل OSI نیست.'
  },
  'social-networks-s3-q4': {
    caption: 'دفاع چندلایه و چرخه مدیریت ریسک امنیت', layout: 'layers',
    nodes: [
      { id: 'gov', x: 74, y: 51, w: 612, h: 25, title: 'حاکمیت: سیاست · آموزش · مدیریت تأمین‌کننده', tone: 'c' },
      { id: 'identity', x: 74, y: 82, w: 612, h: 25, title: 'هویت: MFA · نشست امن · بازیابی حساب', tone: 'a' },
      { id: 'app', x: 74, y: 113, w: 612, h: 25, title: 'برنامه: کنترل دسترسی · اعتبارسنجی · آزمون آسیب‌پذیری', tone: 'b' },
      { id: 'data', x: 74, y: 144, w: 612, h: 25, title: 'داده: رمزنگاری · حداقل‌سازی · نگهداری', tone: 'c' },
      { id: 'infra', x: 74, y: 175, w: 612, h: 25, title: 'زیرساخت: وصله · جداسازی شبکه · ثبت رخداد · پشتیبان‌گیری', tone: 'a' },
    ],
    note: 'اولویت سرمایه‌گذاری از احتمال و شدت ریسک تعیین می‌شود؛ چرخه NIST شامل حاکمیت تا بازیابی است.'
  },
  'social-networks-s3-q5': {
    caption: 'از ورود هدفمند تا تداوم نشست و نقطه خروج', layout: 'cycle',
    nodes: [
      { id: 'entry', x: 28, y: 92, w: 132, title: 'ورود با هدف', sub: 'بررسی پیام', tone: 'a' },
      { id: 'content', x: 196, y: 92, w: 132, title: 'محتوای بعدی', sub: 'پیشنهاد و پخش خودکار', tone: 'b' },
      { id: 'attention', x: 364, y: 92, w: 132, title: 'تغییر توجه', sub: 'فراموشی هدف اولیه', tone: 'c' },
      { id: 'session', x: 532, y: 92, w: 160, title: 'ادامه نشست', sub: 'تداوم مصرف محتوا', tone: 'a' },
    ],
    edges: [{ from: 'entry', to: 'content' }, { from: 'content', to: 'attention', tone: 'b' }, { from: 'attention', to: 'session', tone: 'c' }],
    note: 'اعلان‌زدایی، تعیین بازه زمانی و هشدار پایان استفاده، نقطه خروج ایجاد می‌کنند.'
  },
  'social-networks-s3-q6': {
    caption: 'مسیر استفاده حرفه‌ای از شبکه اجتماعی', layout: 'flow',
    nodes: [
      { id: 'target', x: 18, y: 92, w: 126, title: 'مخاطب هدف', sub: 'حوزه تخصصی', tone: 'a' },
      { id: 'profile', x: 166, y: 92, w: 126, title: 'پروفایل حرفه‌ای', sub: 'رزومه · مهارت', tone: 'b' },
      { id: 'proof', x: 314, y: 92, w: 126, title: 'نمونه‌کار', sub: 'شواهد تخصص', tone: 'c' },
      { id: 'network', x: 462, y: 92, w: 126, title: 'شبکه‌سازی', sub: 'تعامل هدفمند', tone: 'a' },
      { id: 'outcome', x: 610, y: 92, w: 132, title: 'فرصت شغلی', sub: 'همکاری · ارجاع', tone: 'b' },
    ],
    edges: [{ from: 'target', to: 'profile' }, { from: 'profile', to: 'proof', tone: 'b' }, { from: 'proof', to: 'network', tone: 'c' }, { from: 'network', to: 'outcome' }],
    note: 'شاخص موفقیت، کیفیت فرصت‌ها و ارتباط‌های حرفه‌ای است؛ نه صرفاً شمار دنبال‌کنندگان.'
  },
  'social-networks-s3-q7': {
    caption: 'چرخه ساخت و نگهداری برند شخصی', layout: 'cycle',
    nodes: [
      { id: 'skill', x: 24, y: 92, w: 132, title: 'تخصص واقعی', sub: 'مهارت و ارزش', tone: 'a' },
      { id: 'audience', x: 185, y: 92, w: 132, title: 'مخاطب هدف', sub: 'ارزش پیشنهادی', tone: 'b' },
      { id: 'identity', x: 346, y: 92, w: 132, title: 'هویت منسجم', sub: 'پیام · لحن · سبک', tone: 'c' },
      { id: 'evidence', x: 507, y: 92, w: 132, title: 'شواهد تخصص', sub: 'نمونه‌کار · محتوا', tone: 'a' },
    ],
    edges: [{ from: 'skill', to: 'audience' }, { from: 'audience', to: 'identity', tone: 'b' }, { from: 'identity', to: 'evidence', tone: 'c' }],
    note: 'بازبینی و استمرار، اعتبار برند را حفظ می‌کند؛ ادعا باید با شواهد قابل بررسی همراه باشد.'
  },
  'social-networks-s3-q8': {
    caption: 'دو پیامد وابسته به طراحی و مدیریت گفت‌وگو', layout: 'comparison',
    groups: [
      { x: 30, y: 58, w: 332, h: 148, label: 'ظرفیت گفت‌وگو', tone: 'a' },
      { x: 398, y: 58, w: 332, h: 148, label: 'ریسک سطحی‌شدن', tone: 'c' },
    ],
    nodes: [
      { id: 'access', x: 54, y: 96, w: 132, title: 'دسترسی بیشتر', sub: 'مشارکت گسترده', tone: 'a' },
      { id: 'community', x: 214, y: 96, w: 132, title: 'گروه و هشتگ', sub: 'گردهمایی افراد', tone: 'b' },
      { id: 'attention', x: 422, y: 96, w: 132, title: 'رقابت توجه', sub: 'محتوای هیجانی', tone: 'c' },
      { id: 'polar', x: 582, y: 96, w: 132, title: 'قطبی‌شدن', sub: 'واکنش کوتاه', tone: 'c' },
    ],
    edges: [{ from: 'access', to: 'community' }, { from: 'attention', to: 'polar', tone: 'c' }],
    note: 'کیفیت گفت‌وگو به طراحی پلتفرم، موضوع، تنوع دیدگاه‌ها و شیوه مدیریت وابسته است.'
  },
  'social-networks-s3-q9': {
    caption: 'تنوع‌بخشی آگاهانه به ورودی‌های فید', layout: 'flow',
    nodes: [
      { id: 'audit', x: 24, y: 92, w: 132, title: 'شناخت سیگنال‌ها', sub: 'کلیک · مکث · پسند', tone: 'a' },
      { id: 'sources', x: 185, y: 92, w: 132, title: 'منابع متنوع', sub: 'مستقل و متفاوت', tone: 'b' },
      { id: 'search', x: 346, y: 92, w: 132, title: 'جست‌وجوی فعال', sub: 'موضوعات تازه', tone: 'c' },
      { id: 'review', x: 507, y: 92, w: 132, title: 'بازبینی فید', sub: 'تنظیمات و تاریخچه', tone: 'a' },
    ],
    edges: [{ from: 'audit', to: 'sources' }, { from: 'sources', to: 'search', tone: 'b' }, { from: 'search', to: 'review', tone: 'c' }],
    note: 'تنوع فعال منابع اثر حباب را کاهش می‌دهد، اما بی‌طرفی یا جامعیت کامل را تضمین نمی‌کند.'
  },
  'cps-s2-q1': {
    caption: 'معماری چندسطحی صنعت ۴.۰', layout: 'layers',
    nodes: [
      { id: 'field', x: 72, y: 50, w: 616, h: 27, title: 'سطح تجهیزات: حسگرها · عملگرها · PLC · ماشین‌آلات', tone: 'a' },
      { id: 'network', x: 72, y: 82, w: 616, h: 27, title: 'سطح ارتباط: شبکه صنعتی · درگاه امن · اتصال تجهیزات', tone: 'b' },
      { id: 'ops', x: 72, y: 114, w: 616, h: 27, title: 'سطح عملیات: MES · SCADA · پایش و هماهنگی تولید', tone: 'c' },
      { id: 'enterprise', x: 72, y: 146, w: 616, h: 27, title: 'سطح سازمان: ERP · برنامه‌ریزی · زنجیره تأمین', tone: 'a' },
      { id: 'analytics', x: 72, y: 178, w: 616, h: 27, title: 'تحلیل و هوشمندی: داده بزرگ · هوش مصنوعی · همزاد دیجیتال', tone: 'b' },
    ],
    note: 'اتصال عمودی و افقی، قابلیت همکاری، تصمیم‌گیری بلادرنگ و امنیت از اصول معماری‌اند.'
  },
  'cps-s2-q2': {
    caption: 'مقایسه حلقه محلی اتوماسیون و معماری یکپارچه CPS', layout: 'comparison',
    groups: [
      { x: 28, y: 56, w: 336, h: 150, label: 'اتوماسیون متعارف', tone: 'a' },
      { x: 396, y: 56, w: 336, h: 150, label: 'سامانه سایبرفیزیکی', tone: 'b' },
    ],
    nodes: [
      { id: 'sensor', x: 48, y: 100, w: 116, title: 'حسگر', sub: 'ورودی محلی', tone: 'a' },
      { id: 'plc', x: 226, y: 100, w: 116, title: 'PLC', sub: 'منطق ثابت', tone: 'a' },
      { id: 'data', x: 416, y: 100, w: 116, title: 'داده شبکه‌ای', sub: 'چند ماشین', tone: 'b' },
      { id: 'analytics', x: 576, y: 100, w: 136, title: 'تحلیل و کنترل', sub: 'هماهنگی سیستمی', tone: 'c' },
    ],
    edges: [{ from: 'sensor', to: 'plc' }, { from: 'data', to: 'analytics', tone: 'b' }],
    note: 'CPS کنترل‌گر محلی را حذف نمی‌کند؛ داده و کنترل را در مقیاس سیستم یکپارچه می‌کند.'
  },
  'cps-s2-q3': {
    caption: 'جریان داده میان دارایی واقعی و همزاد دیجیتال', layout: 'cycle',
    nodes: [
      { id: 'asset', x: 22, y: 92, w: 132, title: 'دارایی فیزیکی', sub: 'ماشین · خط تولید', tone: 'a' },
      { id: 'sensors', x: 183, y: 92, w: 132, title: 'حسگرها', sub: 'دما · ارتعاش · فشار', tone: 'b' },
      { id: 'model', x: 344, y: 92, w: 132, title: 'همزاد دیجیتال', sub: 'مدل فیزیکی / داده‌ای', tone: 'c' },
      { id: 'predict', x: 505, y: 92, w: 132, title: 'پیش‌بینی', sub: 'ناهنجاری · عمر باقی‌مانده', tone: 'a' },
    ],
    edges: [{ from: 'asset', to: 'sensors' }, { from: 'sensors', to: 'model', tone: 'b' }, { from: 'model', to: 'predict', tone: 'c' }],
    note: 'خروجی پیش‌بینی به زمان‌بندی نگهداری بازمی‌گردد؛ هزینه مدل و داده نیز باید سنجیده شود.'
  },
  'cps-s2-q4': {
    caption: 'شبکه ارتباطی V2X پیرامون خودرو', layout: 'network',
    nodes: [
      { id: 'car', x: 380, y: 130, w: 90, h: 90, title: 'خودرو', sub: 'V2X', tone: 'a', shape: 'circle' },
      { id: 'v2v', x: 175, y: 76, w: 118, h: 68, title: 'خودروها', sub: 'V2V', tone: 'b', shape: 'box' },
      { id: 'v2i', x: 490, y: 76, w: 118, h: 68, title: 'زیرساخت', sub: 'V2I', tone: 'c', shape: 'box' },
      { id: 'v2p', x: 175, y: 176, w: 118, h: 68, title: 'عابر / دوچرخه', sub: 'V2P', tone: 'a', shape: 'box' },
      { id: 'v2n', x: 490, y: 176, w: 118, h: 68, title: 'شبکه', sub: 'V2N', tone: 'b', shape: 'box' },
    ],
    edges: [{ from: 'car', to: 'v2v' }, { from: 'car', to: 'v2i', tone: 'c' }, { from: 'car', to: 'v2p', tone: 'a' }, { from: 'car', to: 'v2n', tone: 'b' }],
    note: 'پیام‌های موقعیت، سرعت، ترمز و وضعیت چراغ برای هشدار تعاونی استفاده می‌شوند.'
  },
  'cps-s2-q5': {
    caption: 'کنترل محدودشده با نظارت انسانی و حالت امن', layout: 'flow',
    nodes: [
      { id: 'sensor', x: 22, y: 92, w: 132, title: 'داده حسگر', sub: 'پایش سلامت', tone: 'a' },
      { id: 'validate', x: 183, y: 92, w: 132, title: 'اعتبارسنجی', sub: 'حدود مجاز', tone: 'b' },
      { id: 'decision', x: 344, y: 92, w: 132, title: 'تصمیم محدود', sub: 'ثبت و توضیح', tone: 'c' },
      { id: 'human', x: 505, y: 92, w: 132, title: 'نظارت انسانی', sub: 'بازبینی / مداخله', tone: 'a' },
    ],
    edges: [{ from: 'sensor', to: 'validate' }, { from: 'validate', to: 'decision', tone: 'b' }, { from: 'decision', to: 'human', tone: 'c' }],
    note: 'توقف اضطراری، تشخیص داده نامعتبر و پاسخ‌گویی باید پیش از بهره‌برداری تعریف شوند.'
  },
  'cps-s2-q6': {
    caption: 'حلقه حسگری، محاسبه، فرمان و بازخورد در CPS', layout: 'cycle',
    nodes: [
      { id: 'physical', x: 20, y: 92, w: 126, title: 'فرایند فیزیکی', sub: 'دما · فشار · موقعیت', tone: 'a' },
      { id: 'sensor', x: 172, y: 92, w: 126, title: 'حسگر و درگاه', sub: 'زمان‌مهر · اعتبارسنجی', tone: 'b' },
      { id: 'control', x: 324, y: 92, w: 126, title: 'کنترل‌گر', sub: 'تخمین وضعیت', tone: 'c' },
      { id: 'network', x: 476, y: 92, w: 126, title: 'شبکه فرمان', sub: 'QoS · احراز هویت', tone: 'a' },
      { id: 'actuator', x: 628, y: 92, w: 112, title: 'عملگر', sub: 'اثر فیزیکی', tone: 'b' },
    ],
    edges: [{ from: 'physical', to: 'sensor' }, { from: 'sensor', to: 'control', tone: 'b' }, { from: 'control', to: 'network', tone: 'c' }, { from: 'network', to: 'actuator' }],
    note: 'اثر عملگر دوباره اندازه‌گیری می‌شود؛ زمان، دقت، قابلیت اطمینان و ایمنی باید کنترل شوند.'
  },
  'cps-s2-q7': {
    caption: 'هماهنگی عامل‌های توزیع‌شده و تحمل خرابی', layout: 'network',
    nodes: [
      { id: 'a1', x: 190, y: 75, w: 66, h: 66, title: 'A1', sub: 'عامل', tone: 'a', shape: 'circle' },
      { id: 'a2', x: 380, y: 58, w: 66, h: 66, title: 'A2', sub: 'عامل', tone: 'b', shape: 'circle' },
      { id: 'a3', x: 570, y: 75, w: 66, h: 66, title: 'A3', sub: 'عامل', tone: 'c', shape: 'circle' },
      { id: 'a4', x: 280, y: 174, w: 66, h: 66, title: 'A4', sub: 'عامل', tone: 'b', shape: 'circle' },
      { id: 'a5', x: 480, y: 174, w: 66, h: 66, title: 'A5', sub: 'عامل', tone: 'a', shape: 'circle' },
    ],
    edges: [{ from: 'a1', to: 'a2' }, { from: 'a2', to: 'a3', tone: 'b' }, { from: 'a1', to: 'a4', tone: 'c' }, { from: 'a4', to: 'a5' }, { from: 'a5', to: 'a3', tone: 'b' }, { from: 'a2', to: 'a5', dashed: true, tone: 'c' }],
    note: 'خرابی یک عامل باید با تشخیص، جداسازی و بازپیکربندی مدیریت شود؛ هماهنگی شبکه‌ای همچنان لازم است.'
  },
  'big-data-s3-q1': {
    caption: 'نمایش خوشه با مرز Cluster و گره‌های UML Node', layout: 'cluster',
    groups: [{ x: 34, y: 55, w: 500, h: 150, label: 'CLUSTER · خوشه پردازش', tone: 'a' }],
    nodes: [
      { id: 'worker1', x: 75, y: 98, w: 120, h: 78, title: 'Worker 01', sub: 'Node', tone: 'a', shape: 'cube' },
      { id: 'worker2', x: 230, y: 98, w: 120, h: 78, title: 'Worker 02', sub: 'Node', tone: 'b', shape: 'cube' },
      { id: 'worker3', x: 385, y: 98, w: 120, h: 78, title: 'Worker 03', sub: 'Node', tone: 'c', shape: 'cube' },
      { id: 'coord', x: 590, y: 100, w: 130, h: 72, title: 'Coordinator', sub: 'گره هماهنگ‌کننده', tone: 'b' },
    ],
    edges: [{ from: 'worker1', to: 'worker2' }, { from: 'worker2', to: 'worker3', tone: 'b' }, { from: 'worker3', to: 'coord', tone: 'c' }],
    note: 'در UML، Node نمایش ماشین یا محیط اجرایی است؛ مرز Cluster باید در راهنمای نمودار تعریف شود.'
  },
  'big-data-s3-q2': {
    caption: 'ساختار رابطه‌ای و اجرای پرس‌وجوی SQL', layout: 'database',
    nodes: [
      { id: 'students', x: 35, y: 78, w: 170, h: 138, title: 'Students', sub: 'student_id · name', tone: 'a', shape: 'table', rows: ['PK student_id', 'name · email'] },
      { id: 'enroll', x: 295, y: 78, w: 170, h: 138, title: 'Enrollments', sub: 'student_id · course_id', tone: 'b', shape: 'table', rows: ['FK student_id', 'FK course_id'] },
      { id: 'courses', x: 555, y: 78, w: 170, h: 138, title: 'Courses', sub: 'course_id · title', tone: 'c', shape: 'table', rows: ['PK course_id', 'title'] },
    ],
    edges: [{ from: 'students', to: 'enroll', label: '1 : N' }, { from: 'courses', to: 'enroll', label: '1 : N', tone: 'c' }],
    note: 'کلیدهای اصلی و خارجی، رابطه‌ها را برقرار می‌کنند؛ SQL ساختار و داده را تعریف و پرس‌وجو می‌کند.'
  },
  'big-data-s3-q3': {
    caption: 'چهار مدل رایج ذخیره‌سازی در خانواده NoSQL', layout: 'comparison',
    groups: [
      { x: 26, y: 58, w: 166, h: 142, label: 'مدل‌ها', tone: 'a' },
      { x: 210, y: 58, w: 166, h: 142, label: 'مدل‌ها', tone: 'b' },
      { x: 394, y: 58, w: 166, h: 142, label: 'مدل‌ها', tone: 'c' },
      { x: 578, y: 58, w: 156, h: 142, label: 'مدل‌ها', tone: 'a' },
    ],
    nodes: [
      { id: 'kv', x: 44, y: 100, w: 130, title: 'Key–Value', sub: 'کلید → مقدار', tone: 'a' },
      { id: 'doc', x: 228, y: 100, w: 130, title: 'Document', sub: 'JSON / سند', tone: 'b' },
      { id: 'wide', x: 412, y: 100, w: 130, title: 'Wide-column', sub: 'خانواده ستون', tone: 'c' },
      { id: 'graph', x: 590, y: 100, w: 132, title: 'Graph', sub: 'گره و رابطه', tone: 'a' },
    ],
    note: 'انتخاب مدل به الگوی پرس‌وجو، حجم، نرخ نوشتن، تراکنش و سازگاری بستگی دارد.'
  },
  'big-data-s3-q4': {
    caption: 'چرخه درخواست و پاسخ در API جست‌وجو', layout: 'flow',
    nodes: [
      { id: 'client', x: 20, y: 92, w: 128, title: 'مصرف‌کننده', sub: 'Client', tone: 'a' },
      { id: 'request', x: 174, y: 92, w: 128, title: 'Endpoint', sub: 'GET · Query params', tone: 'b' },
      { id: 'auth', x: 328, y: 92, w: 128, title: 'کنترل دسترسی', sub: 'Auth · Validation', tone: 'c' },
      { id: 'service', x: 482, y: 92, w: 128, title: 'سرویس جست‌وجو', sub: 'Query execution', tone: 'a' },
      { id: 'json', x: 636, y: 92, w: 106, title: 'JSON', sub: 'HTTP status', tone: 'b' },
    ],
    edges: [{ from: 'client', to: 'request' }, { from: 'request', to: 'auth', tone: 'b' }, { from: 'auth', to: 'service', tone: 'c' }, { from: 'service', to: 'json' }],
    note: 'صفحه‌بندی، محدودیت نرخ، نسخه‌بندی و قرارداد خطا بخشی از طراحی رابط هستند.'
  },
  'big-data-s3-q5': {
    caption: 'توزیع افقی رکوردها بر اساس کلید شارد', layout: 'cluster',
    groups: [{ x: 26, y: 58, w: 708, h: 142, label: 'مجموعه داده توزیع‌شده', tone: 'a' }],
    nodes: [
      { id: 'router', x: 48, y: 105, w: 132, title: 'Router', sub: 'Shard key', tone: 'c' },
      { id: 's1', x: 224, y: 96, w: 132, h: 84, title: 'Shard 01', sub: 'Range / Hash', tone: 'a', shape: 'cube' },
      { id: 's2', x: 410, y: 96, w: 132, h: 84, title: 'Shard 02', sub: 'Range / Hash', tone: 'b', shape: 'cube' },
      { id: 's3', x: 596, y: 96, w: 120, h: 84, title: 'Shard 03', sub: 'Partition', tone: 'c', shape: 'cube' },
    ],
    edges: [{ from: 'router', to: 's1' }, { from: 'router', to: 's2', tone: 'b' }, { from: 'router', to: 's3', tone: 'c' }],
    note: 'کلید شارد، توزیع بار و مسیریابی را تعیین می‌کند؛ توزیع نامتوازن شارد داغ می‌سازد.'
  },
  'big-data-s3-q6': {
    caption: 'گونه‌های افزونگی و هدف هرکدام', layout: 'comparison',
    groups: [
      { x: 30, y: 62, w: 162, h: 132, label: 'تداوم خدمت', tone: 'a' },
      { x: 212, y: 62, w: 162, h: 132, label: 'بازیابی', tone: 'b' },
      { x: 394, y: 62, w: 162, h: 132, label: 'افزونگی سخت‌افزار', tone: 'c' },
      { x: 576, y: 62, w: 154, h: 132, label: 'یکپارچگی', tone: 'a' },
    ],
    nodes: [
      { id: 'rep', x: 48, y: 103, w: 126, title: 'Replication', sub: 'نسخه زنده', tone: 'a' },
      { id: 'backup', x: 230, y: 103, w: 126, title: 'Backup', sub: 'نسخه زمانی', tone: 'b' },
      { id: 'raid', x: 412, y: 103, w: 126, title: 'RAID / ECC', sub: 'خطای سخت‌افزار', tone: 'c' },
      { id: 'consistency', x: 590, y: 103, w: 126, title: 'Consistency', sub: 'همگام‌سازی', tone: 'a' },
    ],
    note: 'تکثیر زنده، نسخه پشتیبان و کدهای افزونه اهداف و محدودیت‌های متفاوت دارند.'
  },
  'big-data-s3-q7': {
    caption: 'تکثیر همتا به همتا و مسیر حل تعارض', layout: 'network',
    nodes: [
      { id: 'p1', x: 170, y: 105, w: 82, h: 82, title: 'Peer A', sub: 'Replica', tone: 'a', shape: 'circle' },
      { id: 'p2', x: 380, y: 62, w: 82, h: 82, title: 'Peer B', sub: 'Replica', tone: 'b', shape: 'circle' },
      { id: 'p3', x: 590, y: 105, w: 82, h: 82, title: 'Peer C', sub: 'Replica', tone: 'c', shape: 'circle' },
      { id: 'conflict', x: 380, y: 190, w: 150, h: 48, title: 'تعارض نسخه‌ها', sub: 'Merge / Resolve', tone: 'c' },
    ],
    edges: [{ from: 'p1', to: 'p2' }, { from: 'p2', to: 'p3', tone: 'b' }, { from: 'p1', to: 'p3', tone: 'c', dashed: true }, { from: 'p2', to: 'conflict', tone: 'c' }],
    note: 'Quorum و نسخه‌گذاری به تشخیص وضعیت کمک می‌کنند؛ تعارض باید با قاعده مشخص حل شود.'
  },
  'big-data-s3-q8': {
    caption: 'پارتیشن‌بندی داده و تکثیر Primary / Replica', layout: 'comparison',
    groups: [
      { x: 28, y: 58, w: 332, h: 146, label: 'Partitioning · تقسیم داده', tone: 'a' },
      { x: 398, y: 58, w: 334, h: 146, label: 'Primary / Replica · تکثیر', tone: 'b' },
    ],
    nodes: [
      { id: 'part1', x: 48, y: 102, w: 126, title: 'Partition 01', sub: 'زیرمجموعه سطرها', tone: 'a' },
      { id: 'part2', x: 210, y: 102, w: 126, title: 'Partition 02', sub: 'زیرمجموعه سطرها', tone: 'c' },
      { id: 'primary', x: 420, y: 102, w: 126, title: 'Primary', sub: 'نوشتن اصلی', tone: 'b' },
      { id: 'replica', x: 584, y: 102, w: 126, title: 'Replica', sub: 'خواندن / بازیابی', tone: 'a' },
    ],
    edges: [{ from: 'part1', to: 'part2', dashed: true }, { from: 'primary', to: 'replica', tone: 'b' }],
    note: 'تقسیم داده و تکثیر نسخه دو کار متفاوت‌اند؛ هم‌زمانی و ناهم‌زمانی تأخیر و ریسک داده دارند.'
  },
  'big-data-s3-q9': {
    caption: 'پارتیشن‌بندی با تکثیر همتای هر پارتیشن', layout: 'network',
    groups: [
      { x: 24, y: 54, w: 344, h: 154, label: 'Partition A · Replica set', tone: 'a' },
      { x: 392, y: 54, w: 344, h: 154, label: 'Partition B · Replica set', tone: 'b' },
    ],
    nodes: [
      { id: 'a1', x: 88, y: 115, w: 68, h: 68, title: 'A1', sub: 'Peer', tone: 'a', shape: 'circle' },
      { id: 'a2', x: 260, y: 115, w: 68, h: 68, title: 'A2', sub: 'Peer', tone: 'b', shape: 'circle' },
      { id: 'b1', x: 456, y: 115, w: 68, h: 68, title: 'B1', sub: 'Peer', tone: 'c', shape: 'circle' },
      { id: 'b2', x: 628, y: 115, w: 68, h: 68, title: 'B2', sub: 'Peer', tone: 'a', shape: 'circle' },
    ],
    edges: [{ from: 'a1', to: 'a2' }, { from: 'b1', to: 'b2', tone: 'b' }, { from: 'a2', to: 'b1', tone: 'c', dashed: true }],
    note: 'هر پارتیشن روی چند همتا نسخه دارد؛ quorum و anti-entropy برای همگام‌سازی به‌کار می‌روند.'
  },
  'big-data-s3-q10': {
    caption: 'طرح رابطه‌ای سامانه آموزش آنلاین', layout: 'database',
    nodes: [
      { id: 'users', x: 20, y: 78, w: 142, h: 138, title: 'Users', sub: 'کاربران', tone: 'a', shape: 'table', rows: ['PK user_id', 'email · name'] },
      { id: 'enroll', x: 202, y: 78, w: 142, h: 138, title: 'Enrollments', sub: 'ثبت‌نام', tone: 'b', shape: 'table', rows: ['FK user_id', 'FK course_id'] },
      { id: 'courses', x: 384, y: 78, w: 142, h: 138, title: 'Courses', sub: 'دوره‌ها', tone: 'c', shape: 'table', rows: ['PK course_id', 'title'] },
      { id: 'sessions', x: 566, y: 78, w: 174, h: 138, title: 'Sessions', sub: 'جلسات', tone: 'a', shape: 'table', rows: ['PK session_id', 'FK course_id'] },
    ],
    edges: [{ from: 'users', to: 'enroll', label: '1 : N' }, { from: 'courses', to: 'enroll', label: '1 : N', tone: 'c' }, { from: 'courses', to: 'sessions', label: '1 : N', tone: 'b' }],
    note: 'جدول واسط رابطه چندبه‌چند کاربر و دوره را نگه می‌دارد؛ کلید خارجی پیوندها را تضمین می‌کند.'
  },
  'research-methods-s2-q1': {
    caption: 'مدل مفهومی متغیرها و تعریف عملیاتی', layout: 'hub',
    nodes: [
      { id: 'ind', x: 380, y: 64, w: 142, title: 'مستقل', sub: 'پیش‌بین / مداخله', tone: 'a' },
      { id: 'dep', x: 380, y: 176, w: 142, title: 'وابسته', sub: 'پیامد', tone: 'b' },
      { id: 'conf', x: 100, y: 120, w: 142, title: 'مخدوش‌گر', sub: 'توضیح جایگزین', tone: 'c' },
      { id: 'med', x: 660, y: 78, w: 90, title: 'میانجی', sub: 'مسیر اثر', tone: 'a' },
      { id: 'mod', x: 660, y: 170, w: 90, title: 'تعدیل‌گر', sub: 'شدت / جهت', tone: 'b' },
    ],
    edges: [{ from: 'ind', to: 'dep' }, { from: 'conf', to: 'ind', tone: 'c' }, { from: 'conf', to: 'dep', tone: 'c' }, { from: 'ind', to: 'med', tone: 'a' }, { from: 'mod', to: 'dep', tone: 'b', dashed: true }],
    note: 'پس از تعیین نقش متغیر، سطح سنجش و شاخص عملیاتی آن مشخص می‌شود.'
  },
  'research-methods-s2-q2': {
    caption: 'تبدیل سؤال پژوهش به فرضیه‌های آزمون‌پذیر', layout: 'flow',
    nodes: [
      { id: 'question', x: 24, y: 92, w: 132, title: 'سؤال پژوهش', sub: 'رابطه / تفاوت / اثر', tone: 'a' },
      { id: 'theory', x: 185, y: 92, w: 132, title: 'چارچوب نظری', sub: 'شواهد پیشین', tone: 'b' },
      { id: 'h0', x: 346, y: 92, w: 132, title: 'فرض صفر H₀', sub: 'عدم اثر / رابطه', tone: 'c' },
      { id: 'h1', x: 507, y: 92, w: 132, title: 'فرض مقابل H₁', sub: 'اثر / تفاوت', tone: 'a' },
    ],
    edges: [{ from: 'question', to: 'theory' }, { from: 'theory', to: 'h0', tone: 'b' }, { from: 'theory', to: 'h1', tone: 'c' }],
    note: 'فرضیه باید قابل ابطال باشد؛ اندازه اثر و فاصله اطمینان کنار معناداری گزارش می‌شوند.'
  },
  'research-methods-s2-q3': {
    caption: 'انتخاب نمونه‌گیری بر اساس احتمال انتخاب', layout: 'comparison',
    groups: [
      { x: 28, y: 58, w: 338, h: 146, label: 'نمونه‌گیری احتمالی', tone: 'a' },
      { x: 394, y: 58, w: 338, h: 146, label: 'نمونه‌گیری غیراحتمالی', tone: 'c' },
    ],
    nodes: [
      { id: 'random', x: 48, y: 102, w: 132, title: 'تصادفی ساده', sub: 'احتمال معلوم', tone: 'a' },
      { id: 'strata', x: 212, y: 102, w: 132, title: 'طبقه‌ای / خوشه‌ای', sub: 'طرح احتمالی', tone: 'b' },
      { id: 'purpose', x: 414, y: 102, w: 132, title: 'هدفمند', sub: 'معیار ورود', tone: 'c' },
      { id: 'access', x: 578, y: 102, w: 132, title: 'در دسترس', sub: 'دسترسی عملی', tone: 'a' },
    ],
    note: 'انتخاب روش به جامعه هدف، چارچوب نمونه‌گیری و هدف تعمیم بستگی دارد.'
  },
  'research-methods-s2-q4': {
    caption: 'تفکیک شواهد روایی و پایایی ابزار', layout: 'comparison',
    groups: [
      { x: 36, y: 58, w: 324, h: 146, label: 'Validity · روایی', tone: 'a' },
      { x: 400, y: 58, w: 324, h: 146, label: 'Reliability · پایایی', tone: 'b' },
    ],
    nodes: [
      { id: 'content', x: 54, y: 102, w: 132, title: 'روایی محتوا', sub: 'پوشش ابعاد', tone: 'a' },
      { id: 'construct', x: 210, y: 102, w: 132, title: 'روایی سازه', sub: 'ساختار نظری', tone: 'c' },
      { id: 'retest', x: 418, y: 102, w: 132, title: 'آزمون ـ بازآزمون', sub: 'ثبات زمانی', tone: 'b' },
      { id: 'alpha', x: 574, y: 102, w: 132, title: 'همسانی درونی', sub: 'آلفای کرونباخ', tone: 'a' },
    ],
    note: 'ابزار می‌تواند پایا باشد اما سازه نادرستی را اندازه بگیرد؛ دو شاهد باید جدا گزارش شوند.'
  },
  'research-methods-s2-q5': {
    caption: 'انتخاب رویکرد پژوهش بر اساس نوع پرسش', layout: 'comparison',
    groups: [
      { x: 24, y: 58, w: 224, h: 146, label: 'رویکرد کمی', tone: 'a' },
      { x: 268, y: 58, w: 224, h: 146, label: 'رویکرد کیفی', tone: 'b' },
      { x: 512, y: 58, w: 224, h: 146, label: 'رویکرد آمیخته', tone: 'c' },
    ],
    nodes: [
      { id: 'quant', x: 44, y: 102, w: 184, title: 'عدد و آزمون', sub: 'مقایسه · رابطه · اثر', tone: 'a' },
      { id: 'qual', x: 288, y: 102, w: 184, title: 'معنا و تجربه', sub: 'مصاحبه · مشاهده', tone: 'b' },
      { id: 'mixed', x: 532, y: 102, w: 184, title: 'ادغام دو داده', sub: 'طراحی · تحلیل · تفسیر', tone: 'c' },
    ],
    note: 'در روش آمیخته باید مرحله ادغام داده‌های کمی و کیفی از پیش مشخص باشد.'
  },
  'research-methods-s2-q6': {
    caption: 'زنجیره طراحی پژوهش از سؤال تا استنتاج', layout: 'flow',
    nodes: [
      { id: 'q', x: 20, y: 92, w: 126, title: 'سؤال پژوهش', sub: 'مسئله محدود', tone: 'a' },
      { id: 'vars', x: 172, y: 92, w: 126, title: 'متغیرها', sub: 'تعریف عملیاتی', tone: 'b' },
      { id: 'design', x: 324, y: 92, w: 126, title: 'طرح پژوهش', sub: 'آزمایشی / مشاهده‌ای', tone: 'c' },
      { id: 'data', x: 476, y: 92, w: 126, title: 'گردآوری داده', sub: 'جامعه · ابزار', tone: 'a' },
      { id: 'analysis', x: 628, y: 92, w: 112, title: 'تحلیل', sub: 'استنتاج', tone: 'b' },
    ],
    edges: [{ from: 'q', to: 'vars' }, { from: 'vars', to: 'design', tone: 'b' }, { from: 'design', to: 'data', tone: 'c' }, { from: 'data', to: 'analysis' }],
    note: 'اعتبار درونی، بیرونی و اخلاق پژوهش باید پیش از گردآوری داده بررسی شوند.'
  },
};

function SessionNode({ node }: { node: Node }) {
  const tone = `var(--${node.tone ?? 'a'})`;
  const w = node.w ?? 132;
  const h = node.h ?? 72;
  if (node.shape === 'circle') {
    const r = Math.min(w, h) / 2;
    return <g>
      <circle cx={node.x + w / 2} cy={node.y + h / 2} r={r} fill={tone} fillOpacity=".13" stroke={tone} strokeWidth="2" />
      <text x={node.x + w / 2} y={node.y + h / 2 - 2} textAnchor="middle" className="diagram-node-label" textLength={Math.min(w - 14, Math.max(28, node.title.length * 6.5))} lengthAdjust="spacingAndGlyphs">{node.title}</text>
      {node.sub && <text x={node.x + w / 2} y={node.y + h / 2 + 14} textAnchor="middle" className="diagram-node-sub" textLength={Math.min(w - 14, Math.max(24, node.sub.length * 4.5))} lengthAdjust="spacingAndGlyphs">{node.sub}</text>}
    </g>;
  }
  if (node.shape === 'cube') {
    const depth = 12;
    return <g>
      <polygon points={`${node.x},${node.y + depth} ${node.x + depth},${node.y} ${node.x + w},${node.y} ${node.x + w - depth},${node.y + depth}`} fill={tone} fillOpacity=".18" stroke={tone} strokeWidth="1.5" />
      <polygon points={`${node.x + w - depth},${node.y + depth} ${node.x + w},${node.y} ${node.x + w},${node.y + h - depth} ${node.x + w - depth},${node.y + h}`} fill={tone} fillOpacity=".1" stroke={tone} strokeWidth="1.5" />
      <rect x={node.x} y={node.y + depth} width={w - depth} height={h - depth} rx="5" fill="var(--card)" stroke={tone} strokeWidth="1.5" />
      <text x={node.x + (w - depth) / 2} y={node.y + 39} textAnchor="middle" className="diagram-node-label" textLength={Math.min(w - depth - 14, Math.max(28, node.title.length * 6.5))} lengthAdjust="spacingAndGlyphs">{node.title}</text>
      {node.sub && <text x={node.x + (w - depth) / 2} y={node.y + 57} textAnchor="middle" className="diagram-node-sub" textLength={Math.min(w - depth - 14, Math.max(24, node.sub.length * 4.5))} lengthAdjust="spacingAndGlyphs">{node.sub}</text>}
    </g>;
  }
  if (node.shape === 'table') {
    return <g>
      <rect x={node.x} y={node.y} width={w} height={h} rx="9" fill="var(--card)" stroke={tone} strokeWidth="1.6" />
      <path d={`M${node.x} ${node.y + 30}H${node.x + w}`} stroke={tone} strokeWidth="1.5" />
      <text x={node.x + w / 2} y={node.y + 19} textAnchor="middle" className="diagram-node-label">{node.title}</text>
      {(node.rows ?? []).slice(0, 3).map((row, i) => <g key={row}>
        <text x={node.x + 10} y={node.y + 52 + i * 22} className="diagram-node-sub">{row}</text>
        {i < (node.rows ?? []).length - 1 && <path d={`M${node.x + 8} ${node.y + 60 + i * 22}H${node.x + w - 8}`} stroke="var(--line)" strokeWidth=".8" />}
      </g>)}
    </g>;
  }
  return <g>
    <rect x={node.x} y={node.y} width={w} height={h} rx="12" fill="var(--card)" stroke="var(--line)" strokeWidth="1.2" />
    <rect x={node.x} y={node.y + 10} width="4" height={h - 20} rx="2" fill={tone} />
    <text x={node.x + w / 2} y={node.y + (node.sub ? h / 2 - 3 : h / 2 + 4)} textAnchor="middle" className="diagram-node-label" textLength={Math.min(w - 18, Math.max(30, node.title.length * 6.5))} lengthAdjust="spacingAndGlyphs">{node.title}</text>
    {node.sub && <text x={node.x + w / 2} y={node.y + h / 2 + 17} textAnchor="middle" className="diagram-node-sub" textLength={Math.min(w - 16, Math.max(26, node.sub.length * 4.5))} lengthAdjust="spacingAndGlyphs">{node.sub}</text>}
  </g>;
}

export default function SessionDiagram({ questionId }: { questionId: string }) {
  const spec = specs[questionId];
  const rawId = useId();
  const marker = `session-arrow-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  if (!spec) return null;
  const byId = new Map(spec.nodes.map((node) => [node.id, node]));
  return <figure className="diagram-frame session-diagram-frame">
    <svg className="diagram-svg" viewBox="0 0 760 260" role="img" aria-label={spec.caption}>
      <defs>
        {(['a', 'b', 'c'] as const).map((tone) => (
          <marker key={tone} id={`${marker}-${tone}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0 0L10 5L0 10Z" fill={`var(--${tone})`} />
          </marker>
        ))}
      </defs>
      <rect x="1" y="1" width="758" height="258" rx="16" fill="var(--surface)" fillOpacity=".28" stroke="var(--line)" />
      <text x="22" y="25" className="diagram-eyebrow">ENGINEERING MODEL</text>
      <text x="738" y="27" textAnchor="end" className="diagram-heading">{spec.caption}</text>
      <line x1="22" y1="39" x2="738" y2="39" stroke="var(--line)" />
      {(spec.groups ?? []).map((group) => <g key={group.label + group.x}>
        <rect x={group.x} y={group.y} width={group.w} height={group.h} rx="14" fill={`var(--${group.tone ?? 'a'})`} fillOpacity=".045" stroke={`var(--${group.tone ?? 'a'})`} strokeOpacity=".55" strokeDasharray={spec.layout === 'cluster' ? '6 4' : undefined} />
        <text x={group.x + group.w / 2} y={group.y + 18} textAnchor="middle" className="diagram-section-label">{group.label}</text>
      </g>)}
      {(spec.edges ?? []).map((edge, index) => {
        const from = byId.get(edge.from);
        const to = byId.get(edge.to);
        if (!from || !to) return null;
        const fw = from.w ?? 132; const fh = from.h ?? 72;
        const tw = to.w ?? 132; const th = to.h ?? 72;
        const x1 = from.x + fw / 2; const y1 = from.y + fh / 2;
        const x2 = to.x + tw / 2; const y2 = to.y + th / 2;
        const dx = x2 - x1; const dy = y2 - y1; const length = Math.max(1, Math.hypot(dx, dy));
        const sx = x1 + (dx / length) * Math.min(fw, fh) * .38;
        const sy = y1 + (dy / length) * Math.min(fw, fh) * .38;
        const ex = x2 - (dx / length) * Math.min(tw, th) * .42;
        const ey = y2 - (dy / length) * Math.min(tw, th) * .42;
        const tone = edge.tone ?? 'b';
        return <g key={`${edge.from}-${edge.to}-${index}`}>
          <path d={`M${sx} ${sy} L${ex} ${ey}`} fill="none" stroke={`var(--${tone})`} strokeWidth="2" strokeOpacity=".78" strokeDasharray={edge.dashed ? '5 4' : undefined} markerEnd={`url(#${marker}-${tone})`} />
          {edge.label && <text x={(sx + ex) / 2} y={(sy + ey) / 2 - 7} textAnchor="middle" className="diagram-tag">{edge.label}</text>}
        </g>;
      })}
      {spec.nodes.map((node) => <SessionNode key={node.id} node={node} />)}
      {spec.layout === 'cycle' && <g>
        <path d="M650 182 V220 Q650 232 638 232 H105 Q92 232 92 219 V182" fill="none" stroke="var(--c)" strokeWidth="2" strokeDasharray="5 4" />
        <path d="M92 182 L86 194 L98 194Z" fill="var(--c)" />
        <text x="370" y="225" textAnchor="middle" className="diagram-tag">حلقه بازخورد</text>
      </g>}
      <text x="380" y="250" textAnchor="middle" className="diagram-note" textLength={Math.min(710, Math.max(250, spec.note.length * 4.5))} lengthAdjust="spacingAndGlyphs">{spec.note}</text>
    </svg>
    <figcaption>{spec.caption} <span>/ Question-specific engineering diagram</span></figcaption>
  </figure>;
}

export const hasSessionDiagram = (questionId: string) => Boolean(specs[questionId]);
