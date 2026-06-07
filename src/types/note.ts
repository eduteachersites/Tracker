export interface Note {
  id: string;
  date: string;
  category: string;
  text: string;
  createdAt: string;
  updatedAt?: string;
}

export interface Category {
  id: string;
  name: string;
  class: string;
  icon: string;
}

export type ViewType =
  | "home"
  | "calendar"
  | "export"
  | "category-detail"
  | "data-management"
  | "about"
  | "terms"
  | "privacy";
