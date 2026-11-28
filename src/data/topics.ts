import { questions as cps } from './cps';
import { questions as research } from './research';
import { questions as bigDataSession1 } from './bigdata';
import { questions as bigDataSession2 } from './bigdata-session2';
import { questions as socialSession1 } from './networks';
import { questions as socialSession2 } from './networks-session2';
import type { Topic } from '../types/content';

export const topics: Topic[] = [
  {
    id: 'cps',
    courseId: 'cps',
    title: 'رایانافیزیکی',
    englishTitle: 'Cyber-Physical Systems',
    sessionLabel: 'جلسه اول',
    description: 'مدل‌سازی لایه‌ها، بازخورد، تاب‌آوری، ایمنی و تشخیص خطا در سامانه‌های سایبرفیزیکی.',
    count: cps.length,
    questions: cps,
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
    id: 'big-data-session-1',
    courseId: 'big-data',
    title: 'کلان‌داده',
    englishTitle: 'Big Data',
    sessionLabel: 'جلسه اول',
    description: 'چرخه تحلیل، انواع تحلیل، ویژگی‌ها، انواع داده و فراداده.',
    count: bigDataSession1.length,
    questions: bigDataSession1,
  },
  {
    id: 'big-data-session-2',
    courseId: 'big-data',
    title: 'کلان‌داده',
    englishTitle: 'Big Data',
    sessionLabel: 'جلسه دوم',
    description: 'کارایی پردازش، زیرساخت ابری، اعتبارسنجی و پاک‌سازی داده‌های بزرگ.',
    count: bigDataSession2.length,
    questions: bigDataSession2,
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
];

export const allQuestions = topics.flatMap((topic) => topic.questions);
export const findQuestion = (id: string) => allQuestions.find((question) => question.id === id);
export const findTopicForQuestion = (id: string) => topics.find((topic) => topic.questions.some((question) => question.id === id));
