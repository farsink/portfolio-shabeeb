'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navItems = [
    { name: 'About', href: '/#about' },
    { name: 'Gallery', href: '/#gallery' },
    { name: 'Contact', href: '/#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-20 md:px-24 pt-5">
      <div
        className="rounded-lg px-4 sm:px-6 lg:px-4"
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.06)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
        }}
      >
        <nav className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-4">
          <div className="flex justify-between items-center h-15 font-bricolage-grotesque">
            {/* Logo/Brand */}
            <div className="flex-shrink-0">
              <Link
                href="/"
                className="text-md sm:text-lg font-semibold text-white hover:text-gray-300 transition-colors"
              >
                Shabeeb CS
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                {navItems.map(item => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="text-gray-300 hover:text-white px-4 py-2 text-sm font-semibold transition-colors  border-transparent rounded-4xl  hover:bg-[#1e2020]"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <motion.button
                onClick={toggleMenu}
                className="inline-flex font-bricolage-grotesque items-center justify-center font-semibold rounded-md text-white-400 hover:text-white hover:bg-gray-700"
                aria-expanded={isMenuOpen}
                aria-controls="mobile-nav-drawer"
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              >
                <span className="sr-only">Toggle main menu</span>
                {/* Animated label */}
                <span className="relative text-shadow-md text-sm inline-block mr-1 text-left">
                  <AnimatePresence mode="wait" initial={false}>
                    {isMenuOpen ? (
                      <motion.span
                        key="close-label"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                        className="block"
                      >
                        Close
                      </motion.span>
                    ) : (
                      <motion.span
                        key="more-label"
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.18 }}
                        className="block"
                      >
                        More
                      </motion.span>
                    )}
                  </AnimatePresence>
                </span>

                {/* Plus icon that rotates into an X */}
                <motion.svg
                  width="10"
                  height="10"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-gray-300"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  animate={{ rotate: isMenuOpen ? 45 : 0 }}
                  transition={{ duration: 0.2, ease: 'easeInOut' }}
                >
                  <line x1="4" y1="10" x2="16" y2="10" />
                  <line x1="10" y1="4" x2="10" y2="16" />
                </motion.svg>
              </motion.button>
            </div>
          </div>

          {/* Mobile Navigation Drawer (right side) */}
          {isMenuOpen && (
            <div className="md:hidden">
              {/* Click-away overlay */}
              <button
                className="fixed inset-0 z-40 bg-transparent"
                aria-label="Close menu"
                onClick={() => setIsMenuOpen(false)}
              />

              <AnimatePresence initial={false}>
                <motion.div
                  id="mobile-nav-drawer"
                  key="mobile-drawer"
                  className="fixed z-50 right-1 top-16 w-39 font-bricolage-grotesque rounded-3xl p-4 shadow-lg"
                  style={{
                    backgroundColor: '#1e202050',
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                  }}
                  initial={{ opacity: 0, y: -8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.98 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                >
                  <ul className="flex flex-col gap-2">
                    {navItems.map(item => (
                      <li key={item.name}>
                        <Link
                          href={item.href}
                          className="block text-white text-base font-semibold px-4 py-3 rounded-2xl hover:bg-[#1e2020] transition-colors"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
