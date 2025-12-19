import React from 'react';
import { Play } from 'lucide-react';

const PROJECTS = [
    { id: 1, couple: "Anna & David", loc: "Tuscany, Italy", img: "https://picsum.photos/id/338/800/1000", type: "Highlight" },
    { id: 2, couple: "Elise & Thomas", loc: "Paris, France", img: "https://picsum.photos/id/342/800/600", type: "Ceremony" },
    { id: 3, couple: "Sarah & James", loc: "Napa Valley, CA", img: "https://picsum.photos/id/334/800/1000", type: "Full Film" },
    { id: 4, couple: "Michael & Jessica", loc: "New York, NY", img: "https://picsum.photos/id/331/800/800", type: "Highlight" },
    { id: 5, couple: "Robert & Emily", loc: "Kyoto, Japan", img: "https://picsum.photos/id/325/800/1000", type: "Highlight" },
    { id: 6, couple: "Olivia & William", loc: "London, UK", img: "https://picsum.photos/id/319/800/600", type: "Ceremony" },
];

export const Portfolio: React.FC = () => {
  return (
    <div className="pt-20">
      <div className="bg-stone-50 py-16 text-center px-6">
        <h1 className="font-serif text-5xl md:text-6xl text-stone-900 mb-6">Our Portfolio</h1>
        <p className="font-serif text-xl text-stone-600 max-w-2xl mx-auto">
          A collection of love stories preserved in time.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Masonry-ish Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
            {PROJECTS.map((project) => (
                <div key={project.id} className="group relative break-inside-avoid cursor-pointer overflow-hidden rounded-sm">
                    <img 
                        src={project.img} 
                        alt={project.couple} 
                        className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                        <div className="w-16 h-16 rounded-full bg-white/90 backdrop-blur flex items-center justify-center transform scale-75 group-hover:scale-100 transition-transform duration-300">
                            <Play className="w-6 h-6 text-stone-900 ml-1" />
                        </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 via-black/50 to-transparent text-white opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <h3 className="font-serif text-2xl">{project.couple}</h3>
                        <div className="flex justify-between items-center mt-2">
                            <span className="font-sans text-xs tracking-widest uppercase text-stone-300">{project.loc}</span>
                            <span className="font-sans text-[10px] border border-white/30 px-2 py-1 uppercase tracking-widest rounded-full">{project.type}</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>

        <div className="mt-24 text-center max-w-2xl mx-auto space-y-6">
            <h3 className="font-serif text-3xl text-stone-900">Want to see a full demo?</h3>
            <p className="text-stone-600">We can ship a demo headset to your home for a 3-day trial period so you can experience the quality firsthand before booking.</p>
            <a href="/contact" className="inline-block border-b border-stone-900 text-stone-900 pb-1 font-sans text-xs tracking-widest uppercase hover:text-stone-600 hover:border-stone-600 transition-colors">Request Demo Kit</a>
        </div>
      </div>
    </div>
  );
};