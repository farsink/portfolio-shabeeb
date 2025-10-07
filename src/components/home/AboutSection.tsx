'use client';

import Image from 'next/image';

export default function AboutSection() {
  return (
    <section
      className="snap-section min-h-120 one bg-black text-white"
      id="about"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28">
        <div className="text-center">
          <p className="text-[10px] sm:text-xs tracking-[0.3em] text-gray-400 uppercase">
            Qatar,Doha based photographer
          </p>
          <h2 className="mt-2 font-bricolage-grotesque font-semibold text-4xl sm:text-6xl md:text-7xl tracking-wide text-gray-100">
            Shabeeb CS
          </h2>
        </div>

        <div className="mt-8 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 items-start">
          <div className="relative w-full aspect-square rounded-2xl overflow-hidden">
            <Image
              src="/home/shabeeb-profile.jpeg"
              alt="Portrait of Mack"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 480px, (min-width: 768px) 50vw, 100vw"
              priority
            />
          </div>

          <div className="md:pl-6 text-left text-gray-300 text-sm sm:text-base leading-relaxed tracking-wide italic">
            <p>
              Hello, I’m Shabeeb CS, an equine photographer based in Doha,
              Qatar. With over four years of experience, I specialize in
              capturing the dynamic and powerful moments of endurance horse
              racing.
            </p>
            <p className="mt-5">
              My approach is all about authenticity and storytelling. I strive
              to highlight the grace, emotion, and spirit of each moment, making
              sure that every photograph tells a compelling story.
            </p>
            <p className="mt-5">
              Let’s work together to create visuals that reflect the passion and
              beauty of equine sports. I’m excited to share my journey with you!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
