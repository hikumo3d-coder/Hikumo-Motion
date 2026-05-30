export interface Project {
  id: string;
  title: string;
  category: 'cgi' | 'motion' | 'spatial';
  year: string;
  client: string;
  role: string;
  software: string[];
  thumbnail: string; // Curated placeholder/live preview URL
  highRes: string; // High-res cover
  genericThumbnail: string; // Easily swappable generic name (e.g. '/images/01_cover.jpg')
  genericStills: string[]; // Generic swappable stills list (e.g. ['/images/01_still_1.jpg', '/images/01_still_2.jpg'])
  stills: string[]; // Actual image URLs/paths for the 6 stills grid
  videoUrl?: string; // Vimeo player URL, e.g., 'https://player.vimeo.com/video/1126771717'
  videoLoopUrl?: string;
  description: string;
  details: string[];
}

export interface Inquiry {
  id: string;
  clientName: string;
  email: string;
  projectType: string;
  budget: string;
  message: string;
  createdAt: string;
}
