'use client';

import Image from 'next/image';

// One iconic photo from each shoot category — pure visual storytelling, no words on slides
const SHOOT_SLIDES = [
  {
    id: 'wedding',
    src: '/images/portfolio/wedding-1.png',
    alt: 'Wedding Photography Shoot',
  },
  {
    id: 'model',
    src: '/images/studio/model-1.jpg',
    alt: 'Fashion & Model Shoot',
  },
  {
    id: 'baby',
    src: '/images/studio/baby-1.jpg',
    alt: 'Baby & Newborn Shoot',
  },
  {
    id: 'couple',
    src: '/images/couples/arun-divya-1.jpg',
    alt: 'Couple Shoot',
  },
  {
    id: 'brand',
    src: '/images/studio/commercial-1.jpg',
    alt: 'Brand & Commercial Shoot',
  },
  {
    id: 'outdoor',
    src: '/images/portfolio/prewedding.png',
    alt: 'Outdoor Pre-Wedding Shoot',
  },
  {
    id: 'fashion',
    src: '/images/portfolio/fashion.png',
    alt: 'Editorial Fashion Shoot',
  },
  {
    id: 'candid',
    src: '/images/portfolio/candid.png',
    alt: 'Candid Moments Shoot',
  },
  {
    id: 'heritage',
    src: '/images/couples/dharan-sree-1.jpg',
    alt: 'Heritage Celebration Shoot',
  },
  {
    id: 'studio-portrait',
    src: '/images/studio/model-2.jpg',
    alt: 'Studio Portrait Shoot',
  },
];

// Duplicate slides twice to ensure a seamless infinite scrolling loop
const MARQUEE_SLIDES = [...SHOOT_SLIDES, ...SHOOT_SLIDES];

export default function CinematicSlideshow() {
  return (
    <section
      className="relative w-full py-12 sm:py-16 md:py-20 overflow-hidden bg-[#FAF8F5] border-y border-black/5 select-none"
      aria-label="Continuous Photo Showcase"
    >
      {/* Subtle edge fades for smooth entry/exit */}
      <div className="absolute top-0 bottom-0 left-0 w-16 sm:w-28 md:w-40 bg-gradient-to-r from-[#FAF8F5] via-[#FAF8F5]/80 to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-0 w-16 sm:w-28 md:w-40 bg-gradient-to-l from-[#FAF8F5] via-[#FAF8F5]/80 to-transparent z-10 pointer-events-none" />

      {/* Marquee Track Container with hover pause */}
      <div className="group relative w-full overflow-hidden flex">
        <div className="marquee-track flex gap-3 sm:gap-4 md:gap-5 w-max group-hover:[animation-play-state:paused]">
          {MARQUEE_SLIDES.map((slide, index) => (
            <div
              key={`${slide.id}-${index}`}
              className="relative flex-shrink-0 w-[240px] sm:w-[280px] md:w-[320px] lg:w-[340px] h-[380px] sm:h-[440px] md:h-[500px] lg:h-[520px] rounded-xl sm:rounded-2xl overflow-hidden bg-black/5 shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-1.5 cursor-pointer"
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                sizes="(max-width: 640px) 240px, (max-width: 768px) 280px, (max-width: 1024px) 320px, 340px"
                quality={90}
                className="object-cover object-center transition-transform duration-700 ease-out hover:scale-105"
                priority={index < 4}
              />
              {/* Subtle glass hairline border */}
              <div className="absolute inset-0 rounded-xl sm:rounded-2xl ring-1 ring-inset ring-black/10 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>

      {/* Pure CSS Smooth Scrolling Keyframes */}
      <style jsx>{`
        .marquee-track {
          display: flex;
          width: max-content;
          animation: marqueeScroll 40s linear infinite;
          will-change: transform;
        }

        @keyframes marqueeScroll {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }

        @media (max-width: 640px) {
          .marquee-track {
            animation-duration: 28s;
          }
        }
      `}</style>
    </section>
  );
}
