import React from 'react';
import { ChevronDown, ShieldCheck, Award, Zap } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-screen min-h-[700px] w-full bg-brand-dark overflow-hidden flex items-center">
      {/* Background Image with sophisticated gradient */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2069&auto=format&fit=crop" 
          alt="Modern Electrical Engineering" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/90 to-brand-dark/40"></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px w-12 bg-brand-accent"></div>
            <span className="text-brand-accent text-sm font-bold uppercase tracking-[0.2em]">Meisterbetrieb seit 1969</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl text-white font-serif font-medium leading-[1.1] mb-8">
            Exzellenz in <br />
            <span className="text-white">Elektronik & Technik.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 mb-10 leading-relaxed max-w-2xl font-light">
            Wir verbinden traditionelles Heidelberger Handwerk mit modernster Gebäudetechnologie. 
            Ihr Partner für anspruchsvolle Wohn- und Gewerbeprojekte.
          </p>

          <div className="flex flex-col sm:flex-row gap-5">
            <a 
              href="#inquiry" 
              className="bg-brand-accent hover:bg-white hover:text-brand-primary text-white px-10 py-4 rounded-sm font-semibold text-center transition-all duration-300 uppercase tracking-wider text-sm"
            >
              Projekt anfragen
            </a>
            <a 
              href="#services" 
              className="border border-white/20 hover:border-white text-white px-10 py-4 rounded-sm font-semibold text-center transition-all duration-300 uppercase tracking-wider text-sm"
            >
              Unsere Leistungen
            </a>
          </div>

          <div className="mt-16 pt-8 border-t border-white/10 flex flex-wrap gap-12 text-gray-400">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-6 w-6 text-brand-accent" />
              <div>
                <p className="text-white font-medium text-sm">E-Check Zertifiziert</p>
                <p className="text-xs">Nach VDE-Normen</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Zap className="h-6 w-6 text-brand-accent" />
              <div>
                <p className="text-white font-medium text-sm">KNX Partner</p>
                <p className="text-xs">Smart Home Certified</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Award className="h-6 w-6 text-brand-accent" />
              <div>
                <p className="text-white font-medium text-sm">Ausbildungsbetrieb</p>
                <p className="text-xs">IHK Rhein-Neckar</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;