export interface PhotoItem {
  id: string;
  year: string;
  caption: string;
  imageUrl: string;
  thumbnailUrl?: string;
  order: number;
  createdAt?: string;
}

export interface PujaInfo {
  pujaDates: string;
  historyText: string;
  committeeMessage: string;
  updatedAt?: string;
}

export interface AdminUser {
  uid: string;
  email: string | null;
}

export type ActiveTab = 'home' | 'about' | 'memories' | 'donate' | 'admin';
