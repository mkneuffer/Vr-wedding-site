import React, { useState, useRef, useEffect } from 'react';
import { Rotate3d, Maximize2 } from 'lucide-react';

export const VRPreview: React.FC = () => {
  const [isHovering, setIsHovering] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  // Auto-pan animation when not hovering
  useEffect(() => {
    let animationFrame: number;
    let position = 0;
    
    const animate = () => {
      if (!isHovering && scrollRef.current) {
        position += 0.5; // Speed
        if (position >= 100) position = 0; // Reset logic roughly
        
        // Use scrollLeft for endless feel (simulated)
        if (scrollRef.current.scrollLeft >= scrollRef.current.scrollWidth / 2) {
            scrollRef.current.scrollLeft = 0;
        } else {
            scrollRef.current.scrollLeft += 1;
        }
      }
      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [isHovering]);

  return (
    <section id="experience" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          <div className="space-y-8 order-2 md:order-1">
            <h2 className="font-serif text-4xl md:text-5xl text-stone-900 leading-tight">
              More Than a Memory.<br />
              <span className="italic text-stone-500">A Time Machine.</span>
            </h2>
            <div className="w-12 h-[1px] bg-stone-900"></div>
            <p className="font-serif text-lg text-stone-600 leading-relaxed">
              Standard video captures a rectangle of reality. Our VR technology captures the entire atmosphere. 
              The nervous glance of the groom, the tear on your mother's cheek, the sunset behind you—all preserved 
              in immersive 8K resolution.
            </p>
            <p className="font-sans text-sm text-stone-500 uppercase tracking-widest">
              Compatible with Apple Vision Pro, Meta Quest, & Mobile
            </p>
            
            <div className="grid grid-cols-2 gap-8 pt-4">
              <div>
                <h3 className="font-serif text-2xl text-stone-900 mb-2">Immersive Audio</h3>
                <p className="text-sm text-stone-600">Spatial ambisonic sound that lets you hear exactly where the laughter came from.</p>
              </div>
              <div>
                <h3 className="font-serif text-2xl text-stone-900 mb-2">8K Clarity</h3>
                <p className="text-sm text-stone-600">Crystal clear resolution ensuring every detail of your dress and decor stands out.</p>
              </div>
            </div>
          </div>

          {/* Interactive "VR" Viewer Mockup */}
          <div 
            className="relative order-1 md:order-2 group cursor-grab active:cursor-grabbing"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
             {/* Frame UI */}
            <div className="absolute inset-0 border-[1px] border-stone-200 z-20 pointer-events-none rounded-sm"></div>
            <div className="absolute top-4 left-4 z-20 bg-white/80 backdrop-blur px-3 py-1 rounded-full flex items-center gap-2 pointer-events-none">
                <Rotate3d className="w-4 h-4 text-stone-800" />
                <span className="text-xs font-sans tracking-widest uppercase text-stone-800">Interactive Preview</span>
            </div>
            
            {/* The Scrolling Image Container */}
            <div 
                ref={scrollRef}
                className="w-full h-[500px] overflow-x-hidden flex rounded-sm shadow-2xl relative"
                style={{ scrollBehavior: 'auto' }}
            >
                {/* We duplicate images to create infinite scroll illusion */}
                <img src="https://picsum.photos/id/193/2000/1000" className="h-full max-w-none w-auto object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt="Castle Wedding" />
                <img src="https://picsum.photos/id/193/2000/1000" className="h-full max-w-none w-auto object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt="Castle Wedding Loop" />
            </div>

            {/* Instruction Overlay */}
            <div className={`absolute inset-0 flex items-center justify-center bg-black/10 transition-opacity duration-500 ${isHovering ? 'opacity-0' : 'opacity-100'}`}>
                 <div className="bg-white/90 p-4 rounded-full shadow-lg">
                    <Maximize2 className="w-6 h-6 text-stone-800 animate-pulse" />
                 </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};