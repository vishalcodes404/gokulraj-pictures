'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  FaCamera,
  FaArrowRight,
  FaTimes,
  FaChevronLeft,
  FaChevronRight,
  FaExpand,
  FaWhatsapp,
  FaCheckCircle,
} from 'react-icons/fa';

// Strict 3 categories: ONLY Model Shoot, Baby Shoot, and Commercial Shoot
export interface StudioCategory {
  id: 'model-shoot' | 'baby-shoot' | 'commercial-shoot';
  number: string;
  title: string;
  categoryName: string;
  tagline: string;
  description: string;
  specs: string[];
  pictures: {
    url: string;
    caption: string;
    tag: string;
    aspect?: 'square' | 'wide' | 'tall';
  }[];
}

const STUDIO_CATEGORIES_DATA: StudioCategory[] = [
  {
    id: 'model-shoot',
    number: '01',
    title: 'MODEL SHOOT CATEGORY',
    categoryName: 'Model Shoot',
    tagline: 'High-Fashion Portfolios, Editorial Lookbooks & Agency Tests',
    description:
      'Engineered for agency-standard modeling portfolios, couture fashion campaigns, and beauty editorial tests. Our studio features an 18-foot seamless cyclorama, high-speed Profoto lighting, and dedicated vanity suites.',
    specs: [
      '18-Foot Seamless White & Neutral Cyclorama',
      'Profoto Strobe System with Large Octabox Diffusers',
      'Private Hair & Makeup Vanity Suite with Hollywood Mirrors',
      'High-Speed Shutter Sync & Tethered 4K Color Grading',
    ],
    pictures: [
      {
        url: '/images/studio/model-1.jpg',
        caption: 'Couture Fashion on Seamless Cyclorama with Studio Softbox Lighting',
        tag: 'Editorial Fashion',
        aspect: 'wide',
      },
      {
        url: '/images/studio/model-2.jpg',
        caption: 'Studio Beauty Dish Close-Up with Precision Rim Lighting',
        tag: 'Beauty Portrait',
        aspect: 'wide',
      },
      {
        url: '/images/portfolio/fashion.png',
        caption: 'High-Fashion Lookbook Series in Controlled Studio Ambience',
        tag: 'Vogue Styling',
        aspect: 'tall',
      },
      {
        url: '/images/gallery/5.jpg',
        caption: 'Vogue Editorial Masterpiece with Controlled Contrast',
        tag: 'Agency Test',
        aspect: 'tall',
      },
      {
        url: '/images/gallery/14.jpg',
        caption: 'Minimalist Contemporary Haute Couture Studio Session',
        tag: 'Editorial',
        aspect: 'wide',
      },
      {
        url: '/images/gallery/22.jpg',
        caption: 'High Glamour Studio Light Sculpting',
        tag: 'Portfolio',
        aspect: 'wide',
      },
    ],
  },
  {
    id: 'baby-shoot',
    number: '02',
    title: 'BABY SHOOT CATEGORY',
    categoryName: 'Baby Shoot',
    tagline: 'Newborn Fine Art, 1st Birthday Cake Smash & Milestone Memories',
    description:
      'A sterilized, temperature-controlled nursery-grade environment crafted specifically for the comfort and safety of babies and mothers. Featuring handcrafted organic props, gentle hypoallergenic blankets, and baby-safe soft continuous lighting.',
    specs: [
      'Temperature-Controlled Sanitized Nursery Environment',
      'Handcrafted Organic Wicker Baskets & Flokati Rugs',
      'Baby-Safe Soft Diffused Continuous Lighting (No harsh strobes)',
      'Mother & Infant Nursing Lounge with Private Changing Area',
    ],
    pictures: [
      {
        url: '/images/studio/baby-1.jpg',
        caption: 'Sleeping Newborn Nestled in Rustic Wicker Basket with Dried Florals',
        tag: 'Newborn Fine Art',
        aspect: 'wide',
      },
      {
        url: '/images/studio/baby-2.jpg',
        caption: '1st Birthday Milestone Shoot with Wooden Prop & Pastel Balloons',
        tag: 'Cake Smash & Milestone',
        aspect: 'wide',
      },
      {
        url: '/images/portfolio/baby.png',
        caption: 'Gentle Heirloom Baby Portraiture with Soft Warm Glow',
        tag: 'Infant Portrait',
        aspect: 'tall',
      },
      {
        url: '/images/gallery/3.jpg',
        caption: 'Newborn Wonders in Pure Organic Linen Setup',
        tag: 'Newborn',
        aspect: 'tall',
      },
      {
        url: '/images/gallery/13.jpg',
        caption: 'Little Angel Studio Series with Soft Texture Backdrops',
        tag: 'Studio Milestone',
        aspect: 'wide',
      },
    ],
  },
  {
    id: 'commercial-shoot',
    number: '03',
    title: 'COMMERCIAL SHOOT CATEGORY',
    categoryName: 'Commercial Shoot',
    tagline: 'Luxury Product Advertising, Cosmetics, FMCG & E-Commerce',
    description:
      'Built for commercial brands, advertising agencies, and luxury products requiring millimeter-level precision. Equipped with motorized 360-degree rotating turntables, dark marble and water splash rigs, and macro color calibration.',
    specs: [
      'Motorized 360° Rotating Product Turntable',
      'Dark Italian Marble, Stone Podiums & Acrylic Splash Tanks',
      'Macro Focus-Stacking Rigs for Crisp Edge-to-Edge Clarity',
      'Live Tethered EIZO Color-Calibrated Displays for Art Directors',
    ],
    pictures: [
      {
        url: '/images/studio/commercial-1.jpg',
        caption: 'Luxury Perfume & Chronograph Watch on Marble with Gold Flakes',
        tag: 'Luxury Product',
        aspect: 'wide',
      },
      {
        url: '/images/studio/commercial-2.jpg',
        caption: 'Luminos Botanical Serum Bottle with Crystal Clear Water Splash',
        tag: 'Cosmetics & Skincare',
        aspect: 'wide',
      },
      {
        url: '/images/portfolio/commercial.png',
        caption: 'High-Impact Brand Advertising Campaign Photography',
        tag: 'Brand Campaign',
        aspect: 'tall',
      },
      {
        url: '/images/gallery/8.jpg',
        caption: 'Luxury Horizon Product Presentation with Controlled Reflection',
        tag: 'Commercial',
        aspect: 'tall',
      },
      {
        url: '/images/gallery/18.jpg',
        caption: 'Commercial Brand Campaign with Dynamic Backlight',
        tag: 'Advertising',
        aspect: 'wide',
      },
    ],
  },
];

export default function StudioSpace() {
  // Category tabs: 'all' | 'model-shoot' | 'baby-shoot' | 'commercial-shoot'
  const [activeCategory, setActiveCategory] = useState<string>('all');

  // Lightbox picture modal
  const [activeLightboxImage, setActiveLightboxImage] = useState<{
    url: string;
    caption: string;
    tag: string;
    categoryTitle: string;
  } | null>(null);

  // Filter categories
  const displayedCategories =
    activeCategory === 'all'
      ? STUDIO_CATEGORIES_DATA
      : STUDIO_CATEGORIES_DATA.filter((cat) => cat.id === activeCategory);

  return (
    <div className="w-full bg-white text-[#111111] pt-[100px] sm:pt-[120px] pb-24">
      {/* Hero Header */}
      <section className="max-w-[1400px] mx-auto px-6 sm:px-10 text-center mb-12 sm:mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#B8860B]/10 border border-[#B8860B]/30 mb-4">
          <span className="w-2 h-2 rounded-full bg-[#B8860B] animate-pulse" />
          <span className="text-[10px] tracking-[0.3em] font-sans font-semibold text-[#B8860B] uppercase">
            CREATIVE PRODUCTION SANCTUARY
          </span>
        </div>

        <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-light tracking-[0.08em] text-[#111111] uppercase leading-tight">
          STUDIO SPACE
        </h1>

        <div className="w-16 h-[1.5px] bg-[#B8860B] mx-auto my-5" />

        <p className="font-serif italic text-sm sm:text-base text-[#555555] max-w-2xl mx-auto leading-relaxed">
          A dedicated 4,000 sq.ft state-of-the-art photography studio in Coimbatore. Custom-built exclusively
          for Model Shoots, Baby Shoots, and Commercial Brand Shoots.
        </p>

        {/* Category Tabs Filter (STRICT: Model Shoot, Baby Shoot, Commercial Shoot ONLY) */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 mt-10">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-5 py-2.5 rounded-full text-xs font-sans tracking-[0.18em] uppercase font-semibold transition-all cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-[#111111] text-white shadow-md'
                : 'bg-[#FAFAFA] text-[#666666] border border-black/10 hover:border-[#B8860B] hover:text-[#111111]'
            }`}
          >
            All Spaces
          </button>

          <button
            onClick={() => setActiveCategory('model-shoot')}
            className={`px-5 py-2.5 rounded-full text-xs font-sans tracking-[0.18em] uppercase font-semibold transition-all cursor-pointer ${
              activeCategory === 'model-shoot'
                ? 'bg-[#111111] text-white shadow-md'
                : 'bg-[#FAFAFA] text-[#666666] border border-black/10 hover:border-[#B8860B] hover:text-[#111111]'
            }`}
          >
            Model Shoot Category
          </button>

          <button
            onClick={() => setActiveCategory('baby-shoot')}
            className={`px-5 py-2.5 rounded-full text-xs font-sans tracking-[0.18em] uppercase font-semibold transition-all cursor-pointer ${
              activeCategory === 'baby-shoot'
                ? 'bg-[#111111] text-white shadow-md'
                : 'bg-[#FAFAFA] text-[#666666] border border-black/10 hover:border-[#B8860B] hover:text-[#111111]'
            }`}
          >
            Baby Shoot Category
          </button>

          <button
            onClick={() => setActiveCategory('commercial-shoot')}
            className={`px-5 py-2.5 rounded-full text-xs font-sans tracking-[0.18em] uppercase font-semibold transition-all cursor-pointer ${
              activeCategory === 'commercial-shoot'
                ? 'bg-[#111111] text-white shadow-md'
                : 'bg-[#FAFAFA] text-[#666666] border border-black/10 hover:border-[#B8860B] hover:text-[#111111]'
            }`}
          >
            Commercial Shoot Category
          </button>
        </div>
      </section>

      {/* Categories Showcase (Strictly ONLY the 3 requested categories) */}
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 space-y-24">
        {displayedCategories.map((category) => (
          <section
            key={category.id}
            id={category.id}
            className="border-t border-black/10 pt-16 scroll-mt-28"
          >
            {/* Category Header Card */}
            <div className="bg-[#FAFAFA] border border-black/10 rounded-3xl p-6 sm:p-10 lg:p-12 mb-10 shadow-sm">
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
                <div className="max-w-2xl text-left">
                  <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-[#B8860B] font-semibold mb-2">
                    <span>{category.number}</span>
                    <span>/</span>
                    <span>03</span>
                  </div>

                  <h2 className="font-serif text-3xl sm:text-5xl text-[#111111] uppercase font-light tracking-[0.06em]">
                    {category.title}
                  </h2>

                  <p className="font-serif italic text-sm sm:text-base text-[#B8860B] font-medium mt-1">
                    {category.tagline}
                  </p>

                  <p className="text-xs sm:text-sm text-[#555555] font-light leading-relaxed mt-4">
                    {category.description}
                  </p>

                  {/* Studio Specifications Pills */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-6 pt-6 border-t border-black/10">
                    {category.specs.map((spec, sIdx) => (
                      <div
                        key={sIdx}
                        className="flex items-center gap-2 text-xs font-sans text-[#444444]"
                      >
                        <FaCheckCircle className="text-[#B8860B] shrink-0" size={13} />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Action Button */}
                <div className="shrink-0 flex flex-col sm:flex-row lg:flex-col gap-3 w-full lg:w-auto">
                  <a
                    href={`https://wa.me/919894738911?text=${encodeURIComponent(
                      `Hi Gokulraj Pictures! I would like to book a ${category.categoryName} at your Coimbatore studio space. Please share slot availability and details.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-7 py-3.5 rounded-full bg-[#111111] hover:bg-[#B8860B] text-white text-xs font-sans tracking-[0.18em] uppercase font-semibold flex items-center justify-center gap-2.5 transition-all shadow-md cursor-pointer"
                  >
                    <FaWhatsapp size={15} className="text-[#25D366]" />
                    <span>Book {category.categoryName}</span>
                  </a>

                  <span className="text-[11px] font-sans tracking-wider text-[#777777] text-center">
                    Studio Located in Coimbatore • Flexible Hourly &amp; Day Slots
                  </span>
                </div>
              </div>
            </div>

            {/* Picture Gallery Grid ("only in that add some picture") */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs font-sans tracking-[0.2em] uppercase font-semibold text-[#111111]">
                  Featured Pictures ({category.pictures.length} Pictures)
                </span>
                <span className="text-xs text-[#888888] font-sans tracking-wider">
                  Tap any picture to zoom
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.pictures.map((pic, pIdx) => (
                  <div
                    key={pIdx}
                    onClick={() =>
                      setActiveLightboxImage({
                        url: pic.url,
                        caption: pic.caption,
                        tag: pic.tag,
                        categoryTitle: category.title,
                      })
                    }
                    className="group relative rounded-2xl overflow-hidden bg-black border border-black/10 shadow-sm hover:shadow-2xl transition-all duration-500 cursor-pointer min-h-[340px] flex flex-col justify-end"
                  >
                    <Image
                      src={pic.url}
                      alt={pic.caption}
                      fill
                      className="object-cover object-center group-hover:scale-106 transition-transform duration-700 ease-out"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-75 group-hover:opacity-90 transition-opacity" />

                    {/* Top Right Zoom Icon */}
                    <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 backdrop-blur-md text-white border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <FaExpand size={12} />
                    </div>

                    {/* Top Tag */}
                    <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] tracking-[0.2em] font-sans font-semibold text-white border border-white/10">
                      {pic.tag}
                    </div>

                    {/* Bottom Caption */}
                    <div className="relative z-10 p-5 text-white text-left">
                      <p className="font-serif text-sm font-light leading-snug text-white/95">
                        {pic.caption}
                      </p>
                      <span className="text-[10px] font-sans tracking-[0.2em] text-[#FFBA00] uppercase font-semibold inline-flex items-center gap-1.5 mt-2">
                        <span>Tap to view picture in detail</span>
                        <FaArrowRight size={8} />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Lightbox Modal for Pictures */}
      {activeLightboxImage && (
        <div className="fixed inset-0 z-[999999] bg-black/95 backdrop-blur-xl flex flex-col items-center justify-between p-4 sm:p-8 animate-fadeIn text-white select-none">
          {/* Top Bar */}
          <div className="w-full flex items-center justify-between max-w-6xl">
            <div className="flex items-center gap-3">
              <span className="font-serif text-base sm:text-lg tracking-[0.1em] uppercase text-white font-medium">
                {activeLightboxImage.categoryTitle}
              </span>
              <span className="text-xs text-white/50">|</span>
              <span className="text-xs font-mono tracking-widest text-[#FFBA00]">
                {activeLightboxImage.tag}
              </span>
            </div>

            <button
              onClick={() => setActiveLightboxImage(null)}
              className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer"
              aria-label="Close Lightbox"
            >
              <FaTimes size={18} />
            </button>
          </div>

          {/* Picture Container */}
          <div className="relative w-full max-w-5xl h-[65vh] sm:h-[75vh] flex items-center justify-center my-auto">
            <div className="relative w-full h-full">
              <Image
                src={activeLightboxImage.url}
                alt={activeLightboxImage.caption}
                fill
                className="object-contain"
                sizes="(max-width: 1200px) 100vw, 1200px"
                priority
              />
            </div>
          </div>

          {/* Bottom Caption */}
          <div className="w-full max-w-2xl text-center py-2">
            <p className="font-serif text-sm sm:text-base font-light text-white/90">
              {activeLightboxImage.caption}
            </p>
            <span className="text-[10px] tracking-[0.25em] text-[#FFBA00] uppercase font-sans mt-1 block">
              GOKULRAJ PICTURES STUDIO • COIMBATORE
            </span>
          </div>
        </div>
      )}

      {/* Bottom Studio Amenities & Location Showcase */}
      <section className="max-w-[1400px] mx-auto px-6 sm:px-10 mt-24">
        <div className="rounded-3xl border border-black/10 bg-[#FAFAFA] p-8 sm:p-12 lg:p-16 flex flex-col md:flex-row items-center justify-between gap-10 shadow-sm text-center md:text-left">
          <div className="max-w-2xl">
            <span className="text-[10px] tracking-[0.35em] text-[#B8860B] uppercase font-sans font-semibold block mb-2">
              COIMBATORE STUDIO FACILITY
            </span>
            <h3 className="font-serif text-2xl sm:text-4xl text-[#111111] uppercase tracking-[0.05em] font-light">
              RESERVE YOUR STUDIO SESSION
            </h3>
            <p className="font-serif italic text-xs sm:text-sm text-[#666666] mt-2 leading-relaxed">
              Whether you need our studio for model fashion lookbooks, specialized baby milestones, or high-end
              commercial product advertising, our dedicated team is here to assist with lighting, tethering, and production.
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mt-6 text-xs font-sans text-[#444444]">
              <span className="px-3.5 py-1.5 rounded-full bg-white border border-black/10">
                ✓ 4,000 Sq.Ft Space
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-white border border-black/10">
                ✓ Profoto Lighting Gear
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-white border border-black/10">
                ✓ Air-Conditioned Green Rooms
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-white border border-black/10">
                ✓ On-Site Parking &amp; High-Speed Wi-Fi
              </span>
            </div>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row md:flex-col gap-3">
            <a
              href="https://wa.me/919894738911?text=Hi%20Gokulraj%20Pictures!%20I%20would%20like%20to%20inquire%20about%20booking%20your%20Studio%20Space%20in%20Coimbatore."
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full bg-[#111111] hover:bg-[#B8860B] text-white font-sans text-xs tracking-[0.2em] uppercase font-semibold flex items-center justify-center gap-3 transition-all duration-300 shadow-lg cursor-pointer"
            >
              <FaWhatsapp size={16} className="text-[#25D366]" />
              <span>BOOK STUDIO ON WHATSAPP</span>
              <FaArrowRight size={11} />
            </a>

            <a
              href="tel:+919894738911"
              className="px-8 py-3.5 rounded-full border border-black/15 bg-white hover:bg-black hover:text-white text-xs font-sans tracking-[0.18em] uppercase font-semibold text-center transition-all cursor-pointer"
            >
              Call Studio: +91 98947 38911
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
