'use client';

import Image from 'next/image';
import React from 'react';

/**
 * Footer gallery image thumbnails
 * These images will be displayed as perfect square tiles at the bottom of the contact section
 */
const thumbs = [
  '/home/horse-1.webp',
  '/home/horse-2.webp',
  '/home/horse-3.webp',
  '/home/horse-4.webp',
  '/home/horse-5.webp',
  '/home/horse-1.webp',
  '/home/horse-2.webp',
  '/home/horse-3.webp',
  '/home/horse-2.webp',
  '/home/horse-3.webp',
];

/**
 * ContactSection Component
 *
 * A full-screen contact section with:
 * - Left side: Contact information (heading, tagline, email, location)
 * - Right side: Contact form with name, email, and message fields
 * - Bottom: Footer gallery with squared image tiles
 *
 * Design features:
 * - Dark background (#0a0a0a) for high contrast
 * - Minimal input styling with bottom borders only
 * - Accessible form with proper labels (visually hidden but available for screen readers)
 * - Responsive grid layout that stacks on mobile
 * - Optimized images using Next.js Image component with proper sizes
 */
export default function ContactSection() {
  const onSubmit: React.FormEventHandler<HTMLFormElement> = e => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    // TODO: Wire up to actual email service or API endpoint
    console.log('contact submit', Object.fromEntries(data.entries()));
  };

  return (
    <section
      className="snap-section three bg-transparent text-white relative"
      id="contact"
    >
      <div className="flex flex-col">
        {/* Main Content Area */}
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-16 sm:pt-20 lg:pt-24 pb-16 sm:pb-20 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 xl:gap-24 items-start">
            {/* Left Column: Contact Information */}
            <div className="space-y-9 p-10 md:p-15 text-left">
              <div>
                <h2 className="font-oswald font-bold uppercase  text-4xl sm:text-5xl lg:text-5xl text-white leading-tight text-left ">
                  Contact Me
                </h2>
                <p className="mt-4 text-base sm:text-lg text-gray-400 leading-relaxed">
                  Got an idea for a project? Let&apos;s make it happen!
                </p>
              </div>

              {/* Contact Details */}
              <div className="space-y-6 pt-4">
                <div>
                  <div className="uppercase text-xs sm:text-sm text-gray-500 font-semibold tracking-widest mb-2">
                    E-mail
                  </div>
                  <a
                    href="mailto:shabeebphotograpghy@gmail.com"
                    className="text-base sm:text-lg text-gray-200 hover:text-white transition-colors duration-200"
                  >
                    shabeebphotography@gmail.com
                  </a>
                </div>
                <div>
                  <div className="uppercase text-xs sm:text-sm text-gray-500 font-semibold tracking-widest mb-2">
                    Location
                  </div>
                  <div className="text-base sm:text-lg text-gray-200">
                    Doha, Qater
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <form
              onSubmit={onSubmit}
              className="w-full space-y-8 px-10 pb-15 md:p-15"
              aria-label="Contact form"
            >
              {/* Name Input */}
              <div>
                <label htmlFor="name" className="sr-only">
                  Your name (required)
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Your name*"
                  className="w-full bg-transparent border-0 border-b border-gray-700 focus:border-gray-400 outline-none py-3 px-0 text-base sm:text-lg text-gray-100 placeholder:text-gray-600 transition-colors duration-200"
                  aria-required="true"
                />
              </div>

              {/* Email Input */}
              <div>
                <label htmlFor="email" className="sr-only">
                  Your email (required)
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  required
                  placeholder="Your email*"
                  className="w-full bg-transparent border-0 border-b border-gray-700 focus:border-gray-400 outline-none py-3 px-0 text-base sm:text-lg text-gray-100 placeholder:text-gray-600 transition-colors duration-200"
                  aria-required="true"
                />
              </div>

              {/* Message Textarea */}
              <div>
                <label htmlFor="message" className="sr-only">
                  Your message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Your message"
                  className="w-full bg-transparent border-0 border-b border-gray-700 focus:border-gray-400 outline-none py-3 px-0 text-base sm:text-lg text-gray-100 placeholder:text-gray-600 resize-none transition-colors duration-200"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-2 text-left">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded bg-gray-400 hover:bg-gray-300 text-black font-semibold uppercase tracking-wider text-sm px-8 py-3.5 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 focus:ring-offset-[#0a0a0a]"
                  aria-label="Send message"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Footer Gallery: Squared Image Tiles - Positioned at absolute bottom */}
        <div className="w-full absolute bottom-0 left-0 right-0">
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-0">
            {thumbs.map((src, i) => (
              <div
                key={i}
                className={`relative aspect-square overflow-hidden bg-gray-900 ${
                  i >= 4 ? 'hidden sm:block' : ''
                }`}
              >
                <Image
                  src={src}
                  alt={`Gallery thumbnail ${i + 1}`}
                  fill
                  className="object-cover hover:scale-110 transition-transform duration-300"
                  sizes="(min-width: 1024px) 10vw, (min-width: 768px) 12.5vw, (min-width: 640px) 16.6vw, 25vw"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
