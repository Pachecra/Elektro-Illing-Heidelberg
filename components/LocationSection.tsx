import React from 'react';
import { MapPin, Clock, Navigation, Phone, Mail } from 'lucide-react';

const LocationSection: React.FC = () => {
  return (
    <section id="location" className="py-0 bg-slate-50 relative">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
        
        {/* Contact Info Side */}
        <div className="flex flex-col justify-center p-12 lg:p-24 bg-brand-dark text-white">
          <span className="text-brand-accent font-bold tracking-[0.2em] text-xs uppercase mb-6 block">Unser Standort</span>
          <h2 className="text-4xl font-serif font-medium mb-8">
            Im Herzen von Heidelberg.
          </h2>
          <p className="text-gray-400 mb-12 leading-relaxed max-w-md">
            Unser Büro befindet sich zentral in der Altstadt. Von hier aus koordinieren wir Projekte in der gesamten Rhein-Neckar-Region, von Mannheim bis Walldorf.
          </p>

          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-white/5 rounded-sm">
                <MapPin className="w-5 h-5 text-brand-accent" />
              </div>
              <div>
                <h4 className="font-bold text-white mb-1">Anschrift</h4>
                <p className="text-gray-400 text-sm">Ingrimstraße 32<br/>69117 Heidelberg (Altstadt)</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-white/5 rounded-sm">
                <Phone className="w-5 h-5 text-brand-accent" />
              </div>
              <div>
                <h4 className="font-bold text-white mb-1">Kontakt</h4>
                <p className="text-gray-400 text-sm">
                  <a href="tel:+496221165551" className="hover:text-white transition-colors block mb-1">06221 / 16 55 51</a>
                  <a href="mailto:mail@elektro-illing.de" className="hover:text-white transition-colors">mail@elektro-illing.de</a>
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-white/5 rounded-sm">
                <Clock className="w-5 h-5 text-brand-accent" />
              </div>
              <div>
                <h4 className="font-bold text-white mb-1">Öffnungszeiten</h4>
                <p className="text-gray-400 text-sm">Mo - Do: 07:30 - 16:30 Uhr<br/>Fr: 07:30 - 13:00 Uhr</p>
              </div>
            </div>
          </div>

          <div className="mt-12">
            <a 
              href="https://www.google.com/maps/search/?api=1&query=Ingrimstraße+32+69117+Heidelberg" 
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-white hover:text-brand-accent transition-colors"
            >
              Route planen <Navigation className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Interactive Map Side */}
        <div className="relative w-full h-[400px] lg:h-auto bg-gray-200">
           {/* 
             Using query-based embed to pinpoint the specific address in Altstadt.
           */}
          <iframe 
            src="https://maps.google.com/maps?q=Ingrimstra%C3%9Fe+32,+69117+Heidelberg&t=&z=15&ie=UTF8&iwloc=&output=embed"
            width="100%" 
            height="100%" 
            style={{ border: 0, filter: 'grayscale(100%) contrast(1.2) brightness(0.9)' }} 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 w-full h-full"
            title="Elektro Illing Standort"
          ></iframe>
          
          {/* Overlay Card on Map */}
          <div className="absolute bottom-6 left-6 bg-white p-4 shadow-lg max-w-xs hidden sm:block border-l-4 border-brand-accent">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Service Gebiet</p>
            <p className="text-brand-dark font-serif font-bold">Heidelberg & Rhein-Neckar-Kreis</p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default LocationSection;