import { questions as cps } from './cps';
import { questions as research } from './research';
import { questions as bigDataSession1 } from './bigdata';
import { questions as bigDataSession2 } from './bigdata-session2';
import { questions as bigDataSession3 } from './bigdata-session3';
import { questions as socialSession1 } from './networks';
import { questions as socialSession2 } from './networks-session2';
import { questions as socialSession3 } from './networks-session3';
import { questions as cpsSession2 } from './cps-session2';
import { questions as researchSession2 } from './research-session2';
import type { Topic } from '../types/content';

export const topics: Topic[] = [
  {
    id: 'cps',
    courseId: 'cps',
    title: 'سامانه‌های سایبرفیزیکی (CPS)',
    englishTitle: 'Cyber-Physical Systems',
    sessionLabel: 'جلسه اول',
    description: 'مدل‌سازی لایه‌ها، بازخورد، تاب‌آوری، ایمنی و تشخیص خطا در سامانه‌های سایبرفیزیکی.',
    count: cps.length,
    questions: cps,
  },
  {
    id: 'cps-session-2',
    courseId: 'cps',
    title: 'سامانه‌های سایبرفیزیکی (CPS)',
    englishTitle: 'Cyber-Physical Systems',
    sessionLabel: 'جلسه دوم',
    description: 'صنعت ۴.۰، اتوماسیون هوشمند، همزاد دیجیتال، V2X، اخلاق و تاب‌آوری سامانه‌های توزیع‌شده.',
    count: cpsSession2.length,
    questions: cpsSession2,
  },
  {
    id: 'research-methods',
    courseId: 'research-methods',
    title: 'روش تحقیق',
    englishTitle: 'Research Methods',
    sessionLabel: 'جلسه اول',
    description: 'تبدیل حوزه علاقه به مسئله پژوهشی و صورت‌بندی پرسش قابل تحقیق.',
    count: research.length,
    questions: research,
  },
  {
    id: 'research-methods-session-2',
    courseId: 'research-methods',
    title: 'روش تحقیق',
    englishTitle: 'Research Methods',
    sessionLabel: 'جلسه دوم',
    description: 'متغیرها، فرضیه‌سازی، نمونه‌گیری، اعتبار و پایایی، رویکردهای کمی و کیفی و طراحی پژوهش.',
    count: researchSession2.length,
    questions: researchSession2,
  },
  {
    id: 'big-data-session-1',
    courseId: 'big-data',
    title: 'تحلیل کلان داده‌ها',
    englishTitle: 'Big Data Analytics',
    sessionLabel: 'جلسه اول',
    description: 'چرخه تحلیل، انواع تحلیل، ویژگی‌ها، انواع داده و فراداده.',
    count: bigDataSession1.length,
    questions: bigDataSession1,
  },
  {
    id: 'big-data-session-2',
    courseId: 'big-data',
    title: 'تحلیل کلان داده‌ها',
    englishTitle: 'Big Data Analytics',
    sessionLabel: 'جلسه دوم',
    description: 'کارایی پردازش، زیرساخت ابری، اعتبارسنجی و پاک‌سازی داده‌های بزرگ.',
    count: bigDataSession2.length,
    questions: bigDataSession2,
  },
  {
    id: 'big-data-session-3',
    courseId: 'big-data',
    title: 'تحلیل کلان داده‌ها',
    englishTitle: 'Big Data Analytics',
    sessionLabel: 'جلسه سوم',
    description: 'خوشه، SQL و NoSQL، API، شاردینگ، افزونگی، تکراربرداری و طراحی پایگاه داده.',
    count: bigDataSession3.length,
    questions: bigDataSession3,
  },
  {
    id: 'social-networks-session-1',
    courseId: 'social-networks',
    title: 'شبکه‌های اجتماعی',
    englishTitle: 'Social Networks',
    sessionLabel: 'جلسه اول',
    description: 'مبانی گراف، تحلیل شبکه، انتشار اطلاعات، تشخیص جامعه و رفتار کاربران.',
    count: socialSession1.length,
    questions: socialSession1,
  },
  {
    id: 'social-networks-session-2',
    courseId: 'social-networks',
    title: 'شبکه‌های اجتماعی',
    englishTitle: 'Social Networks',
    sessionLabel: 'جلسه دوم',
    description: 'رتبه‌بندی بلادرنگ، اخبار جعلی، GNN، یادگیری فدرال، امنیت و حملات خصمانه.',
    count: socialSession2.length,
    questions: socialSession2,
  },
  {
    id: 'social-networks-session-3',
    courseId: 'social-networks',
    title: 'شبکه‌های اجتماعی',
    englishTitle: 'Social Networks',
    sessionLabel: 'جلسه سوم',
    description: 'اعتیاد رفتاری، حباب فیلتر، معماری لایه‌ای، امنیت، برندسازی شخصی و مدیریت آگاهانه الگوریتم‌ها.',
    count: socialSession3.length,
    questions: socialSession3,
  },
];

export const allQuestions = topics.flatMap((topic) => topic.questions);
export const findQuestion = (id: string) => allQuestions.find((question) => question.id === id);
export const findTopicForQuestion = (id: string) => topics.find((topic) => topic.questions.some((question) => question.id === id));
