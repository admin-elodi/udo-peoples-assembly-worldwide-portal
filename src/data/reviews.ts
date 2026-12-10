import type { Review, CollectorProfile, ServiceOffering, PartnerLogo } from '@/types';

export const reviews: Review[] = [
  {
    id: '1',
    slug: 'the-weight-of-silence',
    title: 'The Weight of Silence',
    artist: 'Adaeze Okonkwo',
    collector: 'Private Collection, Lagos',
    gallery: 'Rele Gallery',
    exhibition: 'Quiet Rooms (2023)',
    year: '2023',
    medium: 'Oil on canvas',
    dimensions: '120 × 90 cm',
    excerpt:
      'In this work, stillness is not absence but accumulation - a quiet that has learned to hold its breath.',
    content:
      'There is a moment, standing before Adaeze Okonkwo\'s canvas, when the eye stops searching and begins to listen...',
    image: 'https://images.unsplash.com/photo-1578321272176-b7bbc0679853?w=1200&q=80',
    featured: true,
    date: '2024-11-12',
    tags: ['Painting', 'Contemporary', 'Abstraction'],
    reviewType: 'exhibition',
  },
  {
    id: '2',
    slug: 'bronze-as-memory',
    title: 'Bronze as Memory',
    artist: 'Kwame Mensah',
    collector: 'The Asante Folio',
    year: '2022',
    medium: 'Cast bronze',
    dimensions: '45 × 30 × 25 cm',
    excerpt:
      'A sculpture that asks what a body leaves behind when the body itself has gone.',
    content: 'Mensah\'s bronze figures occupy a strange threshold...',
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=1200&q=80',
    featured: true,
    date: '2024-10-03',
    tags: ['Sculpture', 'Bronze', 'Figurative'],
    reviewType: 'work',
  },
  {
    id: '3',
    slug: 'interiors-unfinished',
    title: 'Interiors, Unfinished',
    artist: 'Lila Farouk',
    gallery: 'Nubuke Foundation',
    exhibition: 'Rooms We Left (2024)',
    collector: 'Private Collection, Accra',
    year: '2024',
    medium: 'Mixed media on board',
    excerpt:
      'Rooms that refuse to close - where the wallpaper peels back to reveal another room beneath.',
    content: 'Farouk paints interiors the way a novelist writes marginalia...',
    image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=1200&q=80',
    date: '2024-09-18',
    tags: ['Mixed Media', 'Interior', 'Contemporary'],
    reviewType: 'exhibition',
  },
  {
    id: '4',
    slug: 'the-garden-remembers',
    title: 'The Garden Remembers',
    artist: 'Tunde Bakare',
    collector: 'Bakare Family Folio',
    year: '2021',
    medium: 'Acrylic and soil on linen',
    excerpt:
      'Paintings made with earth - literally - that ask what it means to own a landscape.',
    content: 'Bakare mixes soil from the sites he paints directly into his medium...',
    image: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=1200&q=80',
    date: '2024-08-22',
    tags: ['Painting', 'Landscape', 'Material'],
    reviewType: 'folio',
  },
  {
    id: '5',
    slug: 'portrait-of-a-custodian',
    title: 'Portrait of a Custodian',
    artist: 'Ngozi Eze',
    collector: 'The Eze Folio',
    year: '2023',
    medium: 'Charcoal on paper',
    excerpt:
      'A portrait series that turns the collector into the collected - the keeper into the kept.',
    content: 'Eze\'s charcoal portraits of collectors are among the most quietly radical...',
    image: 'https://images.unsplash.com/photo-1577720580479-7d839d829c73?w=1200&q=80',
    date: '2024-07-14',
    tags: ['Drawing', 'Portrait', 'Charcoal'],
    reviewType: 'profile',
  },
];

export const collectors: CollectorProfile[] = [
  {
    id: '1',
    name: 'The Okonkwo Folio',
    folioSize: 42,
    focus: 'West African abstraction, 1990-present',
    location: 'Lagos, Nigeria',
    quote:
      'Documenting a folio is not vanity. It is the difference between a private pleasure and a public inheritance.',
  },
  {
    id: '2',
    name: 'The Asante Folio',
    folioSize: 67,
    focus: 'Bronze and sculptural practice',
    location: 'Kumasi, Ghana',
    quote:
      'A collection without a record is a rumour. We wanted ours to be a fact.',
  },
  {
    id: '3',
    name: 'The Eze Folio',
    folioSize: 28,
    focus: 'Works on paper, figuration',
    location: 'Enugu, Nigeria',
    quote:
      'Every object in this house has a story. OrgAR helped us write them down before they faded.',
  },
];

export const services: ServiceOffering[] = [
  {
    id: 'gallery-exhibition-review',
    audience: 'galleries',
    title: 'Exhibition Reviews',
    summary:
      'An OrgAR review of your exhibition - written for the curious public, not only the converted. A durable critical record of the show.',
    deliverables: [
      'One long-form OrgAR review (1,200-2,000 words)',
      'Three shareable pull-quotes for social and press',
      'Photography direction notes for the curator',
      'Optional: 6-week social syndication rights',
    ],
    turnaround: '10-14 working days from visit',
    startingAt: 'From ₦280,000 / $350',
  },
  {
    id: 'gallery-catalog-essay',
    audience: 'galleries',
    title: 'Catalogue Essays',
    summary:
      'A commissioned essay for your exhibition catalogue, written in the OrgAR register: rigorous, readable, and built to outlive the show.',
    deliverables: [
      'Catalogue essay (2,500-4,000 words)',
      'Two editorial rounds',
      'Image captions and credit list',
      'Print and digital-ready manuscript',
    ],
    turnaround: '3-4 weeks',
    startingAt: 'From ₦450,000 / $550',
  },
  {
    id: 'artist-folio',
    audience: 'artists',
    title: 'Artist Folio Documentation',
    summary:
      'A complete OrgAR-format folio documenting your studio practice - the record that gallerists, curators and collectors will actually read.',
    deliverables: [
      'Documentation of up to 15 works (photos, dimensions, materials)',
      'An OrgAR profile review of your practice',
      'Artist statement editing and rewriting',
      'A permanent public-facing folio page',
    ],
    turnaround: '3 weeks',
    startingAt: 'From ₦180,000 / $220',
  },
  {
    id: 'artist-statement',
    audience: 'artists',
    title: 'Statement & Bio Rewriting',
    summary:
      'A clear, honest artist statement and bio - stripped of jargon, built for the people who will actually read them.',
    deliverables: [
      'Artist statement (300-500 words)',
      'Short and long-form biography',
      'One editorial round',
    ],
    turnaround: '7 working days',
    startingAt: 'From ₦60,000 / $75',
  },
  {
    id: 'media-syndication',
    audience: 'media',
    title: 'Syndication & Guest Reviews',
    summary:
      'For art magazines and blogs - license OrgAR reviews for republication, or commission guest reviews in the OrgAR register.',
    deliverables: [
      'Reprint rights to selected OrgAR reviews',
      'Bespoke commissioned reviews',
      'Editorial partnership agreements',
    ],
    turnaround: 'By arrangement',
    startingAt: 'Negotiable',
  },
  {
    id: 'media-editorial-partnership',
    audience: 'media',
    title: 'Editorial Partnership',
    summary:
      'A standing content partnership: regular OrgAR contributions, co-branded series, or a dedicated OrgAR column in your publication.',
    deliverables: [
      'Monthly or quarterly review series',
      'Co-branded editorial design',
      'Shared promotional assets',
    ],
    turnaround: 'Quarterly cycles',
    startingAt: 'By retainer',
  },
  {
    id: 'collector-folio',
    audience: 'collectors',
    title: 'Collector Folio Documentation',
    summary:
      'Document your folio as a custodian of cultural memory - with scholarship, context and public access built in.',
    deliverables: [
      'Full folio audit and photography',
      'OrgAR review for each work or grouping',
      'A private or public folio page',
      'Preservation and access recommendations',
    ],
    turnaround: '6-10 weeks depending on folio size',
    startingAt: 'By consultation',
  },
];

export const partnerLogos: PartnerLogo[] = [
  { name: 'Rele Gallery', type: 'gallery' },
  { name: 'Nubuke Foundation', type: 'institution' },
  { name: 'Art X Lagos', type: 'institution' },
  { name: 'Contemporary And', type: 'magazine' },
  { name: 'The Sole Adventurer', type: 'magazine' },
  { name: 'Independent artists', type: 'artist' },
];

// THIS IS THE LINE THAT WAS MISSING/BROKEN IN YOUR FILE
export const featuredReviews = reviews.filter((r) => r.featured);