import type { Topic } from '../types/content';

export interface Course {
  id: string;
  number: string;
  title: string;
  englishTitle: string;
  description: string;
  topicIds: string[];
}

export const courses: Course[] = [
  {
    id: 'cps',
    number: '01',
    title: 'سامانه‌های سایبرفیزیکی (CPS)',
    englishTitle: 'Cyber-Physical Systems',
    description: 'تعامل محاسبات و فرایندهای فیزیکی، کنترل هوشمند، صنعت ۴.۰، ایمنی و تاب‌آوری.',
    topicIds: ['cps', 'cps-session-2'],
  },
  {
    id: 'research-methods',
    number: '02',
    title: 'روش تحقیق',
    englishTitle: 'Research Methods',
    description: 'صورت‌بندی مسئله پژوهشی و تبدیل موضوع به پرسش قابل بررسی.',
    topicIds: ['research-methods', 'research-methods-session-2'],
  },
  {
    id: 'big-data',
    number: '03',
    title: 'تحلیل کلان داده‌ها',
    englishTitle: 'Big Data Analytics',
    description: 'معماری داده‌های بزرگ، پایگاه‌های داده، پردازش توزیع‌شده، مقیاس‌پذیری و تحلیل داده.',
    topicIds: ['big-data-session-1', 'big-data-session-2', 'big-data-session-3'],
  },
  {
    id: 'social-networks',
    number: '04',
    title: 'شبکه‌های اجتماعی',
    englishTitle: 'Social Networks',
    description: 'تحلیل شبکه، الگوریتم‌ها، یادگیری ماشین، امنیت و انتشار اطلاعات.',
    topicIds: ['social-networks-session-1', 'social-networks-session-2', 'social-networks-session-3'],
  },
];

export function getCourseSessions(course: Course, topics: Topic[]) {
  return course.topicIds
    .map((topicId) => topics.find((topic) => topic.id === topicId))
    .filter((topic): topic is Topic => Boolean(topic));
}
