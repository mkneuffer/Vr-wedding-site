import React from 'react';

export const Testimonial: React.FC = () => {
  return (
    <section className="py-24 bg-white border-t border-stone-100">
      <div className="max-w-4xl mx-auto px-6 text-center animate-fade-in-up">
        <div className="font-serif text-5xl text-stone-200 mb-8">"</div>
        <p className="font-serif text-2xl md:text-3xl text-stone-800 leading-relaxed mb-8">
          Putting on the headset was overwhelming in the best way. I felt like I was back at the altar. I could see my grandmother smiling in the front row—something I missed on the day.
        </p>
        <div className="font-sans text-xs tracking-widest uppercase text-stone-500">
          — Elena & Marcus, Married 2023
        </div>
      </div>
    </section>
  );
};