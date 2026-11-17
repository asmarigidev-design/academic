import { questions as bigData } from './bigdata';
import { questions as networks } from './networks';
import type { Topic } from '../types/content';

export const topics: Topic[] = [
 { id:'big-data', title:'کلان‌داده', englishTitle:'Big Data', description:'مبانی معماری، تحلیل، کیفیت و مدیریت داده در مقیاس بزرگ.', count:bigData.length, questions:bigData },
 { id:'networks', title:'شبکه‌های کامپیوتری و اجتماعی', englishTitle:'Computer & Social Networks', description:'مدل‌سازی گراف، انتشار اطلاعات، تحلیل ساختار و تاب‌آوری شبکه.', count:networks.length, questions:networks }
];
export const allQuestions = topics.flatMap(t => t.questions);
export const findQuestion = (id:string) => allQuestions.find(q => q.id === id);
export const findTopicForQuestion = (id:string) => topics.find(t => t.questions.some(q => q.id === id));
