export interface Subject {
  id: number;
  term: number;
  code: string;
  name: string;
  description: string;
  importance: string;
  applications: string[];
  credits: number;
  prerequisites?: string[];
  learningOutcomes?: string[];
}

export interface Term {
  id: number;
  name: string;
  year: string;
  subjectsCount: number;
}