export interface SlideshowPhoto {
  id: string;
  src: string;
  alt: string;
}

export interface VisionMetric {
  value: string;
  label: string;
}

export interface VisionContent {
  eyebrow: string;
  quote: string;
  description: string;
  image: string;
  metrics: VisionMetric[];
}

export interface CoupleCeremony {
  id: string;
  label: string;
}

export interface CouplePhoto {
  url: string;
  caption: string;
  ceremony: string;
  aspect?: 'tall' | 'wide' | 'square';
}

export interface CoupleItem {
  id: string;
  slug: string;
  names: string;
  tagline: string;
  venue: string;
  location: string;
  date: string;
  coverImage: string;
  story: string;
  photoCount: number;
  ceremonies: CoupleCeremony[];
  photos: CouplePhoto[];
}

export interface FilmItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  duration: string;
  date: string;
  location: string;
  thumbnail: string;
  videoUrl: string;
  youtubeUrl: string;
  tag: string;
  description: string;
}

export interface ReelItem {
  id: string;
  title: string;
  couple: string;
  thumbnail: string;
  instagramUrl: string;
}

export interface WorkCategory {
  id: string;
  label: string;
}

export interface StudioCategoryItem {
  id: string;
  number: string;
  title: string;
  categoryName: string;
  tagline: string;
  description: string;
  pictures: { url: string }[];
}

export interface HomeStudioCard {
  id: string;
  number: string;
  title: string;
  tagline: string;
  image: string;
  tags: string[];
}

export interface InquiryItem {
  id: string;
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
  createdAt: string;
  status: 'new' | 'read';
}

export interface SiteData {
  heroVideoUrl: string;
  heroTitle: string;
  vision: VisionContent;
  slideshowPhotos: SlideshowPhoto[];
  homeStudioCards: HomeStudioCard[];
  workCategories: WorkCategory[];
  couples: CoupleItem[];
  films: FilmItem[];
  reels: ReelItem[];
  studioCategories: StudioCategoryItem[];
}

export const DEFAULT_SITE_DATA: SiteData = {
  heroVideoUrl: '/videos/hari-gokulraj-pictures-hd.mp4',
  heroTitle: 'GOKULRAJ PICTURES',
  vision: {
    eyebrow: 'THE VISION • COIMBATORE & WORLDWIDE',
    quote: '“Every sacred moment is an heirloom. Every single second, a timeless legacy.”',
    description:
      'Guided by natural light, emotional sincerity, and fine-art editorial discipline, Gokulraj Pictures creates visual heirlooms that transcend trends. We do not manufacture poses; we immortalize your heritage.',
    image: '/images/manifesto-featured.jpg',
    metrics: [
      { value: '8+', label: 'Years of Mastery' },
      { value: '250+', label: 'Weddings Chronicled' },
      { value: '100%', label: 'Bespoke Curation' },
      { value: 'Global', label: 'Destination Access' },
    ],
  },
  slideshowPhotos: [
    { id: 'slide-1', src: '/images/slideshow/01.jpg?v=3', alt: 'Gokulraj Pictures Showcase 1' },
    { id: 'slide-2', src: '/images/slideshow/02.jpg?v=3', alt: 'Gokulraj Pictures Showcase 2' },
    { id: 'slide-3', src: '/images/slideshow/03.jpg?v=3', alt: 'Gokulraj Pictures Showcase 3' },
    { id: 'slide-4', src: '/images/slideshow/04.jpg?v=3', alt: 'Gokulraj Pictures Showcase 4' },
    { id: 'slide-5', src: '/images/slideshow/05.jpg?v=3', alt: 'Gokulraj Pictures Showcase 5' },
    { id: 'slide-6', src: '/images/slideshow/06.jpg?v=3', alt: 'Gokulraj Pictures Showcase 6' },
    { id: 'slide-7', src: '/images/slideshow/07.jpg?v=3', alt: 'Gokulraj Pictures Showcase 7' },
    { id: 'slide-8', src: '/images/slideshow/08.jpg?v=3', alt: 'Gokulraj Pictures Showcase 8' },
    { id: 'slide-9', src: '/images/slideshow/09.jpg?v=3', alt: 'Gokulraj Pictures Showcase 9' },
    { id: 'slide-10', src: '/images/slideshow/10.jpg?v=3', alt: 'Gokulraj Pictures Showcase 10' },
  ],
  homeStudioCards: [
    {
      id: 'model',
      number: '01',
      title: 'MODEL SHOOT',
      tagline: 'High-Fashion Portfolios & Editorial Lookbooks',
      image: '/images/studio/model-1.jpg',
      tags: ['Fashion Portraits', 'Agency Tests', 'Editorial', 'Lookbooks'],
    },
    {
      id: 'baby',
      number: '02',
      title: 'BABY & NEWBORN',
      tagline: 'Dreamy Milestone & Newborn Sessions',
      image: '/images/studio/baby-1.jpg',
      tags: ['Newborn', 'Cake Smash', 'Milestone', 'Family Portraits'],
    },
    {
      id: 'commercial',
      number: '03',
      title: 'COMMERCIAL / BRAND',
      tagline: 'Product Photography & Brand Campaigns',
      image: '/images/studio/commercial-1.jpg',
      tags: ['Product Shoots', 'E-Commerce', 'Social Media', 'Brand Films'],
    },
  ],
  workCategories: [
    { id: 'all', label: 'All Stories & Films' },
    { id: 'couples', label: 'Couples Photography' },
    { id: 'films', label: 'Cinematic Films & Reels' },
  ],
  couples: [
    {
      id: 'dharan-sree',
      slug: 'dharan-sree',
      names: 'Dharan & Sree',
      tagline: 'A Sacred Kongu & Madhwa Heritage Celebration',
      venue: 'The Heritage Courtyard & Mandapam',
      location: 'Coimbatore, Tamil Nadu',
      date: 'November 2025',
      coverImage: '/images/couples/dharan-sree-1.jpg',
      story:
        'Dharan and Sree’s celebration was an heirloom masterclass in South Indian heritage. From the sacred Vedic rituals of the Muhurtham bathed in early morning sun, to vibrant marigold laughter during the Haldi, and an opulent royal emerald reception with timeless candlelit elegance.',
      photoCount: 6,
      ceremonies: [
        { id: 'all', label: 'All Photos' },
        { id: 'muhurtham', label: 'Muhurtham' },
        { id: 'reception', label: 'Reception' },
        { id: 'haldi', label: 'Haldi & Joy' },
      ],
      photos: [
        {
          url: '/images/couples/dharan-sree-1.jpg',
          caption: 'Sacred Muhurtham Vows under the Carved Floral Mandap',
          ceremony: 'muhurtham',
          aspect: 'wide',
        },
        {
          url: '/images/couples/dharan-sree-2.jpg',
          caption: 'Royal Emerald Velvet & Black Bandhgala Reception Look',
          ceremony: 'reception',
          aspect: 'tall',
        },
        {
          url: '/images/couples/dharan-sree-3.jpg',
          caption: 'Joyful Turmeric & Marigold Petal Showers at Haldi',
          ceremony: 'haldi',
          aspect: 'wide',
        },
        {
          url: '/images/portfolio/wedding-1.png',
          caption: 'Fine-Art Bridal Portrait in Gold Kanchipuram Weaves',
          ceremony: 'muhurtham',
          aspect: 'tall',
        },
        {
          url: '/images/gallery/1.jpg',
          caption: 'Traditional Vedic Rituals & Sacred Blessings',
          ceremony: 'muhurtham',
          aspect: 'tall',
        },
        {
          url: '/images/gallery/10.jpg',
          caption: 'Unscripted Candid Smiles & Shared Laughter',
          ceremony: 'haldi',
          aspect: 'wide',
        },
      ],
    },
    {
      id: 'arun-divya',
      slug: 'arun-divya',
      names: 'Arun & Divya',
      tagline: 'Coastal Sunset Romance & Sacred Mangalyam',
      venue: 'Heritage Beachfront Resort & Temples',
      location: 'Mahabalipuram & Coimbatore',
      date: 'January 2026',
      coverImage: '/images/couples/arun-divya-1.jpg',
      story:
        'A poetic journey starting with a serene golden hour shoot on coastal sands where gentle ocean breezes lifted the veil, leading into a sacred and emotional Mangalyam ceremony illuminated by traditional brass lamps and the warmth of loved ones.',
      photoCount: 6,
      ceremonies: [
        { id: 'all', label: 'All Photos' },
        { id: 'pre-wedding', label: 'Coastal Pre-Wedding' },
        { id: 'muhurtham', label: 'Sacred Mangalyam' },
      ],
      photos: [
        {
          url: '/images/couples/arun-divya-1.jpg',
          caption: 'Golden Hour Coastal Silhouettes by the Bay of Bengal',
          ceremony: 'pre-wedding',
          aspect: 'wide',
        },
        {
          url: '/images/couples/arun-divya-2.jpg',
          caption: 'Sacred Thali & Floral Garlands under Temple Pillars',
          ceremony: 'muhurtham',
          aspect: 'tall',
        },
        {
          url: '/images/portfolio/prewedding.png',
          caption: 'Breezy Veil Romance at Dusk',
          ceremony: 'pre-wedding',
          aspect: 'wide',
        },
        {
          url: '/images/gallery/7.jpg',
          caption: 'Intimate Gaze & Quiet Emotion before Vows',
          ceremony: 'muhurtham',
          aspect: 'tall',
        },
        {
          url: '/images/gallery/16.jpg',
          caption: 'Sacred Offerings & Morning Temple Light',
          ceremony: 'muhurtham',
          aspect: 'tall',
        },
        {
          url: '/images/gallery/23.jpg',
          caption: 'Evening Lamp Lit Celebration',
          ceremony: 'muhurtham',
          aspect: 'wide',
        },
      ],
    },
    {
      id: 'vikram-meera',
      slug: 'vikram-meera',
      names: 'Vikram & Meera',
      tagline: 'Palace Heritage Grandeur & High-Energy Sangeet',
      venue: 'The Royal Palace Courtyard',
      location: 'Bangalore, Karnataka',
      date: 'December 2025',
      coverImage: '/images/couples/vikram-meera-1.jpg',
      story:
        'Set amidst historic palace arches and grand floral mandaps, Vikram and Meera brought together royal heritage and electrifying modern celebration — from an emotion-filled varmala under showers of rose petals to an unforgettable crystal-lit Sangeet.',
      photoCount: 6,
      ceremonies: [
        { id: 'all', label: 'All Photos' },
        { id: 'mandap', label: 'Royal Mandap' },
        { id: 'sangeet', label: 'Sangeet Night' },
      ],
      photos: [
        {
          url: '/images/couples/vikram-meera-1.jpg',
          caption: 'Grand Palace Mandap Entrance & Floral Chandeliers',
          ceremony: 'mandap',
          aspect: 'wide',
        },
        {
          url: '/images/couples/vikram-meera-2.jpg',
          caption: 'Electrifying Sangeet Choreography under Crystal Lights',
          ceremony: 'sangeet',
          aspect: 'tall',
        },
        {
          url: '/images/portfolio/candid.png',
          caption: 'Unfiltered Joy & Emotional Family Blessings',
          ceremony: 'mandap',
          aspect: 'tall',
        },
        {
          url: '/images/gallery/2.jpg',
          caption: 'Bridal Couture & Heritage Diamond Detailing',
          ceremony: 'mandap',
          aspect: 'tall',
        },
        {
          url: '/images/gallery/19.jpg',
          caption: 'Candlelit Dinner & Family Toasts',
          ceremony: 'sangeet',
          aspect: 'wide',
        },
        {
          url: '/images/gallery/20.jpg',
          caption: 'Midnight Sparkler Exit & Celebratory Cheers',
          ceremony: 'sangeet',
          aspect: 'wide',
        },
      ],
    },
  ],
  films: [
    {
      id: 'film-1',
      title: 'The Royal Union of Dharan & Sree',
      subtitle: 'A Sacred Kongu & Madhwa Wedding Documentary',
      category: 'Cinematic Documentary',
      duration: '14:20 MINS',
      date: 'November 2025',
      location: 'Coimbatore, Tamil Nadu',
      thumbnail: '/images/different-banner/video-1.jpg',
      videoUrl: '/videos/demo-film.mp4',
      youtubeUrl: 'https://youtu.be/U9nx43Idn7g?si=fBzUUFHoarskwN59',
      tag: 'Full Wedding Film',
      description:
        'Witness the timeless love of Dharan & Sree in this 4K cinematic film capturing the sacred rituals, emotional father-daughter moments, and the golden evening reception.',
    },
    {
      id: 'film-2',
      title: 'Kongu Wedding Highlights — Mahesh & Poornika',
      subtitle: 'A Celebration of Vibrant Culture and Heritage',
      category: 'Wedding Highlights',
      duration: '08:45 MINS',
      date: 'October 2025',
      location: 'Kongu Heritage Mandapam',
      thumbnail: '/images/different-banner/video-2.jpg',
      videoUrl: '/videos/demo-film.mp4',
      youtubeUrl: 'https://youtu.be/aGjQG7xfjrA?si=7Xh0cVPVqEuj6Fbf',
      tag: 'Cinematic Highlights',
      description:
        'A dynamic showcase of emotion, high-energy family dance performances, and traditional rituals filmed with cinematic prime lenses and gimbal fluidity.',
    },
    {
      id: 'film-3',
      title: 'Trichy Madhwa Brahmin Wedding — Heritage Film',
      subtitle: 'Centuries-Old Traditions Preserved in 4K Motion',
      category: 'Traditional Heritage',
      duration: '11:15 MINS',
      date: 'September 2025',
      location: 'Trichy, Tamil Nadu',
      thumbnail: '/images/different-banner/video-3.jpg',
      videoUrl: '/videos/demo-film.mp4',
      youtubeUrl: 'https://youtu.be/-4rvc4B4Mmk?si=cTJhsoJrfbKRD8v0',
      tag: 'Traditional Film',
      description:
        'An intimate look into sacred homams, rhythmic nadaswaram melodies, and the touching Kanyadaan ceremony that touched every heart in attendance.',
    },
  ],
  reels: [
    {
      id: 'reel-1',
      title: 'The Sabyasachi Bride Reveal',
      couple: 'Dharan & Sree',
      thumbnail: '/images/reels/reel-1.jpg',
      instagramUrl: 'https://www.instagram.com/reel/DgLD7YpziJT/?gwpx=MXZ2NmdpaDY4bHc2dQ==',
    },
    {
      id: 'reel-2',
      title: 'Slow-Mo Varmala & Rose Petals Shower',
      couple: 'Arun & Divya',
      thumbnail: '/images/reels/reel-2.jpg',
      instagramUrl: 'https://www.instagram.com/reel/DeNTOw_Twjt/?avpt=MXQ5dXB6cHYwMXRqMg==',
    },
    {
      id: 'reel-3',
      title: 'High-Energy Baarat Entrance Dance',
      couple: 'Vikram & Meera',
      thumbnail: '/images/reels/reel-3.jpg',
      instagramUrl: 'https://www.instagram.com/reel/DbszYbHzbhr/?fqnt=MTZ1dWttZDE5bzRhbQ==',
    },
    {
      id: 'reel-4',
      title: 'Haldi Splashes & Pure Joyous Laughter',
      couple: 'Dharan & Sree',
      thumbnail: '/images/reels/reel-4.jpg',
      instagramUrl: 'https://www.instagram.com/reel/DghsEz4yQJT/?evlk=MWxxMjVsaG0xODJvbw==',
    },
  ],
  studioCategories: [
    {
      id: 'model-shoot',
      number: '01',
      title: 'MODEL SHOOT CATEGORY',
      categoryName: 'Model Shoot',
      tagline: 'High-Fashion Portfolios, Editorial Lookbooks & Agency Tests',
      description:
        'Engineered for agency-standard modeling portfolios, couture fashion campaigns, and beauty editorial tests with dedicated vanity suites and controlled studio lighting.',
      pictures: [
        { url: '/images/studio/model-1.jpg' },
        { url: '/images/studio/model-2.jpg' },
        { url: '/images/portfolio/fashion.png' },
        { url: '/images/gallery/5.jpg' },
        { url: '/images/gallery/14.jpg' },
        { url: '/images/gallery/22.jpg' },
      ],
    },
    {
      id: 'baby-shoot',
      number: '02',
      title: 'BABY SHOOT CATEGORY',
      categoryName: 'Baby Shoot',
      tagline: 'Newborn Fine Art, 1st Birthday Cake Smash & Milestone Memories',
      description:
        'A sterilized, temperature-controlled nursery-grade environment crafted specifically for the comfort and safety of babies and mothers with gentle baby-safe lighting.',
      pictures: [
        { url: '/images/studio/baby-1.jpg' },
        { url: '/images/studio/baby-2.jpg' },
        { url: '/images/portfolio/baby.png' },
        { url: '/images/gallery/3.jpg' },
        { url: '/images/gallery/13.jpg' },
      ],
    },
    {
      id: 'commercial-shoot',
      number: '03',
      title: 'COMMERCIAL SHOOT CATEGORY',
      categoryName: 'Commercial Shoot',
      tagline: 'Luxury Product Advertising, Cosmetics, FMCG & E-Commerce',
      description:
        'Built for commercial brands, advertising agencies, and luxury products requiring millimeter-level precision, dynamic set staging, and calibrated color accuracy.',
      pictures: [
        { url: '/images/studio/commercial-1.jpg' },
        { url: '/images/studio/commercial-2.jpg' },
        { url: '/images/portfolio/commercial.png' },
        { url: '/images/gallery/8.jpg' },
        { url: '/images/gallery/18.jpg' },
      ],
    },
  ],
};

const SITE_DATA_KEY = 'gp_site_data_v1';
const INQUIRIES_KEY = 'gp_inquiries_v1';
const STORE_EVENT = 'gp-store-updated';

export function getSiteData(): SiteData {
  if (typeof window === 'undefined') return DEFAULT_SITE_DATA;
  try {
    const raw = localStorage.getItem(SITE_DATA_KEY);
    if (!raw) return DEFAULT_SITE_DATA;
    const parsed = JSON.parse(raw) as Partial<SiteData>;
    return {
      ...DEFAULT_SITE_DATA,
      ...parsed,
      vision: { ...DEFAULT_SITE_DATA.vision, ...(parsed.vision || {}) },
    };
  } catch {
    return DEFAULT_SITE_DATA;
  }
}

export function saveSiteData(data: SiteData): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(SITE_DATA_KEY, JSON.stringify(data));
    window.dispatchEvent(new Event(STORE_EVENT));
  } catch (err) {
    console.error('Failed to save site data to localStorage:', err);
  }
}

export function resetSiteData(): SiteData {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(SITE_DATA_KEY);
    window.dispatchEvent(new Event(STORE_EVENT));
  }
  return DEFAULT_SITE_DATA;
}

export function getInquiries(): InquiryItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(INQUIRIES_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as InquiryItem[];
  } catch {
    return [];
  }
}

export function addInquiry(inquiry: Omit<InquiryItem, 'id' | 'createdAt' | 'status'>): InquiryItem {
  const newItem: InquiryItem = {
    ...inquiry,
    id: `inq-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    createdAt: new Date().toISOString(),
    status: 'new',
  };
  if (typeof window !== 'undefined') {
    const existing = getInquiries();
    const updated = [newItem, ...existing];
    localStorage.setItem(INQUIRIES_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event(STORE_EVENT));
  }
  return newItem;
}

export function saveInquiries(inquiries: InquiryItem[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(INQUIRIES_KEY, JSON.stringify(inquiries));
  window.dispatchEvent(new Event(STORE_EVENT));
}

export function subscribeStore(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const handler = () => callback();
  window.addEventListener(STORE_EVENT, handler);
  window.addEventListener('storage', handler);
  return () => {
    window.removeEventListener(STORE_EVENT, handler);
    window.removeEventListener('storage', handler);
  };
}
