'use client';

import AnimatedContent from './AnimatedContent';

export default function Process() {
  const steps = [
    {
      number: '01',
      title: 'Buchen',
      description: 'Das passende Paket finden & das kurze Formular ausfüllen.',
      icon: (
        <svg className="w-12 h-12 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      )
    },
    {
      number: '02',
      title: 'Bearbeiten',
      description: 'Unlimitierte Überarbeitungen anfordern & neue Wünsche umsetzen.',
      icon: (
        <svg className="w-12 h-12 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      )
    },
    {
      number: '03',
      title: 'Veröffentlichen',
      description: 'Zufrieden? Dann können wir deine Website jederzeit veröffentlichen! Schnell. Einfach. Übersichtlich.',
      icon: (
        <svg className="w-12 h-12 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      )
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <AnimatedContent
          distance={100}
          direction="vertical"
          reverse={true}
          duration={0.8}
          ease="power2.out"
          initialOpacity={0}
          animateOpacity
          scale={1}
          threshold={0.7}
          delay={0}
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Webdesign ganz <span className="italic">einfach.</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              In nur drei einfachen Schritten zu deiner neuen Website
            </p>
          </div>
        </AnimatedContent>

        {/* Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <AnimatedContent
              key={index}
              distance={100}
              direction="vertical"
              reverse={true}
              duration={0.8}
              ease="power2.out"
              initialOpacity={0}
              animateOpacity
              scale={1}
              threshold={0.7}
              delay={0.3 + (index * 0.2)}
            >
             <div className="relative">
                {/* Step Connector - appears between ALL adjacent steps */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-1/2 w-full h-px bg-gradient-to-r from-blue-400 via-purple-500 to-blue-400 opacity-60"></div>
                )}

                
                {/* Step Card */}
                <div className="text-center group">
                  {/* Step Number */}
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-200 border border-gray-300 shadow-lg rounded-full mb-6 group-hover:bg-gray-300 transition-colors z-20 relative">
                    <span className="text-2xl font-bold text-gray-700">{step.number}</span>
                  </div>
                  
                  {/* Icon */}
                  <div className="flex justify-center mb-4">
                    {step.icon}
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </AnimatedContent>
          ))}
        </div>

        {/* Bottom CTA */}
        <AnimatedContent
          distance={100}
          direction="vertical"
          reverse={true}
          duration={0.8}
          ease="power2.out"
          initialOpacity={0}
          animateOpacity
          scale={1}
          threshold={0.7}
          delay={1.2}
        >
          <div className="text-center mt-16">
            <p className="text-gray-500 text-lg mb-6">
              So einfach kommst du zu deiner neuen Website
            </p>
            <button 
              onClick={() => {
                const element = document.getElementById('packages');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-full hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Jetzt starten
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
} 