export interface ProjectItem {
  title: string;
  category: string;
  problem: string;
  solution: string;
  schoolContext: string;
  icon: string;
  imageUrl: string;
}

export interface ContextConnectionItem {
  title: string;
  description: string;
  icon: string;
}

export interface MethodItem {
  title: string;
  description: string;
}

export interface IdeaItem {
  title: string;
  description: string;
  icon: string;
}

export interface ContactInfo {
  label: string;
  value: string;
  href: string;
  type: 'email' | 'whatsapp' | 'link';
}