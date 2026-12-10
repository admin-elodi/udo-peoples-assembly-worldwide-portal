export interface Review {
  id: string;
  slug: string;
  title: string;
  artist: string;
  collector?: string;
  gallery?: string;
  exhibition?: string;
  year: string;
  medium: string;
  dimensions?: string;
  excerpt: string;
  content: string;
  image: string;
  featured?: boolean;
  date: string;
  tags: string[];
  reviewType: 'exhibition' | 'work' | 'folio' | 'profile';
}

export interface CollectorProfile {
  id: string;
  name: string;
  folioSize: number;
  focus: string;
  location: string;
  quote: string;
}

export interface ServiceOffering {
  id: string;
  audience: 'galleries' | 'artists' | 'media' | 'collectors';
  title: string;
  summary: string;
  deliverables: string[];
  turnaround: string;
  startingAt: string;
}

export interface PartnerLogo {
  name: string;
  type: 'gallery' | 'magazine' | 'institution' | 'artist';
}