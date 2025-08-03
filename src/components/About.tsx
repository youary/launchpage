'use client';
import Image from 'next/image';


export default function About() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-2xl p-1">
              <div className="relative w-full h-full bg-gray-100 rounded-2xl overflow-hidden flex items-center justify-center">
                <Image
                  src="/profile.jpg"
                  alt="Profile"
                  fill
                  className="object-cover w-full h-full rounded-2xl"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <h3 className="text-4xl font-bold text-gray-900 mb-6">
              hi, wir sind Florian und Youssef :)
            </h3>
            <div className="prose prose-lg text-gray-600 leading-relaxed">
              <p className="mb-6">
                Wir kommen aus Ulm und Nürnberg und gestalten seit 2022 Websites – eine Arbeit, die für uns die perfekte Mischung aus Kreativität und Technik ist. Mit umfangreicher Erfahrung in Next.js, React und modernen Web-Technologien entwickle wir moderne, professionelle und benutzerfreundliche Websites.
              </p>
              <p className="mb-6">
                In unsere Freizeit beschäftige wir uns gern mit neuen Technologien, fotografiere und versuche immer etwas Neues zu lernen. Wir leben in Deutschland und freue mich auf alle neuen Projekte.
              </p>
              <p>
                Unser Ziel ist es, Websites zu erstellen, die nicht nur gut aussehen, sondern auch echte Ergebnisse für dein Business liefern.
              </p>
            </div>

            {/* Skills */}
            <div className="mt-8">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Spezialisierung:</h4>
              <div className="flex flex-wrap gap-3">
                {['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'WordPress', 'SEO', 'UI/UX Design'].map((skill) => (
                  <span 
                    key={skill}
                    className="px-4 py-2 bg-white text-gray-700 rounded-full text-sm font-medium border border-gray-200 hover:border-blue-300 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="mt-8">
              <button
                onClick={() => {
                  const element = document.getElementById('contact');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-full hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
              >
                Lass uns sprechen
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mission Statement */}
        <div className="mt-20 bg-white rounded-2xl p-8 lg:p-12 shadow-lg">
          <div className="text-center max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Unsere Mission</h3>
            <blockquote className="text-xl text-gray-700 leading-relaxed italic">
              "Unsere Mission bei flo webdesings ist einfach: wir erstelle Websites, die für dich arbeiten – damit deine Online-Präsenz dich bestmöglich unterstützt, während du dich auf die wirklich wichtigen Dinge konzentrierst. Dabei achte ich darauf, dass deine Website nicht nur ansprechend aussieht, sondern vor allem benutzerfreundlich ist, echte Ergebnisse liefert und durch effektives SEO sichtbar wird."
            </blockquote>
            
            <div className="mt-8">
              <button className="inline-flex items-center px-6 py-3 text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                Mehr erfahren
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
} 