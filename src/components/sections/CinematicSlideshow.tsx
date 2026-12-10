'use client';

import Image from 'next/image';

// One iconic photo from each shoot category — pure visual storytelling, no words on slides
const SHOOT_SLIDES = [
  {
    id: 'slide-1',
    src: '/images/slideshow/03.jpg',
    alt: 'Gokulraj Pictures Showcase 1',
  },
  {
    id: 'slide-2',
    src: '/images/slideshow/06.jpg',
    alt: 'Gokulraj Pictures Showcase 2',
  },
  {
    id: 'slide-3',
    src: '/images/slideshow/07.jpg',
    alt: 'Gokulraj Pictures Showcase 3',
  },
  {
    id: 'slide-4',
    src: '/images/slideshow/08.jpg',
    alt: 'Gokulraj Pictures Showcase 4',
  },
  {
    id: 'slide-5',
    src: '/images/slideshow/09.jpg',
    alt: 'Gokulraj Pictures Showcase 5',
  },
  {
    id: 'slide-6',
    src: '/images/slideshow/10.jpg',
    alt: 'Gokulraj Pictures Showcase 6',
  },
  {
    id: 'slide-7',
    src: '/images/slideshow/11.jpg',
    alt: 'Gokulraj Pictures Showcase 7',
  },
  {
    id: 'slide-8',
    src: '/images/slideshow/12.jpg',
    alt: 'Gokulraj Pictures Showcase 8',
  },
  {
    id: 'slide-9',
    src: '/images/slideshow/13.jpg',
    alt: 'Gokulraj Pictures Showcase 9',
  },
  {
    id: 'slide-10',
    src: '/images/slideshow/15.jpg',
    alt: 'Gokulraj Pictures Showcase 10',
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
