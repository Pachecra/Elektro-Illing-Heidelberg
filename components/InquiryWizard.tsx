import React, { useState } from 'react';
import { CheckCircle2, Circle, ArrowRight, Home, Wrench, BatteryCharging, Building } from 'lucide-react';
import { ProjectInquiryData } from '../types';

const InquiryWizard: React.FC = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<ProjectInquiryData>({
    serviceType: '',
    propertyType: '',
    timing: '',
    description: '',
    contactName: '',
    contactEmail: '',
    contactPhone: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleOptionSelect = (key: keyof ProjectInquiryData, value: string) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setSubmitted(true);
    }, 1000);
  };

  const ProgressBar = () => (
    <div className="flex items-center justify-center mb-8">
      {[1, 2, 3].map((s) => (
        <div key={s} className="flex items-center">
          <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 ${
            step >= s ? 'border-brand-accent bg-brand-accent text-white' : 'border-gray-300 text-gray-300'
          }`}>
            {step > s ? <CheckCircle2 className="w-5 h-5" /> : s}
          </div>
          {s < 3 && (
            <div className={`w-12 h-1 ${step > s ? 'bg-brand-accent' : 'bg-gray-200'}`}></div>
          )}
        </div>
      ))}
    </div>
  );

  if (submitted) {
    return (
      <section id="inquiry" className="py-24 bg-gray-50">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="bg-white p-12 rounded-2xl shadow-xl border border-gray-100">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">Anfrage erhalten!</h2>
            <p className="text-gray-600 mb-8">
              Vielen Dank für Ihre detaillierten Angaben, {formData.contactName}.<br/>
              Wir prüfen Ihre Projektanfrage und melden uns innerhalb von 24 Stunden bei Ihnen.
            </p>
            <button onClick={() => { setSubmitted(false); setStep(1); }} className="text-brand-accent hover:text-amber-700 font-medium">
              Neue Anfrage stellen
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="inquiry" className="py-24 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <span className="text-brand-accent font-bold tracking-widest text-xs uppercase mb-2 block">Projektanfrage</span>
          <h2 className="text-3xl font-serif font-bold text-brand-primary">
            Starten Sie Ihr Projekt
          </h2>
          <p className="text-gray-500 mt-2">
            Nutzen Sie unseren Anfrage-Assistenten für eine schnelle Bearbeitung.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="p-8">
            <ProgressBar />

            <form onSubmit={handleSubmit}>
              {/* STEP 1: Service Selection */}
              {step === 1 && (
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-gray-900 text-center">Worum geht es bei Ihrem Projekt?</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { id: 'neubau', label: 'Neubau / Smart Home', icon: <Home className="w-6 h-6" /> },
                      { id: 'sanierung', label: 'Altbau-Sanierung', icon: <Building className="w-6 h-6" /> },
                      { id: 'reparatur', label: 'Reparatur / Kundendienst', icon: <Wrench className="w-6 h-6" /> },
                      { id: 'emobility', label: 'E-Mobilität / Wallbox', icon: <BatteryCharging className="w-6 h-6" /> },
                    ].map((option) => (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => { handleOptionSelect('serviceType', option.id); nextStep(); }}
                        className={`p-6 rounded-xl border-2 text-left transition-all flex items-center gap-4 hover:border-brand-accent hover:bg-orange-50 ${
                          formData.serviceType === option.id ? 'border-brand-accent bg-orange-50' : 'border-gray-100'
                        }`}
                      >
                        <div className={`p-3 rounded-full ${formData.serviceType === option.id ? 'bg-brand-accent text-white' : 'bg-gray-100 text-gray-500'}`}>
                          {option.icon}
                        </div>
                        <span className="font-semibold text-gray-700">{option.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 2: Details */}
              {step === 2 && (
                <div className="space-y-6 animate-fadeIn">
                  <h3 className="text-xl font-bold text-gray-900 text-center">Projektdetails</h3>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Zeitrahmen</label>
                    <select 
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-brand-accent focus:border-brand-accent"
                      value={formData.timing}
                      onChange={(e) => handleOptionSelect('timing', e.target.value)}
                    >
                      <option value="">Bitte wählen...</option>
                      <option value="asap">So schnell wie möglich (Notfall)</option>
                      <option value="1month">Innerhalb 1 Monat</option>
                      <option value="3months">In 3-6 Monaten</option>
                      <option value="planning">Noch in Planung</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Beschreibung</label>
                    <textarea 
                      rows={4}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-brand-accent focus:border-brand-accent"
                      placeholder="Beschreiben Sie kurz Ihr Vorhaben..."
                      value={formData.description}
                      onChange={(e) => handleOptionSelect('description', e.target.value)}
                    ></textarea>
                  </div>

                  <div className="flex justify-between pt-4">
                    <button type="button" onClick={prevStep} className="text-gray-500 hover:text-gray-800 font-medium">Zurück</button>
                    <button 
                      type="button" 
                      onClick={nextStep}
                      disabled={!formData.timing}
                      className="bg-brand-primary text-white px-6 py-2 rounded-lg hover:bg-slate-700 disabled:opacity-50"
                    >
                      Weiter
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: Contact */}
              {step === 3 && (
                <div className="space-y-6 animate-fadeIn">
                  <h3 className="text-xl font-bold text-gray-900 text-center">Kontaktdaten</h3>
                  
                  <div className="space-y-4">
                    <input 
                      type="text" 
                      placeholder="Ihr Name"
                      className="w-full p-3 border border-gray-300 rounded-lg"
                      value={formData.contactName}
                      onChange={(e) => handleOptionSelect('contactName', e.target.value)}
                      required
                    />
                    <input 
                      type="email" 
                      placeholder="E-Mail Adresse"
                      className="w-full p-3 border border-gray-300 rounded-lg"
                      value={formData.contactEmail}
                      onChange={(e) => handleOptionSelect('contactEmail', e.target.value)}
                      required
                    />
                    <input 
                      type="tel" 
                      placeholder="Telefonnummer"
                      className="w-full p-3 border border-gray-300 rounded-lg"
                      value={formData.contactPhone}
                      onChange={(e) => handleOptionSelect('contactPhone', e.target.value)}
                      required
                    />
                  </div>

                  <div className="flex justify-between pt-4">
                    <button type="button" onClick={prevStep} className="text-gray-500 hover:text-gray-800 font-medium">Zurück</button>
                    <button 
                      type="submit" 
                      className="bg-brand-accent text-white px-8 py-3 rounded-lg hover:bg-amber-700 font-bold shadow-lg shadow-amber-500/30 flex items-center gap-2"
                    >
                      Anfrage absenden <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InquiryWizard;