import { PhotoItem, PujaInfo } from '../types';

export const DEFAULT_PUJA_INFO: PujaInfo = {
  pujaDates: 'October 18 – October 22, 2026 (Maha Sasthi to Maha Dashami)',
  historyText: 'Established in 1984 by the visionary elders of Pundal village, our Durga Puja Mandap has grown into the spiritual and cultural backbone of our community. What started as a modest bamboo structure has evolved into a magnificent annual celebration drawing thousands of devotees from neighboring villages and towns. Our festival continues to preserve ancient Bengal rural traditions, classical Dhak drumming, traditional alpana art, and sacred bhog distribution.',
  committeeMessage: 'Joy Maa Durga! On behalf of the Pundal Durga Puja Committee, we extend our heartfelt invitation and warm blessings to all devotees, families, and visitors. Our Durga Puja is organized through the collective love, selfless effort, and generous donations of our entire village. We pray that Goddess Durga bestows peace, health, prosperity, and joy upon every household.',
  updatedAt: new Date().toISOString(),
};

export const DEFAULT_PHOTOS: PhotoItem[] = [
  {
    id: 'photo-2025-1',
    year: '2025',
    caption: 'Majestic Pratima (Goddess Durga Idol) illumination during Maha Ashtami Aarti',
    imageUrl: 'https://images.unsplash.com/photo-1603899122634-f086ca5f53d3?auto=format&fit=crop&q=80&w=1200',
    thumbnailUrl: 'https://images.unsplash.com/photo-1603899122634-f086ca5f53d3?auto=format&fit=crop&q=80&w=400',
    order: 1,
    createdAt: '2025-10-20T18:00:00.000Z',
  },
  {
    id: 'photo-2025-2',
    year: '2025',
    caption: 'Village Dhakis (drummers) performing classical rhythmic beats during evening Sandhya Aarti',
    imageUrl: 'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&q=80&w=1200',
    thumbnailUrl: 'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&q=80&w=400',
    order: 2,
    createdAt: '2025-10-21T19:30:00.000Z',
  },
  {
    id: 'photo-2025-3',
    year: '2025',
    caption: 'Community Mahaprasad & Bhog distribution to over 3,000 village residents',
    imageUrl: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=1200',
    thumbnailUrl: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=400',
    order: 3,
    createdAt: '2025-10-22T13:00:00.000Z',
  },
  {
    id: 'photo-2024-1',
    year: '2024',
    caption: 'Traditional eco-friendly terracotta Mandap structure illuminated at night',
    imageUrl: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&q=80&w=1200',
    thumbnailUrl: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&q=80&w=400',
    order: 1,
    createdAt: '2024-10-10T19:00:00.000Z',
  },
  {
    id: 'photo-2024-2',
    year: '2024',
    caption: 'Sindoor Khela celebrations on Vijayadashami morning with village women',
    imageUrl: 'https://images.unsplash.com/photo-1601058268499-e52658b8bb88?auto=format&fit=crop&q=80&w=1200',
    thumbnailUrl: 'https://images.unsplash.com/photo-1601058268499-e52658b8bb88?auto=format&fit=crop&q=80&w=400',
    order: 2,
    createdAt: '2024-10-12T11:00:00.000Z',
  },
  {
    id: 'photo-2023-1',
    year: '2023',
    caption: 'Golden lighting decoration along the main entrance road of Pundal village',
    imageUrl: 'https://images.unsplash.com/photo-1514222709107-a180c68d72b4?auto=format&fit=crop&q=80&w=1200',
    thumbnailUrl: 'https://images.unsplash.com/photo-1514222709107-a180c68d72b4?auto=format&fit=crop&q=80&w=400',
    order: 1,
    createdAt: '2023-10-21T20:00:00.000Z',
  }
];
