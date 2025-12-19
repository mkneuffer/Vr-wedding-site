import React from 'react';
import { VRPreview } from '../components/VRPreview';
import { Button } from '../components/Button';
import { Link } from 'react-router-dom';
import { Headset, Play, Heart } from 'lucide-react';

export const Experience: React.FC = () => {
  return (
    <div className="pt-20">
      <div className="bg-stone-50 py-16 text-center px-6">
        <h1 className="font-serif text-5xl md:text-6xl text-stone-900 mb-6">The Experience</h1>
        <p className="font-serif text-xl text-stone-600 max-w-2xl mx-auto">
          Immersive storytelling that transports you back to the feeling, not just the visual.
        </p>
      </div>

      <VRPreview />

      <section className="py-24 bg-stone-900 text-white">
        <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-12 text-center">
                <div className="space-y-4">
                    <div className="flex justify-center">
                        <div className="w-16 h-16 rounded-full bg-stone-800 flex items-center justify-center">
                            <Headset className="w-8 h-8 text-stone-200" />
                        </div>
                    </div>
                    <h3 className="font-serif text-2xl">Custom Hardware</h3>
                    <p className="text-stone-400 leading-relaxed text-sm">Every package includes a pre-loaded VR headset, custom branded with your initials, ready to watch out of the box.</p>
                </div>
                <div className="space-y-4">
                    <div className="flex justify-center">
                        <div className="w-16 h-16 rounded-full bg-stone-800 flex items-center justify-center">
                            <Play className="w-8 h-8 text-stone-200" />
                        </div>
                    </div>
                    <h3 className="font-serif text-2xl">Anywhere Access</h3>
                    <p className="text-stone-400 leading-relaxed text-sm">Secure online cloud hosting allows you to share the immersive link with family members worldwide.</p>
                </div>
                <div className="space-y-4">
                    <div className="flex justify-center">
                        <div className="w-16 h-16 rounded-full bg-stone-800 flex items-center justify-center">
                            <Heart className="w-8 h-8 text-stone-200" />
                        </div>
                    </div>
                    <h3 className="font-serif text-2xl">Emotional Fidelity</h3>
                    <p className="text-stone-400 leading-relaxed text-sm">We focus on audio and proximity. Hearing your vows whispered is far more powerful than just seeing them.</p>
                </div>
            </div>
            
            <div className="mt-16 text-center">
                <Link to="/services">
                    <Button variant="outline" className="border-stone-700 text-white hover:bg-white hover:text-stone-900">View Packages</Button>
                </Link>
            </div>
        </div>
      </section>
    </div>
  );
};