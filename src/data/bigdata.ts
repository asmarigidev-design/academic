import type { Question } from '../types/content';

export const questions: Question[] = [
  {
    "id": "bd-1",
    "title": "رویکرد تحلیلی داده‌های بزرگ و چرخه عمر آن را توضیح دهید.",
    "en": "Explain the Big Data Analytics approach and its lifecycle.",
    "summary": "تحلیل کلان‌داده داده‌های خام، حجیم و پیچیده را به اطلاعات مفید و دانش قابل اقدام تبدیل می‌کند. چرخه‌ای متداول شامل کشف مسئله، دریافت داده، آماده‌سازی، برنامه‌ریزی مدل، ساخت مدل، ارائه نتایج، استقرار و پایش است. این فرایند کاملاً خطی نیست؛ مشکلات کیفیت داده یا تغییر نیازمندی‌ها ممکن است بازگشت به مراحل قبلی را لازم کند.",
    "english": "Big Data Analytics transforms raw, large, and complex datasets into useful information and actionable knowledge. A typical lifecycle includes problem discovery, data acquisition, preparation, model planning, model building, communicating results, deployment, and monitoring. The process is iterative rather than strictly linear: data-quality problems or changing requirements may require revisiting earlier stages.",
    "reference": "Chapman, P. et al. (2000). CRISP-DM 1.0: Step-by-step Data Mining Guide؛ IBM SPSS Modeler, CRISP-DM Help Overview. برای معماری و تعاریف کلان‌داده نیز Chang & Grady (2019), NIST SP 1500-1r2.",
    "quote": "“The data analytics life cycle is the set of processes that transforms raw data into actionable knowledge.”",
    "quote_fa": "«چرخه عمر تحلیل داده مجموعه فرایندهایی است که داده خام را به دانش قابل اقدام تبدیل می‌کند.» (ترجمه غیررسمی)",
    "explanation": "چرخه عمر تحلیل کلان‌داده یک فرایند مهندسی تکرارشونده است، نه صرفاً اجرای الگوریتم روی داده حجیم. کار با تعریف مسئله و معیار موفقیت آغاز می‌شود؛ سپس منابع داده، مجوز استفاده، مالکیت، کیفیت و محدودیت‌های حریم خصوصی مشخص می‌شوند. داده از پایگاه‌های عملیاتی، فایل، API یا جریان رویداد دریافت می‌شود. در آماده‌سازی، داده‌های تکراری و ناسازگار اصلاح، مقادیر گمشده مدیریت و ویژگی‌های مناسب ساخته می‌شوند. پس از انتخاب روش و طراحی آزمایش، مدل یا تحلیل ساخته و با داده مستقل ارزیابی می‌شود. نتایج باید برای تصمیم‌گیرنده قابل فهم باشد و در مرحله استقرار، کیفیت، هزینه، تأخیر و تغییر توزیع داده پایش شود.\n\nاین چرخه خطی نیست: اگر کیفیت داده نامناسب باشد، باید به مرحله دریافت یا آماده‌سازی برگشت؛ اگر عملکرد مدل در محیط واقعی افت کند، ممکن است تعریف مسئله، ویژگی‌ها یا مدل نیازمند بازنگری باشد.",
    "method": "گام‌های اجرایی: تعریف مسئله و KPI؛ شناسایی و گردآوری داده؛ پاک‌سازی و یکپارچه‌سازی؛ تحلیل اکتشافی و انتخاب روش؛ ساخت و اعتبارسنجی؛ ارائه نتایج؛ استقرار و پایش. محدودیت مهم این است که مدل خوب در محیط آزمایشگاهی الزاماً در محیط واقعی خوب نمی‌ماند. معیارهای پایش شامل کیفیت پیش‌بینی، تازگی داده، تأخیر، هزینه پردازش و اثر بر شاخص اصلی است. مثال: پیش‌بینی ریزش مشتری با داده ورود، خرید و تعامل و پایش افت دقت پس از تغییر رفتار کاربران.",
    "referenceUrl": "https://www.ibm.com/docs/en/spss-modeler/saas?topic=dm-crisp-help-overview"
  },
  {
    "id": "bd-2",
    "title": "رویکرد تحلیلی توصیفی داده‌های بزرگ را توضیح دهید.",
    "en": "Discuss descriptive analytics in Big Data.",
    "summary": "تحلیل توصیفی داده‌های گذشته و موجود را خلاصه می‌کند تا روشن شود چه اتفاقی افتاده یا اکنون چه وضعیتی برقرار است. روش‌های رایج شامل تجمیع، گروه‌بندی، توزیع فراوانی، آمارهای خلاصه، داشبورد و نمایش روندهاست. این روش به‌تنهایی رابطه علت و معلولی را اثبات نمی‌کند و آینده را نیز پیش‌بینی نمی‌کند.",
    "english": "Descriptive analytics summarizes historical and current data to explain what has happened or what is happening. Common techniques include aggregation, grouping, frequency distributions, summary statistics, dashboards, and trend visualization. It does not by itself establish causality or forecast future outcomes.",
    "reference": "Sharda, R., Delen, D., & Turban, E. (2018). Business Intelligence, Analytics, and Data Science: A Managerial Perspective (4th ed.). Pearson. فصل‌های ۲ و ۳ درباره تحلیل توصیفی.",
    "quote": "",
    "quote_fa": "نقل‌قول دقیقِ تأییدشده در دسترس نیست.",
    "explanation": "تحلیل توصیفی به پرسش «چه اتفاقی افتاده است؟» پاسخ می‌دهد. داده‌های تاریخی یا جاری را با شمارش، جمع، میانگین، میانه، صدک‌ها، گروه‌بندی، توزیع فراوانی و نمودار روند خلاصه می‌کند. در کلان‌داده ممکن است داده از چند منبع و با تأخیرهای متفاوت برسد؛ بنابراین تعریف شاخص، بازه زمانی، منطقه زمانی، حذف تکرار و نحوه برخورد با داده ناقص باید یکسان باشد. خروجی معمولاً گزارش، داشبورد یا مجموعه‌ای از شاخص‌های قابل مقایسه است.\n\nتحلیل توصیفی پایه تحلیل‌های بعدی است، اما علت وقوع یک رویداد را اثبات نمی‌کند. مشاهده هم‌زمان افزایش تبلیغات و فروش به‌تنهایی ثابت نمی‌کند تبلیغات علت افزایش فروش بوده است.",
    "method": "مراحل: تعریف پرسش و شاخص؛ کنترل کیفیت؛ تجمیع بر اساس زمان، محصول یا گروه کاربری؛ بررسی توزیع و روند؛ و ارائه گزارش. میانگین را در کنار میانه و صدک‌ها ببینید تا داده پرت پنهان نماند. معیارها: کامل‌بودن و تازگی داده، سازگاری شاخص‌ها، زمان پاسخ داشبورد و دقت محاسبه. مثال: گزارش فروش روزانه، نرخ لغو و میانگین ارزش سبد خرید؛ برای فهم علت افت فروش باید تحلیل تشخیصی یا آزمایش انجام شود.",
    "referenceUrl": "https://www.pearson.com/en-us/subject-catalog/p/business-intelligence-analytics-and-data-science-a-managerial-perspective/P200000001822?view=educator"
  },
  {
    "id": "bd-3",
    "title": "تحلیل پیش‌بینی‌کننده و تجویزی کلان‌داده را توضیح دهید.",
    "en": "Explain predictive and prescriptive Big Data analytics.",
    "summary": "تحلیل پیش‌بینی‌کننده با داده‌های تاریخی، مدل‌های آماری و یادگیری ماشین، نتایج احتمالی آینده را برآورد می‌کند و به پرسش «چه اتفاقی احتمالاً رخ می‌دهد؟» پاسخ می‌دهد. تحلیل تجویزی پیش‌بینی‌ها را با اهداف، محدودیت‌ها، بهینه‌سازی، شبیه‌سازی و قواعد تصمیم ترکیب می‌کند تا اقدام مناسب را پیشنهاد دهد. پیشنهاد بهینه زمانی مفید است که تابع هدف و محدودیت‌ها شرایط واقعی تصمیم را درست بازنمایی کنند.",
    "english": "Predictive analytics uses historical data, statistical models, and machine learning to estimate likely future outcomes: what is likely to happen? Prescriptive analytics combines predictions with objectives, constraints, optimization, simulation, and decision rules to recommend an action: what should be done? Recommendations are only useful when the objective function and constraints represent the real decision context.",
    "reference": "Frazzetto, D. et al. (2019). Prescriptive Analytics: A Survey of Emerging Trends and Technologies. The VLDB Journal, 28, 575–595. DOI: 10.1007/s00778-019-00539-y؛ همچنین Sharda et al. (2018), فصل‌های ۴ تا ۶.",
    "quote": "",
    "quote_fa": "نقل‌قول دقیقِ تأییدشده در دسترس نیست.",
    "explanation": "تحلیل پیش‌بینی‌کننده با داده‌های گذشته و متغیرهای توضیحی، احتمال یا مقدار یک رویداد آینده را تخمین می‌زند؛ مانند تقاضای فردا، ریزش مشتری یا خرابی تجهیز. روش‌ها از رگرسیون و سری زمانی تا درخت تصمیم و شبکه عصبی را شامل می‌شوند. تحلیل تجویزی یک گام جلوتر است: خروجی پیش‌بینی را با تابع هدف، محدودیت منابع، هزینه، ریسک و قواعد تصمیم ترکیب می‌کند تا اقدام مناسب پیشنهاد شود. بنابراین پیش‌بینی می‌گوید چه چیزی احتمالاً رخ می‌دهد و تجویز می‌پرسد با توجه به آن چه اقدامی بهتر است.\n\nپیش‌بینی دقیق لزوماً تصمیم خوب تولید نمی‌کند؛ اگر تابع هدف یا محدودیت‌ها نادرست تعریف شوند، پیشنهاد سیستم نیز نامناسب خواهد بود.",
    "method": "ابتدا مدل پیش‌بینی را با داده آموزشی بسازید و با داده مستقل، ترجیحاً تقسیم زمانی، ارزیابی کنید. سپس خروجی را وارد مسئله بهینه‌سازی یا شبیه‌سازی کنید و سناریوها را مقایسه کنید. معیارهای پیش‌بینی می‌تواند MAE، RMSE، AUC یا معیارهای سری زمانی باشد؛ معیار تجویزی شامل هزینه، سود، سطح خدمت و مصرف منابع است. مثال: پیش‌بینی تقاضا و سپس تعیین مقدار سفارش با توجه به بودجه و ظرفیت انبار.",
    "referenceUrl": "https://doi.org/10.1007/s00778-019-00539-y"
  },
  {
    "id": "bd-4",
    "title": "ویژگی‌های کلان‌داده را از نظر حجم، سرعت، تنوع و صحت بررسی کنید.",
    "en": "Discuss Big Data characteristics: Volume, Velocity, Variety, and Veracity.",
    "summary": "حجم (Volume) مقدار داده‌ای است که باید ذخیره و پردازش شود. سرعت (Velocity) نرخ تولید، انتقال و پردازش داده است. تنوع (Variety) گوناگونی منابع و قالب‌ها، از جمله داده ساختاریافته، نیمه‌ساختاریافته و بدون ساختار را نشان می‌دهد. صحت و اعتمادپذیری (Veracity) به کیفیت داده، از جمله دقت، کامل‌بودن، سازگاری و عدم‌قطعیت مربوط است. این ابعاد بر یکدیگر اثر می‌گذارند و انتخاب معماری را تحت تأثیر قرار می‌دهند.",
    "english": "Volume is the amount of data to be stored and processed. Velocity is the rate at which data is generated, transmitted, and processed. Variety is the diversity of sources and formats, including structured, semi-structured, and unstructured data. Veracity concerns data quality and trustworthiness, including accuracy, completeness, consistency, and uncertainty. These dimensions interact and affect architecture choices.",
    "reference": "Chang, W. L., Grady, N., & NIST Big Data Public Working Group (2019). NIST Big Data Interoperability Framework: Volume 1, Definitions, NIST SP 1500-1r2. در این چارچوب Variability نیز از ویژگی‌های مهم است و Veracity در تعریف دقت داده مطرح می‌شود.",
    "quote": "“Big Data consists of extensive datasets—primarily in the characteristics of volume, variety, velocity, and/or variability—that require a scalable architecture...”",
    "quote_fa": "«کلان‌داده از مجموعه‌داده‌های گسترده‌ای تشکیل می‌شود که عمدتاً با ویژگی‌های حجم، تنوع، سرعت و/یا تغییرپذیری شناخته می‌شوند و به معماری مقیاس‌پذیر نیاز دارند.» (ترجمه غیررسمی)",
    "explanation": "حجم (Volume) مقدار داده و نیاز ذخیره‌سازی و پردازش را نشان می‌دهد؛ سرعت (Velocity) نرخ تولید، ورود و پردازش؛ تنوع (Variety) تفاوت قالب‌ها و منابع مانند جدول، متن، تصویر و ویدئو؛ و صحت/اعتمادپذیری (Veracity) کیفیت، دقت، کامل‌بودن و عدم‌قطعیت داده را بیان می‌کند. این ابعاد بر انتخاب معماری، ذخیره‌سازی، پردازش و کنترل کیفیت اثر می‌گذارند.\n\nنکته انتساب علمی: چارچوب NIST در تعریف کلان‌داده Volume، Variety، Velocity و Variability را برجسته می‌کند و Veracity را جداگانه در بحث کیفیت داده بررسی می‌کند. در بسیاری از منابع آموزشی، 4V با Veracity به‌جای Variability معرفی می‌شود؛ بنابراین باید صورت‌بندی را به منبع مربوط نسبت داد.",
    "method": "برای هر بُعد شاخص عملی تعریف کنید: حجم بر حسب بایت یا رکورد؛ سرعت بر حسب رویداد در ثانیه و تأخیر؛ تنوع بر اساس تعداد و پیچیدگی قالب‌ها؛ صحت با نرخ خطا، کامل‌بودن و سازگاری. این ابعاد مستقل نیستند؛ سرعت بالا ممکن است کنترل کیفیت را دشوار کند و تنوع بیشتر یکپارچه‌سازی را پیچیده سازد.",
    "referenceUrl": "https://doi.org/10.6028/NIST.SP.1500-1r2"
  },
  {
    "id": "bd-5",
    "title": "انواع داده‌های مختلف را معرفی و مقایسه کنید.",
    "en": "Introduce and compare the different types of data.",
    "summary": "داده ساختاریافته از طرح‌واره‌ای از پیش تعریف‌شده پیروی می‌کند و معمولاً در جدول‌های رابطه‌ای ذخیره می‌شود. داده نیمه‌ساختاریافته از کلید، برچسب یا فیلدهای تو‌در‌تو استفاده می‌کند، اما به طرح‌واره جدولی سخت‌گیرانه نیاز ندارد؛ JSON و XML نمونه‌اند. داده بدون ساختار از طرح‌واره جدولی ثابت پیروی نمی‌کند و متن آزاد، تصویر، صوت و ویدئو را شامل می‌شود. این دسته‌بندی شکل سازمان‌دهی داده را توصیف می‌کند، نه الزاماً فناوری ذخیره‌سازی را.",
    "english": "Structured data follows a predefined schema and is commonly stored in relational tables. Semi-structured data uses keys, tags, or nested fields without requiring a rigid tabular schema; JSON and XML are examples. Unstructured data does not follow a fixed tabular schema and includes free text, images, audio, and video. This classification describes organization, not necessarily the storage technology.",
    "reference": "Chang, W. L., Grady, N., & NIST Big Data Public Working Group (2019). NIST Big Data Interoperability Framework: Volume 1, Definitions, NIST SP 1500-1r2. بخش تعاریف داده ساختاریافته و بدون ساختار.",
    "quote": "“Semi-structured data refers to datasets in formats such as XML...”",
    "quote_fa": "«داده نیمه‌ساختاریافته به مجموعه‌داده‌هایی در قالب‌هایی مانند XML اشاره دارد...» (ترجمه غیررسمی)",
    "explanation": "داده ساختاریافته از طرح‌واره مشخص و فیلدهای تعریف‌شده پیروی می‌کند؛ مانند جدول سفارش شامل شناسه، تاریخ و مبلغ. داده نیمه‌ساختاریافته دارای کلید، برچسب یا ساختار تو‌در‌تو است، اما الزاماً جدول ثابت ندارد؛ JSON و XML نمونه‌اند. داده بدون ساختار قالب جدولی از پیش تعیین‌شده ندارد؛ متن آزاد، تصویر، صوت و ویدئو در این گروه قرار می‌گیرند.\n\nاین دسته‌بندی میزان سازمان‌یافتگی داده را نشان می‌دهد، نه فناوری قطعی ذخیره‌سازی. برای مثال، JSON را می‌توان در پایگاه رابطه‌ای نیز ذخیره کرد و برای تصویر می‌توان فراداده قابل جست‌وجو تولید کرد.",
    "method": "انتخاب فناوری باید بر اساس الگوی پرس‌وجو، نیاز تراکنشی، تغییرپذیری ساختار، حجم و هزینه انجام شود. داده ساختاریافته اغلب در RDBMS، داده نیمه‌ساختاریافته در پایگاه سندگرا و فایل رسانه‌ای در Object Storage نگهداری می‌شود؛ اما این‌ها قواعد انحصاری نیستند. معیار ارزیابی: هزینه، سرعت پرس‌وجو، انعطاف طرح‌واره، یکپارچگی و هزینه تبدیل داده.",
    "referenceUrl": "https://doi.org/10.6028/NIST.SP.1500-1r2"
  },
  {
    "id": "bd-6",
    "title": "فراداده (Metadata) چیست و چه نقشی در مدیریت کلان‌داده دارد؟",
    "en": "What is metadata and what role does it play in Big Data management?",
    "summary": "فراداده اطلاعاتی است که منبع اطلاعاتی دیگری را توصیف می‌کند یا درباره آن زمینه فراهم می‌آورد؛ به‌اختصار «داده درباره داده» نامیده می‌شود. فراداده توصیفی به کشف و فهم منابع کمک می‌کند. فراداده مدیریتی برای اداره منابع به‌کار می‌رود. فراداده ساختاری ارتباط میان بخش‌های یک منبع را توصیف می‌کند. فراداده از جست‌وجو، تعامل‌پذیری، نگهداری و حاکمیت داده پشتیبانی می‌کند.",
    "english": "Metadata is information that describes, explains, or provides context about another information resource; it is often summarized as “data about data.” Descriptive metadata supports discovery and understanding. Administrative metadata supports resource management. Structural metadata describes relationships among parts of a resource. Metadata supports search, interoperability, preservation, and governance.",
    "reference": "Riley, J. (2017). Understanding Metadata: What Is Metadata, and What Is It For? A Primer. National Information Standards Organization (NISO).",
    "quote": "“The classic definition is literal, based on the etymology of the word itself—metadata is ‘data about data.’”",
    "quote_fa": "«تعریف کلاسیک، بر پایه ریشه واژه، این است که فراداده “داده درباره داده” است.» (ترجمه غیررسمی)",
    "explanation": "فراداده اطلاعاتی درباره یک منبع داده است که شناسایی، کشف، فهم، مدیریت و استفاده صحیح از آن را ممکن می‌کند؛ به بیان کوتاه «داده درباره داده». فراداده توصیفی برای کشف و شناسایی منبع، فراداده ساختاری برای توصیف رابطه اجزا و فراداده مدیریتی برای اداره فنی، حقوقی و اجرایی منبع به‌کار می‌رود. در کلان‌داده، کاتالوگ داده و lineage مشخص می‌کنند داده از کجا آمده، چه تبدیل‌هایی روی آن انجام شده و کدام گزارش یا مدل به آن وابسته است.",
    "method": "برای هر مجموعه‌داده نام، شرح، مالک، منبع، زمان ایجاد و به‌روزرسانی، قالب، طرح‌واره، طبقه‌بندی حساسیت، مجوز، کیفیت و وابستگی‌ها را ثبت کنید. فراداده منسوخ یا اشتباه می‌تواند به اندازه داده نادرست آسیب‌زا باشد؛ ثبت فراداده به‌تنهایی امنیت را تضمین نمی‌کند. معیارها: کامل‌بودن کاتالوگ، تازگی، قابلیت ردیابی و زمان یافتن داده.",
    "referenceUrl": "https://www.niso.org/publications/understanding-metadata-2017"
  }
];
