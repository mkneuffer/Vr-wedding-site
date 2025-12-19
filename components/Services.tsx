import React from 'react';
import { Check } from 'lucide-react';
import { Button } from './Button';
import { ServicePackage } from '../types';

const PACKAGES: ServicePackage[] = [
  {
    id: 'highlight',
    title: 'The Highlight',
    price: '$2,800',
    description: 'Essential moments captured for a quick, emotional revisit.',
    features: [
      '4 Hours Coverage',
      'Ceremony in 180° VR 3D',
      '3-Minute VR Highlight Reel',
      'Hosted Online Gallery',
      '1 Custom VR Headset'
    ]
  },
  {
    id: 'ceremony',
    title: 'The Vow',
    price: '$4,200',
    description: 'Complete ceremony coverage with extended reception highlights.',
    recommended: true,
    features: [
      '8 Hours Coverage',
      'Full Ceremony in 360° VR',
      'Speeches & First Dance in 360°',
      '5-Minute VR Cinematic Edit',
      '2 Custom VR Headsets',
      'Raw Footage Archive'
    ]
  },
  {
    id: 'full',
    title: 'The Legacy',
    price: '$6,500',
    description: 'The ultimate immersive archive of your entire celebration.',
    features: [
      'Full Day Coverage (12 Hours)',
      'Everything in "The Vow"',
      'Getting Ready & Send-off',
      '15-Minute Feature VR Film',
      'Meta Quest 3 Included',
      'Lifetime Cloud Storage'
    ]
  }
];

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <span className="font-sans text-xs tracking-[0.2em] text-stone-500 uppercase">Investment</span>
          <h2 className="font-serif text-4xl md:text-5xl text-stone-900">Curated Experiences</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {PACKAGES.map((pkg) => (
            <div 
              key={pkg.id} 
              className={`relative bg-white p-8 md:p-10 border transition-all duration-300 hover:shadow-xl ${
                pkg.recommended ? 'border-stone-900 shadow-lg transform md:-translate-y-4' : 'border-stone-200'
              }`}
            >
              {pkg.recommended && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-stone-900 text-white px-4 py-1 text-[10px] uppercase tracking-widest font-sans">
                  Most Popular
                </div>
              )}
              
              <div className="space-y-4 mb-8">
                <h3 className="font-serif text-2xl text-stone-900">{pkg.title}</h3>
                <div className="font-serif text-4xl text-stone-900">{pkg.price}</div>
                <p className="text-stone-500 text-sm leading-relaxed">{pkg.description}</p>
              </div>

              <ul className="space-y-4 mb-10">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-stone-400 mt-1 shrink-0" />
                    <span className="text-stone-700 text-sm font-light">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button 
                className="w-full" 
                variant={pkg.recommended ? 'primary' : 'outline'}
                onClick={() => window.location.href = '#contact'}
              >
                Inquire
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};