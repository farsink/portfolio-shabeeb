'use client';

import GalleryComponent from '@/components/home/GalleryComponent';
import ScrollSections from '@/components/home/ScrollSections';

export default function Home() {
  return (
    <div className="snap-container">
      <section className="snap-section">
        <GalleryComponent
          autoPlay={true}
          autoPlayDuration={6000}
          interceptScroll={false}
          className="gallery-snap"
        />
      </section>
      <ScrollSections />
    </div>
  );
}
