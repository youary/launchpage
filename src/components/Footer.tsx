'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer id="contact" className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center mb-4">
              <span className="text-3xl font-bold">fw.</span>
            </Link>
            <p className="text-gray-400 mb-6 max-w-md">
              Professionelle Websites, die überzeugen. Individuell gestaltet, zuverlässig umgesetzt.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Kontakt</h3>
            <div className="space-y-2">
              <a 
                href="mailto:kontakt@florian-kuhlert.de" 
                className="text-gray-400 hover:text-white transition-colors block"
              >
                kontakt@florian-kuhlert.de
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Navigation</h3>
            <div className="space-y-2">
              <button
                onClick={() => {
                  const element = document.getElementById('projects');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-gray-400 hover:text-white transition-colors block text-left"
              >
                Projekte
              </button>
              <button
                onClick={() => {
                  const element = document.getElementById('packages');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-gray-400 hover:text-white transition-colors block text-left"
              >
                Pakete
              </button>
              <button
                onClick={() => {
                  const element = document.getElementById('faqs');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-gray-400 hover:text-white transition-colors block text-left"
              >
                FAQs
              </button>
            </div>
          </div>
        </div>

        {/* Legal Links */}
        <div className="border-t border-gray-800 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex flex-wrap gap-6 mb-4 md:mb-0">
            <Link href="/datenschutz" className="text-gray-400 hover:text-white transition-colors text-sm">
              Datenschutzerklärung
            </Link>
            <Link href="/agb" className="text-gray-400 hover:text-white transition-colors text-sm">
              Allgemeine Geschäftsbedingungen (AGB)
            </Link>
            <Link href="/widerruf" className="text-gray-400 hover:text-white transition-colors text-sm">
              Widerrufsbelehrung
            </Link>
            <Link href="/impressum" className="text-gray-400 hover:text-white transition-colors text-sm">
              Impressum
            </Link>
          </div>
          <p className="text-gray-400 text-sm">
            © 2024 Launchpage. Alle Rechte vorbehalten.
          </p>
        </div>

        {/* Contact Form */}
        <div className="mt-16 bg-gray-800 rounded-2xl p-8">
          <h3 className="text-2xl font-bold mb-6 text-center">Schreib mir :)</h3>
          <p className="text-gray-400 text-center mb-8">
            Wenn du Fragen oder andere Design-Auftragswünsche hast, kannst du mir gerne eine Nachricht senden!
          </p>
          
          <form className="max-w-2xl mx-auto space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <input
                  type="text"
                  placeholder="Name"
                  className="w-full px-4 py-3 bg-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full px-4 py-3 bg-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            
            <div>
              <textarea
                rows={5}
                placeholder="Message"
                className="w-full px-4 py-3 bg-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>
            </div>
            
            <div className="flex items-start">
              <input
                type="checkbox"
                id="privacy"
                className="mt-1 mr-3 w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500"
              />
              <label htmlFor="privacy" className="text-sm text-gray-400">
                Ich stimme zu, dass meine Angaben aus dem Formular zur Beantwortung meiner Anfrage verarbeitet werden.
                Weitere Informationen findest du in der{' '}
                <Link href="/datenschutz" className="text-blue-400 hover:text-blue-300">
                  Datenschutzerklärung.
                </Link>
              </label>
            </div>
            
            <div className="text-center">
              <button
                type="submit"
                className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-full hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
              >
                Abschicken
              </button>
            </div>
          </form>
        </div>
      </div>
    </footer>
  );
} 