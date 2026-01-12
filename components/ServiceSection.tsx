import React from 'react';
import { Home, BatteryCharging, Lightbulb, ShieldCheck } from 'lucide-react';

const services = [
  {
    icon: <Home className="h-6 w-6" />,
    title: "Smart Home & KNX",
    desc: "Ganzheitliche Gebäudesteuerung für gehobene Ansprüche. Wir vernetzen Licht, Klima und Sicherheit zu einem intelligenten System.",
    features: ["Loxone Gold Partner", "KNX Systemintegration", "Zentrale Steuerung"]
  },
  {
    icon: <Lightbulb className="h-6 w-6" />,
    title: "Altbau-Sanierung",
    desc: "Fachgerechte Erneuerung elektrischer Anlagen in denkmalgeschützten Objekten. Wir bewahren die Substanz und modernisieren die Technik.",
    features: ["Bestandsschutz-Expertise", "Steigleitungs-Erneuerung", "Minimalinvasive Verlegung"]
  },
  {
    icon: <BatteryCharging className="h-6 w-6" />,
    title: "E-Mobilität",
    desc: "Zukunftsfähige Ladeinfrastruktur für Privat und Gewerbe. Von der Wallbox bis zum intelligenten Lastmanagement für Tiefgaragen.",
    features: ["Planung & Installation", "Netzlast-Analyse", "KFW-Förderberatung"]
  },
  {
    icon: <ShieldCheck className="h-6 w-6" />,
    title: "Sicherheitstechnik",
    desc: "Schutz für Werte und Personen. Wir installieren zertifizierte Alarm- und Brandmeldeanlagen sowie Videoüberwachung.",
    features: ["E-Check Prüfung", "Rauchwarnanlagen", "Einbruchschutz"]
  }
];

const ServiceSection: React.FC = () => {
  return (
    <section id="services" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <span className="text-brand-accent font-bold tracking-[0.2em] text-xs uppercase mb-4 block">Kompetenzfelder</span>
            <h2 className="text-4xl font-serif font-medium text-brand-primary leading-tight">
              Präzision in jedem Detail.
            </h2>
          </div>
          <p className="text-gray-500 max-w-md text-sm leading-relaxed pb-2">
            Unser Leistungsspektrum deckt alle Bereiche der modernen Elektrotechnik ab. 
            Wir arbeiten ausschließlich mit Premium-Herstellern und geschultem Fachpersonal.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-l border-gray-100">
          {services.map((service, index) => (
            <div key={index} className="group p-10 bg-white border-r border-b border-gray-100 hover:bg-slate-50 transition-colors duration-500">
              <div className="mb-8 text-brand-primary group-hover:text-brand-accent transition-colors">
                {service.icon}
              </div>
              <h3 className="text-lg font-bold text-brand-primary mb-4 font-serif">{service.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-8 h-20">
                {service.desc}
              </p>
              <ul className="space-y-3">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-xs font-medium text-gray-400 uppercase tracking-wide">
                    <span className="w-1 h-1 bg-brand-accent rounded-full mr-3"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceSection;