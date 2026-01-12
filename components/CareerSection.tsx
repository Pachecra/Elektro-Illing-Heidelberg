import React from 'react';
import { Check, ArrowRight } from 'lucide-react';

const CareerSection: React.FC = () => {
  return (
    <section id="career" className="py-32 bg-brand-primary text-white relative overflow-hidden">
      <div className="absolute right-0 top-0 w-1/3 h-full bg-brand-dark/30 skew-x-12 transform translate-x-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          <div>
            <span className="text-brand-accent font-bold tracking-[0.2em] text-xs uppercase mb-6 block">Karriere bei Illing</span>
            <h2 className="text-4xl lg:text-5xl font-serif font-medium mb-8 leading-tight">
              Bereit für den nächsten <br/>
              Karriereschritt?
            </h2>
            <p className="text-lg text-gray-300 mb-10 leading-relaxed font-light">
              Wir suchen Persönlichkeiten, die Handwerk lieben und Technik verstehen. 
              Werden Sie Teil eines Teams, das Tradition und Innovation täglich verbindet.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 mb-12">
              {[
                "Übertarifliche Vergütung",
                "Individuelle Weiterbildung",
                "Modernste Ausstattung (iPad & KFZ)",
                "Regionale Projekte (keine Montage)",
                "Betriebliche Altersvorsorge",
                "30 Tage Urlaub"
              ].map((benefit, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-1.5 h-1.5 bg-brand-accent rounded-full"></div>
                  <span className="text-sm font-medium text-gray-300">{benefit}</span>
                </div>
              ))}
            </div>

            <a href="mailto:mail@elektro-illing.de" className="inline-flex items-center gap-3 text-white border-b border-brand-accent pb-1 hover:text-brand-accent transition-colors">
              <span className="font-medium uppercase tracking-widest text-sm">Jetzt initiativ bewerben</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="relative">
            <div className="relative z-10 bg-white p-1 rounded-sm">
              <img 
                src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2069&auto=format&fit=crop" 
                alt="Modernste Elektrotechnik" 
                className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 w-full h-full border border-white/10 -z-0 hidden lg:block"></div>
            
            <div className="absolute -bottom-6 -right-6 bg-brand-accent p-8 max-w-xs shadow-2xl z-20">
              <p className="text-white font-serif text-lg leading-relaxed mb-4">
                "Qualität entsteht, wenn man stolz auf seine Arbeit ist. Das fördern wir jeden Tag."
              </p>
              <p className="text-white/80 font-bold text-xs uppercase tracking-widest">— Martin Illing, Inhaber</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CareerSection;