
export interface Project {
  id: string;
  title: string;
  tag: string;
  description: string;
  technologies: string[];
  icon: string;
  gradient: string;
}

export interface ExpertiseItem {
  id: string;
  title: string;
  skills: string[];
  icon: string;
  colorClass: string;
}
