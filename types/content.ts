export interface Question {
  id: string;
  title: string;
  en: string;
  summary: string;
  english: string;
  reference: string;
  referenceUrl?: string;
  quote: string;
  quote_fa: string;
  explanation: string;
  method: string;
  notes?: string;
}

export interface Topic {
  id: string;
  courseId: string;
  title: string;
  englishTitle: string;
  sessionLabel: string;
  description: string;
  count: number;
  questions: Question[];
}
