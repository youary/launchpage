'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollState, setScrollState] = useState('top'); // 'top', 'scrolling', 'floating', 'hidden'

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      
      if (scrollY === 0) {
        setScrollState('top');
      } else if (scrollY > 0 && scrollY < 100) {
        setScrollState('scrolling'); // Light gray border state - expanded range
      } else if (scrollY >= 100 && scrollY < 400) {
        setScrollState('floating'); // Full pop-out
      } else if (scrollY >= 400) {
        setScrollState('hidden');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const getHeaderClasses = () => {
    const base = "fixed left-1/2 w-full max-w-7xl bg-gray-50/95 backdrop-blur-sm z-50 rounded-2xl overflow-hidden";
    const fastTransitions = "transition-[top,border,box-shadow,opacity] duration-300 ease-out";
    const slowTransitions = "transition-[top,border,box-shadow,opacity] duration-700 ease-in-out";
    const centering = "transform -translate-x-1/2";
    
    switch (scrollState) {
      case 'top':
        return `${base} ${centering} ${fastTransitions} top-0 border-b border-gray-100`;
      case 'scrolling':
        return `${base} ${fastTransitions} top-0 border-2 border-gray-400 animate-header-pop-out`;
      case 'floating':
        return `${base} ${fastTransitions} top-4 shadow-lg border border-gray-200 animate-header-pop-in`;
      case 'hidden':
        return `${base} ${centering} ${slowTransitions} -top-20 border-b border-gray-100 opacity-0`;
      default:
        return `${base} ${centering} ${fastTransitions} top-0 border-b border-gray-100`;
    }
  };

  return (
    <header className={getHeaderClasses()}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <span className="text-2xl font-bold text-gray-900">fw.</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('projects')}
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              Projekte
            </button>
            <button
              onClick={() => scrollToSection('packages')}
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              Pakete
            </button>
            <button
              onClick={() => scrollToSection('faqs')}
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              FAQs
            </button>
            <Link
              href="/blog"
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              Blog
            </Link>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              Kontakt
            </button>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <button
              onClick={() => scrollToSection('packages')}
              className="bg-gray-800 text-white px-6 py-2 rounded-full hover:bg-gray-700 transition-colors"
            >
              Jetzt buchen
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            <div className="w-6 h-6 flex flex-col justify-center space-y-1">
              <span className={`block h-0.5 w-6 bg-gray-600 transform transition-transform ${isMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
              <span className={`block h-0.5 w-6 bg-gray-600 transition-opacity ${isMenuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`block h-0.5 w-6 bg-gray-600 transform transition-transform ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
            </div>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <div className="flex flex-col space-y-4">
              <button
                onClick={() => scrollToSection('projects')}
                className="text-gray-600 hover:text-gray-900 text-left"
              >
                Projekte
              </button>
              <button
                onClick={() => scrollToSection('packages')}
                className="text-gray-600 hover:text-gray-900 text-left"
              >
                Pakete
              </button>
              <button
                onClick={() => scrollToSection('faqs')}
                className="text-gray-600 hover:text-gray-900 text-left"
              >
                FAQs
              </button>
              <Link
                href="/blog"
                className="text-gray-600 hover:text-gray-900 text-left"
              >
                Blog
              </Link>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-gray-600 hover:text-gray-900 text-left"
              >
                Kontakt
              </button>
              <button
                onClick={() => scrollToSection('packages')}
                className="bg-gray-800 text-white px-6 py-2 rounded-full hover:bg-gray-700 transition-colors mt-4 self-start"
              >
                Jetzt buchen
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
} 