export interface Question {
  id: string;
  title: string;
  en: string;
  summary: string;
  english: string;
  reference: string;
  quote: string;
  quote_fa: string;
  status: string;
  explanation: string;
  method: string;
}
export interface Topic {
  id: 'big-data' | 'networks';
  title: string;
  englishTitle: string;
  description: string;
  count: number;
  questions: Question[];
}
