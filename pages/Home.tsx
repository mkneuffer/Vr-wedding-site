import React from 'react';
import { Hero } from '../components/Hero';
import { Testimonial } from '../components/Testimonial';
import { Button } from '../components/Button';
import { Link } from 'react-router-dom';

export const Home: React.FC = () => {
  return (
    <>
      <Hero />
      
      {/* Intro Teaser */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
                <span className="font-sans text-xs tracking-[0.2em] text-stone-500 uppercase">Welcome to Eternity</span>
                <h2 className="font-serif text-4xl md:text-5xl text-stone-900 leading-tight">Capturing the Unseen Moments</h2>
                <p className="font-serif text-lg text-stone-600 leading-relaxed">
                    Your wedding day passes in a blur of emotion. Traditional video captures the events, but VR captures the *presence*. 
                    We are pioneering a new way to preserve your legacy, allowing you to step back into the most important day of your life, anytime.
                </p>
                <div className="pt-4">
                    <Link to="/experience">
                        <Button variant="text" withArrow>Explore the Technology</Button>
                    </Link>
                </div>
            </div>
            <div className="relative">
                <img 
                    src="https://picsum.photos/id/250/600/800" 
                    alt="Couple holding hands" 
                    className="w-full h-auto rounded-sm shadow-xl" 
                />
                <div className="absolute -bottom-6 -left-6 bg-white p-6 shadow-lg hidden md:block max-w-xs">
                    <p className="font-serif italic text-stone-800">"The closest thing to time travel."</p>
                </div>
            </div>
        </div>
      </section>

      {/* Mini Portfolio Preview */}
      <section className="bg-stone-900 py-24 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-12">
            <h2 className="font-serif text-4xl">Recent Love Stories</h2>
            <Link to="/portfolio" className="hidden md:block font-sans text-xs tracking-widest uppercase border-b border-stone-600 pb-1 hover:text-stone-300 transition-colors">View Full Gallery</Link>
          </div>
          
          <div className="grid md:grid-cols-3 gap-4">
             {[10, 11, 13].map((i) => (
               <div key={i} className="group relative aspect-[4/5] overflow-hidden cursor-pointer">
                 <img 
                  src={`https://picsum.photos/id/${i + 310}/800/1000`} 
                  alt="Wedding Couple" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                 />
                 <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <p className="font-serif text-xl">Sarah & James</p>
                    <p className="font-sans text-xs uppercase tracking-widest text-stone-300">Napa Valley, CA</p>
                 </div>
               </div>
             ))}
          </div>
          <div className="mt-8 text-center md:hidden">
            <Link to="/portfolio">
                <Button variant="outline" className="border-stone-700 text-stone-300 hover:bg-stone-800">View All Films</Button>
            </Link>
          </div>
        </div>
      </section>

      <Testimonial />
    </>
  );
};