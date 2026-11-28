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
    title: 'درس اول · رایانافیزیکی',
    englishTitle: 'Cyber-Physical Systems',
    description: 'سامانه‌های هوشمند، ارتباط دنیای فیزیکی و محاسبات، کنترل و تاب‌آوری.',
    topicIds: ['cps'],
  },
  {
    id: 'research-methods',
    number: '02',
    title: 'درس دوم · روش تحقیق',
    englishTitle: 'Research Methods',
    description: 'صورت‌بندی مسئله پژوهشی و تبدیل موضوع به پرسش قابل بررسی.',
    topicIds: ['research-methods'],
  },
  {
    id: 'big-data',
    number: '03',
    title: 'کلان‌داده',
    englishTitle: 'Big Data',
    description: 'مفاهیم، معماری، پردازش، زیرساخت ابری و کیفیت داده.',
    topicIds: ['big-data-session-1', 'big-data-session-2'],
  },
  {
    id: 'social-networks',
    number: '04',
    title: 'شبکه‌های اجتماعی',
    englishTitle: 'Social Networks',
    description: 'تحلیل شبکه، الگوریتم‌ها، یادگیری ماشین، امنیت و انتشار اطلاعات.',
    topicIds: ['social-networks-session-1', 'social-networks-session-2'],
  },
];

export function getCourseSessions(course: Course, topics: Topic[]) {
  return course.topicIds
    .map((topicId) => topics.find((topic) => topic.id === topicId))
    .filter((topic): topic is Topic => Boolean(topic));
}
