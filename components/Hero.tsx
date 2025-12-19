import React, { useEffect, useRef } from 'react';
import { Button } from './Button';

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Parallax effect on mouse move
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      
      const x = (clientX / innerWidth - 0.5) * 20; // Move up to 20px
      const y = (clientY / innerHeight - 0.5) * 20;

      container.style.transform = `scale(1.1) translate(${-x}px, ${-y}px)`;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image Layer */}
      <div 
        ref={containerRef}
        className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-100 ease-out"
        style={{
          backgroundImage: 'url("https://picsum.photos/id/1059/1920/1080")', // Wedding/Floral theme
          filter: 'brightness(0.6)'
        }}
      />
      
      {/* Overlay Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto space-y-8 animate-fade-in-up">
        <span className="block text-white/80 font-sans text-sm tracking-[0.3em] uppercase mb-4 border-b border-white/20 pb-4 w-fit mx-auto">
          The Future of Memory
        </span>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white leading-tight">
          Relive Your Vows <br />
          <span className="italic font-light">In 360 Degrees</span>
        </h1>
        <p className="font-serif text-xl md:text-2xl text-white/90 max-w-2xl mx-auto font-light leading-relaxed">
          Not just a video. A return ticket to the most beautiful day of your life. 
          Step back into the moment with our cinematic VR wedding films.
        </p>
        <div className="pt-8 flex flex-col md:flex-row gap-4 justify-center items-center">
          <Button 
            className="border-white text-white hover:bg-white hover:text-stone-900 border" 
            variant="outline" 
            onClick={() => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Discover the Experience
          </Button>
          <Button 
            className="bg-white text-stone-900 hover:bg-stone-200 border-white"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Check Availability
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-[1px] h-16 bg-gradient-to-b from-white to-transparent opacity-50"></div>
      </div>
    </div>
  );
};