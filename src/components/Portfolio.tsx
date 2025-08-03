'use client';

import Image from 'next/image';

export default function Portfolio() {
  const projects = [
    {
      name: "Deux Elles",
      url: "deux-elles.co.uk",
      image: "/api/placeholder/400/300",
      description: "Modern business website with clean design"
    },
    {
      name: "JL Counselling", 
      url: "jlcounselling.co.uk",
      image: "/api/placeholder/400/300",
      description: "Professional counseling practice website"
    },
    {
      name: "Elgar Festival",
      url: "elgarfestival.org", 
      image: "/api/placeholder/400/300",
      description: "Classical music festival event site"
    },
    {
      name: "Hugh Nankivell",
      url: "hughnankivell.co.uk",
      image: "/api/placeholder/400/300", 
      description: "Personal portfolio website"
    },
    {
      name: "Makrigialos",
      url: "makrigialos.com",
      image: "/api/placeholder/400/300",
      description: "Travel and tourism website"
    },
    {
      name: "Big Bang Music",
      url: "bigbangmusic.co.uk",
      image: "/api/placeholder/400/300",
      description: "Music production company site"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Projekte
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Eine Auswahl unserer erfolgreich umgesetzten Webdesign-Projekte
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
            >
              {/* Project Image */}
              <div className="relative h-64 bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-4 mx-auto">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold text-white">{project.name}</h3>
                  </div>
                </div>
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button className="bg-white text-gray-900 px-6 py-2 rounded-full font-semibold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    Projekt ansehen
                  </button>
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {project.name}
                </h3>
                <p className="text-gray-600 mb-4 text-sm">
                  {project.description}
                </p>
                <a 
                  href={`https://${project.url}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-700 font-medium text-sm transition-colors"
                >
                  {project.url} →
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Goals Banner */}
        <div className="mt-20 bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-8 overflow-hidden relative">
          <div className="relative z-10">
            <div className="text-center">
              <div className="inline-flex items-center space-x-8 text-gray-600 text-sm font-medium overflow-hidden">
                <span className="whitespace-nowrap animate-slide">Vertrauen gewinnen</span>
                <span className="whitespace-nowrap animate-slide">Sichtbarkeit erhöhen</span>
                <span className="whitespace-nowrap animate-slide">Online-Präsenz personalisieren</span>
                <span className="whitespace-nowrap animate-slide">Leads generieren</span>
                <span className="whitespace-nowrap animate-slide">Produkte verkaufen</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
} 