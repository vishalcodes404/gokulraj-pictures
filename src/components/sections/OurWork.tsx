'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  FaHeart,
  FaPlay,
  FaTimes,
  FaArrowLeft,
  FaArrowRight,
  FaChevronLeft,
  FaChevronRight,
  FaEye,
  FaFilm,
  FaCamera,
  FaWhatsapp,
  FaExpand,
  FaVolumeUp,
  FaVolumeMute,
  FaChevronDown,
} from 'react-icons/fa';

// Couple Photos and Metadata
export interface Couple {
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
  ceremonies: {
    id: string;
    label: string;
  }[];
  photos: {
    url: string;
    caption: string;
    ceremony: string;
    aspect?: 'tall' | 'wide' | 'square';
  }[];
}

const COUPLES_DATA: Couple[] = [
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
        caption: 'Golden Hour Forehead Kiss by the Whispering Ocean',
        ceremony: 'pre-wedding',
        aspect: 'wide',
      },
      {
        url: '/images/couples/arun-divya-2.jpg',
        caption: 'Tying the Sacred Mangalsutra / Thali by the Sacred Homam',
        ceremony: 'muhurtham',
        aspect: 'wide',
      },
      {
        url: '/images/portfolio/prewedding.png',
        caption: 'Sunset Silhouette by Heritage Coastal Pillars',
        ceremony: 'pre-wedding',
        aspect: 'tall',
      },
      {
        url: '/images/gallery/7.jpg',
        caption: 'Heritage Architecture & Intimate Couple Portraits',
        ceremony: 'pre-wedding',
        aspect: 'tall',
      },
      {
        url: '/images/gallery/16.jpg',
        caption: 'Golden Hour Sun Flare & Gentle Emotion',
        ceremony: 'pre-wedding',
        aspect: 'wide',
      },
      {
        url: '/images/gallery/23.jpg',
        caption: 'Timeless Coastal Vows and Soft Footprints',
        ceremony: 'pre-wedding',
        aspect: 'wide',
      },
    ],
  },
  {
    id: 'vikram-meera',
    slug: 'vikram-meera',
    names: 'Vikram & Meera',
    tagline: 'Palace Heritage Grandeur & High-Energy Sangeet',
    venue: 'The Grand Palace Heritage Grounds',
    location: 'Bangalore & Coimbatore',
    date: 'December 2025',
    coverImage: '/images/couples/vikram-meera-1.jpg',
    story:
      'Regal architecture meets contemporary luxury. Vikram and Meera celebrated their union in an ornate palace with carved stone arches, followed by an electrifying Sangeet night filled with cold fire pyrotechnics, dance routines, and boundless joy.',
    photoCount: 6,
    ceremonies: [
      { id: 'all', label: 'All Photos' },
      { id: 'palace-portraits', label: 'Palace Portraits' },
      { id: 'sangeet', label: 'Sangeet & Dance' },
    ],
    photos: [
      {
        url: '/images/couples/vikram-meera-1.jpg',
        caption: 'Royal Archway Portrait in Crimson Red & Champagne Sherwani',
        ceremony: 'palace-portraits',
        aspect: 'wide',
      },
      {
        url: '/images/couples/vikram-meera-2.jpg',
        caption: 'Electrifying Sangeet Dance with Cold Pyro Fountains',
        ceremony: 'sangeet',
        aspect: 'wide',
      },
      {
        url: '/images/portfolio/candid.png',
        caption: 'Candid Joy in the Royal Ballrooms',
        ceremony: 'palace-portraits',
        aspect: 'tall',
      },
      {
        url: '/images/gallery/2.jpg',
        caption: 'Heritage Celebration & Intricate Temple Backdrop',
        ceremony: 'palace-portraits',
        aspect: 'wide',
      },
      {
        url: '/images/gallery/19.jpg',
        caption: 'Traditional Palace Nuptials & Sacred Chants',
        ceremony: 'palace-portraits',
        aspect: 'tall',
      },
      {
        url: '/images/gallery/20.jpg',
        caption: 'Unscripted Euphoria on the Dance Floor',
        ceremony: 'sangeet',
        aspect: 'wide',
      },
    ],
  },
];

// 3 Cinematic Films
const FEATURED_FILMS = [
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
];

// Reels Section (9:16 Vertical format)
const REELS_DATA = [
  {
    id: 'reel-1',
    title: 'The Sabyasachi Bride Reveal',
    couple: 'Dharan & Sree',
    views: '248K',
    likes: '28.4K',
    audio: 'Kadhale Kadhale (Fine-Art Edit)',
    thumbnail: '/images/couples/dharan-sree-1.jpg',
    instagramUrl: 'https://instagram.com/gokulrajpictures',
  },
  {
    id: 'reel-2',
    title: 'Slow-Mo Varmala & Rose Petals Shower',
    couple: 'Arun & Divya',
    views: '310K',
    likes: '36.1K',
    audio: 'Aagaasatha (Acoustic Strings)',
    thumbnail: '/images/couples/arun-divya-2.jpg',
    instagramUrl: 'https://instagram.com/gokulrajpictures',
  },
  {
    id: 'reel-3',
    title: 'High-Energy Baarat Entrance Dance',
    couple: 'Vikram & Meera',
    views: '185K',
    likes: '19.8K',
    audio: 'Dheera Dheera (Live Dhol Beat)',
    thumbnail: '/images/couples/vikram-meera-2.jpg',
    instagramUrl: 'https://instagram.com/gokulrajpictures',
  },
  {
    id: 'reel-4',
    title: 'Haldi Splashes & Pure Joyous Laughter',
    couple: 'Dharan & Sree',
    views: '420K',
    likes: '52.3K',
    audio: 'Chellamma (Wedding Euphoria)',
    thumbnail: '/images/couples/dharan-sree-3.jpg',
    instagramUrl: 'https://instagram.com/gokulrajpictures',
  },
];

export default function OurWork() {
  // Navigation tabs: 'all' | 'couples' | 'films'
  const [activeTab, setActiveTab] = useState<'all' | 'couples' | 'films'>('all');

  // Currently opened couple album ('dharan-sree' | 'arun-divya' | 'vikram-meera' | null)
  const [selectedCouple, setSelectedCouple] = useState<Couple | null>(null);

  // Filter inside the couple album
  const [coupleCeremonyFilter, setCoupleCeremonyFilter] = useState<string>('all');

  // Photo Lightbox modal state
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Video modal state
  const [activeVideo, setActiveVideo] = useState<(typeof FEATURED_FILMS)[0] | null>(null);
  const [activeReel, setActiveReel] = useState<(typeof REELS_DATA)[0] | null>(null);
  const [isMuted, setIsMuted] = useState(false);

  // Sync with URL query on mount if present
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const coupleParam = params.get('couple');
      if (coupleParam) {
        const found = COUPLES_DATA.find((c) => c.slug === coupleParam);
        if (found) {
          setSelectedCouple(found);
          setActiveTab('couples');
        }
      }
      const categoryParam = params.get('category');
      if (categoryParam === 'couples' || categoryParam === 'films') {
        setActiveTab(categoryParam);
      }
    }
  }, []);

  // Handler to open couple album
  const handleOpenCouple = (couple: Couple) => {
    setSelectedCouple(couple);
    setCoupleCeremonyFilter('all');
    window.scrollTo({ top: 350, behavior: 'smooth' });
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('couple', couple.slug);
      window.history.pushState({}, '', url.toString());
    }
  };

  // Handler to go back to all couples
  const handleBackToCouples = () => {
    setSelectedCouple(null);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.delete('couple');
      window.history.pushState({}, '', url.toString());
    }
  };

  // Filtered photos of active couple
  const currentPhotos =
    selectedCouple?.photos.filter((p) =>
      coupleCeremonyFilter === 'all' ? true : p.ceremony === coupleCeremonyFilter
    ) || [];

  return (
    <div className="w-full bg-white text-[#111111] pt-[100px] sm:pt-[120px] pb-24">
      {/* Hero Header */}
      <section className="max-w-[1400px] mx-auto px-6 sm:px-10 text-center mb-12 sm:mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#B8860B]/10 border border-[#B8860B]/30 mb-4">
          <span className="w-2 h-2 rounded-full bg-[#B8860B] animate-pulse" />
          <span className="text-[10px] tracking-[0.3em] font-sans font-semibold text-[#B8860B] uppercase">
            PORTFOLIO SHOWCASE
          </span>
        </div>

        <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-light tracking-[0.08em] text-[#111111] uppercase leading-tight">
          OUR WORK
        </h1>

        <div className="w-16 h-[1.5px] bg-[#B8860B] mx-auto my-5" />

        <p className="font-serif italic text-sm sm:text-base text-[#555555] max-w-2xl mx-auto leading-relaxed">
          Explore our signature visual stories — timeless heirloom couples captured with editorial poise,
          alongside cinematic 4K films and vertical reels.
        </p>

        {/* Mobile: Sleek "Choose Category" Options Selector */}
        <div className="sm:hidden w-full max-w-sm mx-auto mt-8 px-4">
          <label htmlFor="ourwork-category-select" className="block text-[10px] tracking-[0.25em] text-[#B8860B] uppercase font-sans font-semibold mb-2 text-center">
            CHOOSE CATEGORY
          </label>
          <div className="relative flex items-center">
            <select
              id="ourwork-category-select"
              value={selectedCouple ? `couple:${selectedCouple.id}` : activeTab}
              onChange={(e) => {
                const val = e.target.value;
                if (val === 'couples') {
                  setActiveTab('couples');
                  setSelectedCouple(null);
                } else if (val === 'films') {
                  setActiveTab('films');
                  setSelectedCouple(null);
                } else if (val.startsWith('couple:')) {
                  const cId = val.replace('couple:', '');
                  const c = COUPLES_DATA.find((item) => item.id === cId);
                  if (c) {
                    setActiveTab('couples');
                    setSelectedCouple(c);
                  }
                } else {
                  setActiveTab('all');
                  setSelectedCouple(null);
                }
              }}
              className="w-full appearance-none bg-white text-[#111111] border-2 border-[#111111]/20 focus:border-[#B8860B] rounded-2xl py-3.5 pl-5 pr-11 text-xs font-sans tracking-[0.12em] uppercase font-semibold shadow-sm focus:outline-none transition-all cursor-pointer text-left"
            >
              <option value="all">✦ ALL WORK (SHOW ALL)</option>
              <option value="couples">01 • OUR COUPLES (ALL 3)</option>
              <option value="couple:dharan-sree">&nbsp;&nbsp;&nbsp;↳ Dharan &amp; Sree (Kongu &amp; Madhwa)</option>
              <option value="couple:arun-divya">&nbsp;&nbsp;&nbsp;↳ Arun &amp; Divya (Ooty Highlands)</option>
              <option value="couple:vikram-meera">&nbsp;&nbsp;&nbsp;↳ Vikram &amp; Meera (Chettinad Palace)</option>
              <option value="films">02 • CINEMATIC FILMS &amp; REELS</option>
            </select>
            <div className="absolute right-4 pointer-events-none text-[#B8860B]">
              <FaChevronDown size={13} />
            </div>
          </div>
        </div>

        {/* Desktop: Top Category Tabs Switcher */}
        <div className="hidden sm:flex flex-wrap items-center justify-center gap-3 sm:gap-4 mt-10">
          <button
            onClick={() => {
              setActiveTab('all');
              setSelectedCouple(null);
            }}
            className={`px-6 py-2.5 rounded-full text-xs font-sans tracking-[0.2em] uppercase font-semibold transition-all cursor-pointer ${
              activeTab === 'all' && !selectedCouple
                ? 'bg-[#111111] text-white shadow-md'
                : 'bg-[#FAFAFA] text-[#666666] border border-black/10 hover:border-[#B8860B] hover:text-[#111111]'
            }`}
          >
            All Work
          </button>

          <button
            onClick={() => {
              setActiveTab('couples');
              setSelectedCouple(null);
            }}
            className={`px-6 py-2.5 rounded-full text-xs font-sans tracking-[0.2em] uppercase font-semibold transition-all cursor-pointer ${
              activeTab === 'couples' || selectedCouple
                ? 'bg-[#111111] text-white shadow-md'
                : 'bg-[#FAFAFA] text-[#666666] border border-black/10 hover:border-[#B8860B] hover:text-[#111111]'
            }`}
          >
            Our Couples
          </button>

          <button
            onClick={() => {
              setActiveTab('films');
              setSelectedCouple(null);
            }}
            className={`px-6 py-2.5 rounded-full text-xs font-sans tracking-[0.2em] uppercase font-semibold transition-all cursor-pointer ${
              activeTab === 'films' && !selectedCouple
                ? 'bg-[#111111] text-white shadow-md'
                : 'bg-[#FAFAFA] text-[#666666] border border-black/10 hover:border-[#B8860B] hover:text-[#111111]'
            }`}
          >
            Films &amp; Reels
          </button>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* CATEGORY 1: OUR COUPLES */}
      {/* ========================================================================= */}
      {(activeTab === 'all' || activeTab === 'couples') && (
        <section id="our-couples" className="max-w-[1400px] mx-auto px-6 sm:px-10 mb-24 scroll-mt-28">
          {/* Section Divider Bar */}
          <div className="flex items-center justify-between border-b border-black/10 pb-5 mb-10">
            <div>
              <span className="text-[10px] tracking-[0.35em] text-[#B8860B] uppercase font-sans font-semibold block mb-1">
                CATEGORY 01
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl text-[#111111] uppercase tracking-[0.05em] font-light">
                OUR COUPLES
              </h2>
            </div>

            {selectedCouple ? (
              <button
                onClick={handleBackToCouples}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-black/15 bg-white text-xs font-sans tracking-[0.18em] uppercase hover:bg-black hover:text-white transition-all cursor-pointer shadow-sm"
              >
                <FaArrowLeft size={10} />
                <span>All Couples</span>
              </button>
            ) : (
              <span className="text-xs font-sans tracking-[0.2em] text-[#777777] uppercase font-medium">
                3 Featured Couples
              </span>
            )}
          </div>

          {/* VIEW A: A SPECIFIC COUPLE IS OPENED ("tap and goes in then their photo should be there") */}
          {selectedCouple ? (
            <div className="animate-fadeIn">
              {/* Couple Header Showcase */}
              <div className="bg-[#FAFAFA] border border-black/10 rounded-2xl sm:rounded-3xl p-6 sm:p-10 mb-10 relative overflow-hidden shadow-sm">
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-sans tracking-[0.2em] text-[#B8860B] uppercase font-semibold mb-2">
                      <FaHeart size={12} className="text-[#FFBA00]" />
                      <span>{selectedCouple.date} • {selectedCouple.location}</span>
                    </div>

                    <h3 className="font-serif text-3xl sm:text-5xl text-[#111111] uppercase font-light tracking-[0.06em]">
                      {selectedCouple.names}
                    </h3>

                    <p className="font-serif italic text-sm sm:text-base text-[#B8860B] font-medium mt-1">
                      {selectedCouple.tagline}
                    </p>

                    <p className="text-xs sm:text-sm text-[#555555] font-light leading-relaxed max-w-2xl mt-4">
                      {selectedCouple.story}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 shrink-0">
                    <button
                      onClick={handleBackToCouples}
                      className="px-5 py-3 rounded-full border border-black/15 bg-white hover:bg-black hover:text-white text-xs font-sans tracking-[0.18em] uppercase transition-all duration-300 flex items-center gap-2 cursor-pointer shadow-sm"
                    >
                      <FaArrowLeft size={11} />
                      <span>Back to All Couples</span>
                    </button>

                    <a
                      href={`https://wa.me/919894738911?text=${encodeURIComponent(
                        `Hi Gokulraj Pictures! I love the photoshoot of ${selectedCouple.names}. Please share wedding shoot packages with me.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3 rounded-full bg-[#111111] hover:bg-[#B8860B] text-white text-xs font-sans tracking-[0.18em] uppercase transition-all duration-300 flex items-center gap-2 cursor-pointer shadow-md"
                    >
                      <FaWhatsapp size={14} className="text-[#25D366]" />
                      <span>Inquire About Shoot</span>
                    </a>
                  </div>
                </div>

                {/* Internal Ceremony Filter Tabs */}
                {/* Desktop: Ceremony Filter Tabs */}
                <div className="hidden sm:flex flex-wrap items-center gap-2 pt-6 mt-6 border-t border-black/10">
                  <span className="text-xs font-sans tracking-[0.2em] uppercase text-[#777777] mr-2">
                    Ceremonies:
                  </span>
                  {selectedCouple.ceremonies.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => setCoupleCeremonyFilter(c.id)}
                      className={`px-4 py-1.5 rounded-full text-xs font-sans tracking-[0.15em] uppercase transition-all cursor-pointer ${
                        coupleCeremonyFilter === c.id
                          ? 'bg-[#B8860B] text-white font-semibold shadow-sm'
                          : 'bg-white text-[#666666] border border-black/10 hover:border-[#B8860B]'
                      }`}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>

                {/* Mobile: Choose Ceremony Dropdown */}
                <div className="sm:hidden pt-4 mt-4 border-t border-black/10">
                  <label htmlFor="ceremony-select" className="block text-[10px] tracking-[0.2em] text-[#B8860B] uppercase font-sans font-semibold mb-1.5">
                    Filter by Ceremony:
                  </label>
                  <div className="relative flex items-center">
                    <select
                      id="ceremony-select"
                      value={coupleCeremonyFilter}
                      onChange={(e) => setCoupleCeremonyFilter(e.target.value)}
                      className="w-full appearance-none bg-white text-[#111111] border border-black/15 focus:border-[#B8860B] rounded-xl py-2.5 pl-3.5 pr-9 text-xs font-sans tracking-[0.1em] uppercase font-medium shadow-sm focus:outline-none cursor-pointer"
                    >
                      {selectedCouple.ceremonies.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                    <div className="absolute right-3 pointer-events-none text-[#B8860B]">
                      <FaChevronDown size={11} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Photo Gallery Grid — 2 photos per row on mobile */}
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
                {currentPhotos.map((photo, idx) => (
                  <div
                    key={idx}
                    onClick={() => setLightboxIndex(idx)}
                    className="group relative rounded-xl sm:rounded-2xl overflow-hidden bg-black border border-black/10 shadow-sm hover:shadow-2xl transition-all duration-500 cursor-pointer min-h-[200px] sm:min-h-[360px] flex flex-col justify-end"
                  >
                    <Image
                      src={photo.url}
                      alt={photo.caption}
                      fill
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                      sizes="(max-width: 640px) 50vw, (max-width: 1200px) 50vw, 33vw"
                    />

                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                    {/* Top Right Zoom Icon */}
                    <div className="absolute top-2.5 sm:top-4 right-2.5 sm:right-4 w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-black/60 backdrop-blur-md text-white border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <FaExpand size={10} className="sm:hidden" />
                      <FaExpand size={12} className="hidden sm:block" />
                    </div>

                    {/* Bottom Caption */}
                    <div className="relative z-10 p-2.5 sm:p-5 text-white">
                      <span className="text-[8px] sm:text-[10px] tracking-[0.2em] sm:tracking-[0.25em] text-[#FFBA00] uppercase font-sans font-semibold block mb-0.5 sm:mb-1">
                        PHOTO 0{idx + 1} • {photo.ceremony.toUpperCase()}
                      </span>
                      <p className="font-serif text-xs sm:text-base font-light leading-tight sm:leading-snug text-white/95 line-clamp-2 sm:line-clamp-none">
                        {photo.caption}
                      </p>
                      <span className="hidden sm:inline-flex text-[11px] font-sans tracking-[0.18em] text-white/70 uppercase font-light items-center gap-1.5 mt-2 group-hover:text-[#FFBA00] transition-colors">
                        <span>Tap to view in full screen</span>
                        <FaArrowRight size={9} />
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Switch to Next Couple Footer */}
              <div className="mt-12 pt-8 border-t border-black/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                <button
                  onClick={handleBackToCouples}
                  className="text-xs font-sans tracking-[0.2em] uppercase text-[#666666] hover:text-[#B8860B] transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <FaArrowLeft size={10} />
                  <span>Return to All Couples</span>
                </button>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-sans tracking-[0.2em] uppercase text-[#888888]">
                    Explore Other Couples:
                  </span>
                  {COUPLES_DATA.filter((c) => c.id !== selectedCouple.id).map((c) => (
                    <button
                      key={c.id}
                      onClick={() => handleOpenCouple(c)}
                      className="px-3.5 py-1.5 rounded-full border border-black/15 bg-white text-xs font-serif hover:bg-[#111111] hover:text-white transition-all cursor-pointer"
                    >
                      {c.names} →
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* VIEW B: ALL 3 COUPLE CARDS ("three couple like dharan & sree if user tap and goes in then their photo should be there") */
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {COUPLES_DATA.map((couple, idx) => (
                <div
                  key={couple.id}
                  onClick={() => handleOpenCouple(couple)}
                  className="group relative rounded-3xl overflow-hidden bg-[#FAFAFA] border border-black/10 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-1.5 cursor-pointer flex flex-col justify-between"
                >
                  {/* Image Container with 4:3 Aspect */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-black">
                    <Image
                      src={couple.coverImage}
                      alt={couple.names}
                      fill
                      className="object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                    {/* Top Number Badge */}
                    <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] tracking-[0.2em] font-sans font-semibold text-white border border-white/10">
                      COUPLE 0{idx + 1}
                    </div>

                    {/* Photo Count Pill */}
                    <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-[10px] tracking-[0.18em] font-sans font-bold text-[#111111] shadow-sm flex items-center gap-1.5">
                      <FaCamera size={10} className="text-[#B8860B]" />
                      <span>{couple.photoCount} PHOTOS</span>
                    </div>

                    {/* Tap overlay banner */}
                    <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md rounded-xl p-3 text-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 shadow-lg">
                      <span className="text-xs font-sans tracking-[0.2em] uppercase font-bold text-[#111111] flex items-center justify-center gap-2">
                        <span>TAP TO ENTER GALLERY</span>
                        <FaArrowRight size={10} className="text-[#B8860B]" />
                      </span>
                    </div>
                  </div>

                  {/* Couple Card Body */}
                  <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between text-left">
                    <div>
                      <div className="flex items-center gap-2 text-[10px] tracking-[0.25em] text-[#B8860B] uppercase font-sans font-semibold mb-2">
                        <span>{couple.location}</span>
                        <span>•</span>
                        <span>{couple.date}</span>
                      </div>

                      <h3 className="font-serif text-2xl sm:text-3xl text-[#111111] group-hover:text-[#B8860B] font-light leading-tight transition-colors">
                        {couple.names}
                      </h3>

                      <p className="font-serif italic text-xs sm:text-sm text-[#666666] mt-2 line-clamp-2">
                        {couple.tagline}
                      </p>
                    </div>

                    {/* Action Button */}
                    <div className="pt-6 mt-6 border-t border-black/5 flex items-center justify-between text-xs font-sans tracking-[0.2em] uppercase font-semibold text-[#111111] group-hover:text-[#B8860B] transition-colors">
                      <span>EXPLORE PHOTOS</span>
                      <div className="w-8 h-8 rounded-full bg-[#111111] text-white group-hover:bg-[#B8860B] flex items-center justify-center transition-all duration-300 group-hover:translate-x-1 shadow-sm">
                        <FaArrowRight size={10} />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* ========================================================================= */}
      {/* CATEGORY 2: FILMS & VIDEOS */}
      {/* ========================================================================= */}
      {(activeTab === 'all' || activeTab === 'films') && !selectedCouple && (
        <section id="films" className="max-w-[1400px] mx-auto px-6 sm:px-10 mb-24 scroll-mt-28">
          {/* Section Divider Bar */}
          <div className="flex items-center justify-between border-b border-black/10 pb-5 mb-10">
            <div>
              <span className="text-[10px] tracking-[0.35em] text-[#B8860B] uppercase font-sans font-semibold block mb-1">
                CATEGORY 02
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl text-[#111111] uppercase tracking-[0.05em] font-light">
                FILMS (3 CINEMATIC VIDEOS)
              </h2>
            </div>
            <span className="text-xs font-sans tracking-[0.2em] text-[#777777] uppercase font-medium">
              4K Ultra-HD Motion
            </span>
          </div>

          {/* 3 Featured Videos Grid ("in films category add three videos") */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
            {FEATURED_FILMS.map((film, idx) => (
              <div
                key={film.id}
                className="group flex flex-col justify-between rounded-3xl overflow-hidden bg-[#FAFAFA] border border-black/10 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-1.5"
              >
                {/* 16:9 Video Thumbnail Player Area */}
                <div
                  onClick={() => setActiveVideo(film)}
                  className="relative aspect-video w-full overflow-hidden bg-black cursor-pointer"
                  aria-label={`Watch ${film.title}`}
                >
                  <Image
                    src={film.thumbnail}
                    alt={film.title}
                    fill
                    className="object-cover object-center group-hover:scale-106 transition-transform duration-700 ease-out"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-75 group-hover:opacity-60 transition-opacity" />

                  {/* Top Badge */}
                  <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full text-[10px] tracking-[0.2em] uppercase font-semibold text-white border border-white/10">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                    <span>{film.tag}</span>
                  </div>

                  {/* Top Right Duration */}
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-[10px] tracking-[0.18em] font-mono font-bold text-[#111111]">
                    {film.duration}
                  </div>

                  {/* Centered Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/90 text-[#111111] group-hover:bg-[#FF0000] group-hover:text-white flex items-center justify-center pl-1 shadow-2xl transition-all duration-300 group-hover:scale-115">
                      <FaPlay size={20} className="translate-x-0.5" />
                    </div>
                  </div>

                  {/* Bottom Video Meta */}
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white/90 text-xs">
                    <span className="font-mono text-[11px] tracking-wider">{film.location}</span>
                    <span className="text-[10px] tracking-[0.2em] uppercase text-[#FFBA00] font-sans font-semibold">
                      Watch Film
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between text-left">
                  <div>
                    <span className="text-[10px] tracking-[0.25em] text-[#B8860B] uppercase font-sans font-semibold block mb-2">
                      VIDEO 0{idx + 1} • {film.category}
                    </span>

                    <h3 className="font-serif text-lg sm:text-xl text-[#111111] group-hover:text-[#B8860B] font-medium leading-snug line-clamp-2 transition-colors">
                      {film.title}
                    </h3>

                    <p className="font-serif italic text-xs sm:text-sm text-[#777777] mt-1">
                      {film.subtitle}
                    </p>

                    <p className="text-xs text-[#555555] font-light mt-3 line-clamp-2 leading-relaxed">
                      {film.description}
                    </p>
                  </div>

                  {/* Bottom Action CTAs */}
                  <div className="pt-6 mt-6 border-t border-black/5 flex items-center justify-between gap-3">
                    <button
                      onClick={() => setActiveVideo(film)}
                      className="px-4 py-2.5 rounded-full bg-[#111111] hover:bg-[#B8860B] text-white text-[11px] font-sans tracking-[0.18em] uppercase font-semibold flex items-center gap-2 transition-all cursor-pointer shadow-sm"
                    >
                      <FaPlay size={10} />
                      <span>Play Film</span>
                    </button>

                    <a
                      href={film.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2 rounded-full border border-black/15 bg-white hover:bg-red-600 hover:text-white hover:border-red-600 text-[11px] font-sans tracking-[0.15em] uppercase text-[#333333] transition-all cursor-pointer"
                    >
                      YouTube ↗
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* ========================================================================= */}
          {/* REEL SECTION DOWN BELOW ("and in down have reel section also on down") */}
          {/* ========================================================================= */}
          <div className="mt-16 pt-12 border-t border-black/10">
            <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-[10px] tracking-[0.35em] text-[#B8860B] uppercase font-sans font-semibold block mb-1">
                  VERTICAL 9:16 FORMAT
                </span>
                <h3 className="font-serif text-2xl sm:text-4xl text-[#111111] uppercase tracking-[0.05em] font-light">
                  WEDDING REELS &amp; SHORTS
                </h3>
                <p className="font-serif italic text-xs sm:text-sm text-[#666666] mt-1">
                  Bite-sized emotion, trending celebrations, and high-energy viral moments.
                </p>
              </div>

              <a
                href="https://instagram.com/gokulrajpictures"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-black/15 bg-white hover:bg-black hover:text-white text-xs font-sans tracking-[0.2em] uppercase font-semibold transition-all cursor-pointer shadow-sm"
              >
                <span>Follow on Instagram</span>
                <FaArrowRight size={10} />
              </a>
            </div>

            {/* 4 Vertical Reel Cards Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {REELS_DATA.map((reel, idx) => (
                <div
                  key={reel.id}
                  onClick={() => setActiveReel(reel)}
                  className="group relative rounded-2xl sm:rounded-3xl overflow-hidden bg-black border border-black/10 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-1.5 cursor-pointer flex flex-col justify-end aspect-[9/16]"
                >
                  <Image
                    src={reel.thumbnail}
                    alt={reel.title}
                    fill
                    className="object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />

                  {/* Vignette Gradients */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/30 opacity-80 group-hover:opacity-70 transition-opacity" />

                  {/* Top Views Badge */}
                  <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full text-[9px] sm:text-[10px] tracking-wider font-mono text-white flex items-center gap-1.5 border border-white/10">
                    <FaEye size={10} className="text-[#FFBA00]" />
                    <span>{reel.views}</span>
                  </div>

                  {/* Top Right Likes */}
                  <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full text-[9px] sm:text-[10px] tracking-wider font-mono text-white flex items-center gap-1 border border-white/10">
                    <FaHeart size={10} className="text-red-500" />
                    <span>{reel.likes}</span>
                  </div>

                  {/* Center Play Icon on Hover */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-12 h-12 rounded-full bg-white/90 text-black flex items-center justify-center pl-1 group-hover:scale-120 group-hover:bg-[#FFBA00] transition-all duration-300 shadow-xl opacity-90 group-hover:opacity-100">
                      <FaPlay size={14} className="translate-x-0.5" />
                    </div>
                  </div>

                  {/* Bottom Text Content */}
                  <div className="relative z-10 p-3.5 sm:p-5 text-left text-white">
                    <span className="text-[9px] tracking-[0.2em] text-[#FFBA00] uppercase font-sans font-bold block mb-1">
                      {reel.couple}
                    </span>
                    <h4 className="font-serif text-xs sm:text-sm font-medium leading-tight text-white line-clamp-2">
                      {reel.title}
                    </h4>
                    <p className="text-[9px] sm:text-[10px] text-white/70 font-sans tracking-wide truncate mt-1.5 flex items-center gap-1">
                      <span>🎵</span>
                      <span>{reel.audio}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* FULLSCREEN PHOTO LIGHTBOX MODAL */}
      {/* ========================================================================= */}
      {selectedCouple && lightboxIndex !== null && (
        <div className="fixed inset-0 z-[999999] bg-black/95 backdrop-blur-xl flex flex-col items-center justify-between p-4 sm:p-8 animate-fadeIn text-white select-none">
          {/* Top Bar */}
          <div className="w-full flex items-center justify-between max-w-6xl">
            <div className="flex items-center gap-3">
              <span className="font-serif text-lg tracking-[0.1em] uppercase text-white font-medium">
                {selectedCouple.names}
              </span>
              <span className="text-xs text-white/50">|</span>
              <span className="text-xs font-mono tracking-widest text-[#FFBA00]">
                {lightboxIndex + 1} / {currentPhotos.length}
              </span>
            </div>

            <button
              onClick={() => setLightboxIndex(null)}
              className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer"
              aria-label="Close Lightbox"
            >
              <FaTimes size={18} />
            </button>
          </div>

          {/* Main Photo Area */}
          <div className="relative w-full max-w-5xl h-[65vh] sm:h-[75vh] flex items-center justify-center my-auto">
            {/* Prev Button */}
            <button
              onClick={() =>
                setLightboxIndex((prev) =>
                  prev !== null ? (prev === 0 ? currentPhotos.length - 1 : prev - 1) : 0
                )
              }
              className="absolute left-2 sm:left-4 z-20 p-3 sm:p-4 rounded-full bg-black/60 hover:bg-white/20 text-white border border-white/10 transition-all cursor-pointer"
              aria-label="Previous Photo"
            >
              <FaChevronLeft size={18} />
            </button>

            {/* Current Image */}
            <div className="relative w-full h-full">
              <Image
                src={currentPhotos[lightboxIndex].url}
                alt={currentPhotos[lightboxIndex].caption}
                fill
                className="object-contain"
                sizes="(max-width: 1200px) 100vw, 1200px"
                priority
              />
            </div>

            {/* Next Button */}
            <button
              onClick={() =>
                setLightboxIndex((prev) =>
                  prev !== null ? (prev === currentPhotos.length - 1 ? 0 : prev + 1) : 0
                )
              }
              className="absolute right-2 sm:right-4 z-20 p-3 sm:p-4 rounded-full bg-black/60 hover:bg-white/20 text-white border border-white/10 transition-all cursor-pointer"
              aria-label="Next Photo"
            >
              <FaChevronRight size={18} />
            </button>
          </div>

          {/* Bottom Caption */}
          <div className="w-full max-w-2xl text-center py-2">
            <p className="font-serif text-sm sm:text-base font-light text-white/90">
              {currentPhotos[lightboxIndex].caption}
            </p>
            <span className="text-[10px] tracking-[0.25em] text-[#FFBA00] uppercase font-sans mt-1 block">
              GOKULRAJ PICTURES • HEIRLOOM FINE-ART PHOTOGRAPHY
            </span>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* VIDEO PLAYER MODAL */}
      {/* ========================================================================= */}
      {activeVideo && (
        <div className="fixed inset-0 z-[999999] bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center p-4 sm:p-8 animate-fadeIn text-white">
          <div className="w-full max-w-4xl bg-[#111111] border border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col">
            {/* Modal Header */}
            <div className="p-5 sm:p-6 border-b border-white/10 flex items-center justify-between">
              <div>
                <span className="text-[10px] tracking-[0.25em] text-[#FFBA00] uppercase font-sans font-semibold block">
                  {activeVideo.category} • {activeVideo.duration}
                </span>
                <h3 className="font-serif text-lg sm:text-2xl text-white font-medium mt-1">
                  {activeVideo.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveVideo(null)}
                className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer"
                aria-label="Close Video"
              >
                <FaTimes size={18} />
              </button>
            </div>

            {/* Video Player */}
            <div className="relative aspect-video w-full bg-black">
              <video
                src={activeVideo.videoUrl}
                controls
                autoPlay
                className="w-full h-full object-cover"
              />
            </div>

            {/* Modal Footer */}
            <div className="p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[#161616]">
              <p className="text-xs text-white/70 font-light max-w-lg leading-relaxed">
                {activeVideo.description}
              </p>
              <div className="flex items-center gap-3 shrink-0">
                <a
                  href={activeVideo.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-full bg-red-600 hover:bg-red-700 text-white text-xs font-sans tracking-[0.18em] uppercase font-semibold transition-all cursor-pointer"
                >
                  Watch on YouTube ↗
                </a>
                <button
                  onClick={() => setActiveVideo(null)}
                  className="px-4 py-2.5 rounded-full border border-white/20 text-white hover:bg-white/10 text-xs font-sans tracking-[0.15em] uppercase transition-all cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* VERTICAL REEL PLAYER MODAL */}
      {/* ========================================================================= */}
      {activeReel && (
        <div className="fixed inset-0 z-[999999] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 animate-fadeIn text-white">
          <div className="relative w-full max-w-sm sm:max-w-md h-[85vh] bg-[#111111] border border-white/15 rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-between">
            {/* Top Reel Bar */}
            <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between bg-black/50 backdrop-blur-md p-3 rounded-2xl border border-white/10">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full overflow-hidden border border-[#FFBA00] bg-black">
                  <img src="/images/logo.png" alt="Logo" className="w-full h-full object-cover" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-white block leading-tight">
                    gokulrajpictures
                  </span>
                  <span className="text-[10px] text-white/60 font-sans tracking-wider block">
                    {activeReel.couple}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setActiveReel(null)}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer"
                aria-label="Close Reel"
              >
                <FaTimes size={16} />
              </button>
            </div>

            {/* Reel Video Area */}
            <div className="relative w-full h-full bg-black">
              <video
                src="/videos/demo-film.mp4"
                controls
                autoPlay
                loop
                muted={isMuted}
                className="w-full h-full object-cover"
              />

              {/* Sound Toggle Button */}
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="absolute bottom-24 right-4 z-20 p-3 rounded-full bg-black/60 backdrop-blur-md text-white border border-white/20 hover:scale-110 transition-all cursor-pointer"
                aria-label="Toggle Mute"
              >
                {isMuted ? <FaVolumeMute size={16} /> : <FaVolumeUp size={16} />}
              </button>
            </div>

            {/* Bottom Reel Caption */}
            <div className="absolute bottom-4 left-4 right-4 z-20 bg-black/60 backdrop-blur-md p-4 rounded-2xl border border-white/10 text-left">
              <h4 className="font-serif text-sm font-medium text-white">{activeReel.title}</h4>
              <p className="text-[11px] text-white/70 font-sans mt-1">🎵 {activeReel.audio}</p>
              <div className="flex items-center justify-between mt-3 pt-2 border-t border-white/10 text-xs">
                <span className="text-[#FFBA00] font-mono text-[11px]">
                  {activeReel.views} Views • {activeReel.likes} Likes
                </span>
                <a
                  href={activeReel.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-sans tracking-wider uppercase text-white hover:text-[#FFBA00] font-semibold"
                >
                  View on Instagram ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Booking Banner */}
      <section className="max-w-[1400px] mx-auto px-6 sm:px-10 mt-8">
        <div className="rounded-3xl border border-black/10 bg-[#FAFAFA] p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left shadow-sm">
          <div>
            <span className="text-[10px] tracking-[0.35em] text-[#B8860B] uppercase font-sans font-semibold block mb-2">
              YOUR STORY IN TIMELESS MOTION
            </span>
            <h3 className="font-serif text-2xl sm:text-4xl text-[#111111] uppercase tracking-[0.05em] font-light">
              READY TO PLAN YOUR WEDDING STORY?
            </h3>
            <p className="font-serif italic text-xs sm:text-sm text-[#666666] mt-2 max-w-xl">
              We travel worldwide from Coimbatore to craft heirloom photography, documentaries, and reels.
            </p>
          </div>

          <a
            href="https://wa.me/919894738911?text=Hi%20Gokulraj%20Pictures!%20I%20visited%20your%20Our%20Work%20page%20and%20would%20love%20to%20know%20more%20about%20your%20wedding%20photography%20and%20films."
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 rounded-full bg-[#111111] hover:bg-[#B8860B] text-white font-sans text-xs tracking-[0.2em] uppercase font-semibold flex items-center justify-center gap-3 transition-all duration-300 shadow-lg shrink-0 cursor-pointer"
          >
            <FaWhatsapp size={16} className="text-[#25D366]" />
            <span>BOOK A CONSULTATION</span>
            <FaArrowRight size={11} />
          </a>
        </div>
      </section>
    </div>
  );
}
