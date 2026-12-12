export type AgendaCategory = 'Günlük Plan' | 'İş & Eğitim' | 'Kişisel Notlar';

export type AgendaPriority = 'low' | 'medium' | 'high';

export type ThemeKey = 'sand' | 'sage' | 'rose' | 'lavender' | 'ocean';

export interface AgendaItem {
  id: string;
  title: string;
  content: string;
  category: AgendaCategory;
  priority: AgendaPriority;
  date: string;
  completed: boolean;
  createdAt: string;
}

export interface UserProfile {
  name: string;
  role: string;
  theme: ThemeKey;
}

export interface ThemeOption {
  key: ThemeKey;
  label: string;
  swatch: string;
}