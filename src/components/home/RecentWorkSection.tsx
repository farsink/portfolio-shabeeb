'use client';

import Image from 'next/image';

function CardImage({
  src,
  alt,
  width,
  height,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
}) {
  return (
    <div className="masonry-item rounded-2xl overflow-hidden bg-neutral-800/60">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        style={{ width: '100%', height: 'auto' }}
        className="block object-cover"
        sizes="(min-width: 1280px) 420px, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
        priority={false}
      />
    </div>
  );
}

export default function RecentWorkSection() {
  return (
    <section
      className="snap-section two min-h-120 bg-transparent text-white"
      id="gallery"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24 pb-10">
        <h2 className="text-center font-bricolage-grotesque font-extrabold uppercase tracking-wide text-3xl sm:text-4xl md:text-5xl text-gray-100">
          Recent Work
        </h2>

        {/* Masonry */}
        <div className="mt-8 sm:mt-12 masonry">
          {/* Item 1 - will appear in column 1 */}
          <CardImage
            src="/home/horse-1.webp"
            alt="Recent landscape 1"
            width={1600}
            height={900}
          />

          {/* Item 2 - tall image */}
          <CardImage
            src="/home/horse-5.webp"
            alt="Recent tall feature"
            width={1000}
            height={1600}
          />

          {/* Item 3 - column 3 on lg */}
          <CardImage
            src="/home/horse-3.webp"
            alt="Recent landscape 3"
            width={1400}
            height={900}
          />

          {/* Item 4 - column 1 second position */}
          <CardImage
            src="/home/horse-2.webp"
            alt="Recent landscape 2"
            width={1200}
            height={1600}
          />

          {/* Item 5 - column 2 second position (below tall on long pages) */}
          <CardImage
            src="/home/horse-5.webp"
            alt="Recent landscape 5"
            width={1600}
            height={1000}
          />

          {/* Item 6 - column 3 second position */}
          <CardImage
            src="/home/horse-4.webp"
            alt="Recent landscape 4"
            width={1600}
            height={1200}
          />
        </div>
      </div>
    </section>
  );
}
