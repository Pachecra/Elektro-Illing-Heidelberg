import React from 'react';
import { Zap, MapPin, Phone, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark text-gray-400 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-brand-accent p-1.5 rounded-sm">
                <Zap className="h-5 w-5 text-white" />
              </div>
              <span className="text-white font-serif font-bold text-lg">ELEKTRO ILLING</span>
            </div>
            <p className="text-sm leading-relaxed mb-4">
              Ihr Partner für Elektroinstallationen in Heidelberg und der Rhein-Neckar-Region.
              Meisterbetrieb seit 1969.
            </p>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Kontakt</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-brand-accent" />
                <span>Ingrimstraße 32<br/>69117 Heidelberg (Altstadt)</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand-accent" />
                <a href="tel:+496221165551" className="hover:text-white transition-colors">06221 / 16 55 51</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-brand-accent" />
                <a href="mailto:mail@elektro-illing.de" className="hover:text-white transition-colors">mail@elektro-illing.de</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Leistungen</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Smart Home (KNX)</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Altbau-Sanierung</a></li>
              <li><a href="#" className="hover:text-white transition-colors">E-Mobilität</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Beleuchtungskonzepte</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Rechtliches</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Impressum</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Datenschutz</a></li>
              <li><a href="#" className="hover:text-white transition-colors">AGB</a></li>
            </ul>
          </div>

        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-xs">
          <p>&copy; {new Date().getFullYear()} Elektro Illing (Inhaber Martin Illing). Alle Rechte vorbehalten. Designed for Excellence.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;