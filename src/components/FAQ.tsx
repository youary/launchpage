'use client';

import { useState } from 'react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "Was passiert nach der Buchung?",
      answer: `Nach der Buchung bekommst du:
      • Eine Bestätigung per E-Mail
      • Einen klaren Überblick über das Projekt und die nächsten Schritte im Kundenportal  
      • Den Projektstart zum vereinbarten Termin
      
      Alles läuft bei mir 100 % transparent und strukturiert ab. Und falls du zwischendurch Fragen hast, kannst du dich jederzeit gerne bei mir melden – ich bin für dich da!`
    },
    {
      question: "Gibt es ein Erstgespräch?",
      answer: `Ich arbeite bewusst ohne klassische Erstgespräche oder Verkaufscalls (meistens). Stattdessen bekommst du einen klaren, strukturierten Ablauf: Du wählst dein Paket, füllst ein kurzes Formular aus, und wir legen direkt los.
      
      Alle nötigen Infos hole ich mir im Vorfeld – ganz ohne Smalltalk oder Terminstress. Das spart dir Zeit, vermeidet unnötige Meetings und sorgt dafür, dass du schnell Ergebnisse siehst.
      
      Natürlich können wir bei Bedarf auch ein kurzes Zoom-Meeting machen, um uns kennenzulernen, falls du das bevorzugst.`
    },
    {
      question: "Kann ich mein gebuchtes Paket auch in Raten bezahlen?",
      answer: `Ja – ich weiß, dass größere Investitionen manchmal besser in kleinen Schritten gehen. Deshalb kannst du dein gebuchtes Paket ganz entspannt in Raten bezahlen. So bleibt dein Budget locker und du bekommst trotzdem genau das, was du brauchst.
      
      Schreib mir einfach, dann klären wir gemeinsam die Details und finden die beste Lösung für dich!`
    },
    {
      question: "Habe ich das volle Eigentum an der Website?",
      answer: `Ja.
      
      Jede Website und jedes Design sind einzigartig und zu 100 % deins.`
    },
    {
      question: "Wie funktioniert die 14-Tage-Geld-zurück-Garantie?",
      answer: `Du kannst dein Webdesign-Paket innerhalb von 14 Tagen nach dem Kauf stornieren – ganz ohne Risiko. Solange dein Projekt noch nicht abgeschlossen ist, bekommst du dein Geld vollständig zurück. Schreib mir einfach kurz per E-Mail oder über das Kontaktformular. Die Rückerstattung wird von mir innerhalb von 24 Stunden veranlasst.
      
      Ich möchte, dass du mit einem guten Gefühl buchst – deshalb diese faire Garantie.`
    },
    {
      question: "Was ist Website-Wartung?",
      answer: `Website-Wartung bedeutet, deine Website kontinuierlich auf dem neuesten Stand zu halten, um sicherzustellen, dass sie reibungslos funktioniert und ihre bestmögliche Leistung erbringt.
      
      Dazu gehören unter anderem:
      • Das Hosting der Website
      • Regelmäßige Inhalts- und Software-Updates
      • Überwachung der Performance sowie Sicherheitsanalysen
      • Tägliche Backups und die Möglichkeit, die Website bei Bedarf wiederherzustellen
      • Fehlerbehebungen und die Gewährleistung der Einhaltung aktueller Webstandards
      • Kleine Neugestaltungen, um deine Online-Präsenz modern und aktuell zu halten`
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faqs" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            FAQs
          </h2>
          <p className="text-xl text-gray-600">
            Häufig gestellte Fragen und Antworten
          </p>
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="bg-gray-50 rounded-2xl overflow-hidden transition-all duration-300 hover:bg-gray-100"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-6 text-left flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset"
              >
                <h3 className="text-lg font-semibold text-gray-900 pr-4">
                  {faq.question}
                </h3>
                <div className="flex-shrink-0">
                  <svg 
                    className={`w-6 h-6 text-gray-500 transform transition-transform duration-300 ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M19 9l-7 7-7-7" 
                    />
                  </svg>
                </div>
              </button>
              
              <div className={`px-6 transition-all duration-300 ease-in-out ${
                openIndex === index ? 'pb-6 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
              }`}>
                <div className="text-gray-600 leading-relaxed whitespace-pre-line">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-gray-600 mb-6">
            Weitere Fragen? Schreib mir gerne eine Nachricht!
          </p>
          <button
            onClick={() => {
              const element = document.getElementById('contact');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-full hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
          >
            Kontakt aufnehmen
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
} 