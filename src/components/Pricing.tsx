'use client';

export default function Pricing() {
  const packages = [
    {
      name: "One-Pager",
      price: "€ 950",
      description: "Die perfekte Lösung für eine klare und überzeugende Online-Präsenz",
      features: [
        "1 längere Seite",
        "1 - 3 Wochen Bearbeitungszeit"
      ],
      popular: false,
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      name: "Basic", 
      price: "€ 1750",
      description: "Eine starke, fokussierte Website, die deine Ziele unterstützt.",
      features: [
        "2 - 7 Seiten",
        "2 - 5 Wochen Bearbeitungszeit"
      ],
      popular: true,
      gradient: "from-purple-500 to-pink-500"
    },
    {
      name: "Groß",
      price: "€ 2750", 
      description: "Mehr Inhalte und Funktionen, um dein Potenzial voll auszuschöpfen.",
      features: [
        "8 - 25 Seiten",
        "1 - 2 Monate Bearbeitungszeit"
      ],
      popular: false,
      gradient: "from-green-500 to-teal-500"
    },
    {
      name: "Enterprise",
      price: "€ 5450",
      description: "Maximale Flexibilität und Anpassung für dein umfangreiches Projekt.",
      features: [
        "25+ Seiten",
        "1 - 3 Monate Bearbeitungszeit"
      ],
      popular: false,
      gradient: "from-orange-500 to-red-500"
    }
  ];

  const includedFeatures = [
    "dein eigenes Kundenportal",
    "unlimitierte Überarbeitungen", 
    "updates jede 24 – 48 Stunden",
    "individuelles Branding",
    "Bildbearbeitung und -optimierung",
    "zeitliche Flexibilität",
    "professionelle Beratung",
    "mobilfreundliche Designs",
    "SEO optimierung",
    "gesetzeskonforme Datenschutzerklärung"
  ];

  return (
    <section id="packages" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Pakete
          </h2>
          <p className="text-xl text-gray-600 mb-12">
            Festpreise für einfache und transparente Preisgestaltung
          </p>

          {/* Included Features */}
          <div className="bg-white rounded-2xl p-8 shadow-lg mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">
              In jedem Paket inbegriffen:
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {includedFeatures.map((feature, index) => (
                <div key={index} className="flex items-center">
                  <svg className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {packages.map((pkg, index) => (
            <div 
              key={index} 
              className={`relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 ${
                pkg.popular ? 'ring-2 ring-purple-500 ring-opacity-50' : ''
              }`}
            >
              {/* Popular Badge */}
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Beliebt
                  </span>
                </div>
              )}

              {/* Package Header */}
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2 tracking-wider">
                  {pkg.name.split('').join(' ')}
                </h3>
                <div className={`text-4xl font-bold bg-gradient-to-r ${pkg.gradient} bg-clip-text text-transparent mb-4`}>
                  {pkg.price}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {pkg.description}
                </p>
              </div>

              {/* Money-back Guarantee */}
              <div className="flex items-center mb-6 p-3 bg-green-50 rounded-lg">
                <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.031 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <span className="text-sm text-green-700">
                  14-Tage Geld-zurück-Garantie – Kein Risiko für dich!
                </span>
              </div>

              {/* Features */}
              <div className="space-y-3 mb-8">
                {pkg.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center">
                    <svg className="w-4 h-4 text-gray-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                    <span className="text-gray-700 text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              {/* More Info Link */}
              <div className="mb-6">
                <a href="#" className="text-gray-500 text-sm hover:text-gray-700 transition-colors">
                  Mehr Infos →
                </a>
              </div>

              {/* CTA Button */}
              <button className={`w-full py-3 px-6 bg-gradient-to-r ${pkg.gradient} text-white font-semibold rounded-full hover:shadow-lg transition-all duration-300 transform hover:scale-105`}>
                {pkg.name === 'Enterprise' ? 'Jetzt Buchen' : 'Projekt starten'}
              </button>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">
            Noch unsicher? Schreib mir kurz, wir stimmen dein Projekt gerne vorher ab
          </p>
          <a 
            href="mailto:kontakt@florian-kuhlert.de" 
            className="text-blue-600 hover:text-blue-700 underline transition-colors"
          >
            kontakt@florian-kuhlert.de
          </a>
        </div>
      </div>
    </section>
  );
} 