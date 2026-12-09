export interface TimelineEntry {
  start: string;
  end: string;
  title: string;
  description: string;
}

export interface Skill {
  name: string;
  level: string;
}

export interface ResumeData {
  name: string;
  title: string;
  contact: {
    address: string;
    email: string;
    phone: string;
  };
  profile: string;
  education: TimelineEntry[];
  employment: TimelineEntry[];
  skills: Skill[];
}
