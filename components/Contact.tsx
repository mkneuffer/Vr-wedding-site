import React, { useState } from 'react';
import { Button } from './Button';

export const Contact: React.FC = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    date: '',
    venue: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logic to handle submission would go here
    alert("Thank you for your inquiry. We will be in touch shortly.");
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <span className="font-sans text-xs tracking-[0.2em] text-stone-500 uppercase">Availability</span>
          <h2 className="font-serif text-4xl md:text-5xl text-stone-900">Secure Your Date</h2>
          <p className="font-serif text-lg text-stone-500 italic">We accept a limited number of commissions per year.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label htmlFor="name" className="text-xs font-sans tracking-widest uppercase text-stone-500">Full Names</label>
              <input 
                type="text" 
                id="name"
                name="name"
                required
                className="w-full border-b border-stone-300 py-3 focus:outline-none focus:border-stone-900 transition-colors bg-transparent font-serif text-xl"
                placeholder="Romeo & Juliet"
                onChange={handleChange}
                value={formState.name}
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-xs font-sans tracking-widest uppercase text-stone-500">Email Address</label>
              <input 
                type="email" 
                id="email"
                name="email"
                required
                className="w-full border-b border-stone-300 py-3 focus:outline-none focus:border-stone-900 transition-colors bg-transparent font-serif text-xl"
                placeholder="hello@example.com"
                onChange={handleChange}
                value={formState.email}
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label htmlFor="date" className="text-xs font-sans tracking-widest uppercase text-stone-500">Wedding Date</label>
              <input 
                type="date" 
                id="date"
                name="date"
                className="w-full border-b border-stone-300 py-3 focus:outline-none focus:border-stone-900 transition-colors bg-transparent font-serif text-xl text-stone-600"
                onChange={handleChange}
                value={formState.date}
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="venue" className="text-xs font-sans tracking-widest uppercase text-stone-500">Venue / Location</label>
              <input 
                type="text" 
                id="venue"
                name="venue"
                className="w-full border-b border-stone-300 py-3 focus:outline-none focus:border-stone-900 transition-colors bg-transparent font-serif text-xl"
                placeholder="Lake Como, Italy"
                onChange={handleChange}
                value={formState.venue}
              />
            </div>
          </div>

          <div className="space-y-2 pt-4">
            <label htmlFor="message" className="text-xs font-sans tracking-widest uppercase text-stone-500">Tell us about your day</label>
            <textarea 
              id="message"
              name="message"
              rows={4}
              className="w-full border-b border-stone-300 py-3 focus:outline-none focus:border-stone-900 transition-colors bg-transparent font-serif text-xl resize-none"
              placeholder="We are planning a sunset ceremony..."
              onChange={handleChange}
              value={formState.message}
            ></textarea>
          </div>

          <div className="pt-8 flex justify-center">
            <Button type="submit" withArrow className="w-full md:w-auto min-w-[200px]">Send Inquiry</Button>
          </div>
        </form>
      </div>
    </section>
  );
};