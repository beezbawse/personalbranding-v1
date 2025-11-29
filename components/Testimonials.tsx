import React from 'react';
import { Quote } from 'lucide-react';
import { Testimonial } from '../types';

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Sarah Jenkins",
    company: "Brantford Logistics Co.",
    quote: "Before Jason, our server crashed monthly. Since moving to his 'Growth' plan, we haven't had a single hour of downtime in 2 years. It feels like magic, but I know it's just great systems.",
    image: "https://picsum.photos/seed/sarah/150/150"
  },
  {
    name: "Mike Ross",
    company: "Ross & Associates Law",
    quote: "I was worried about a solo consultant vs a big firm. Jason is different. He's more organized than the 50-person agency we fired. He actually cares about our business.",
    image: "https://picsum.photos/seed/mike/150/150"
  },
  {
    name: "Elena Rodriguez",
    company: "GreenLeaf Dental",
    quote: "The onboarding process was seamless. He mapped out everything, fixed security holes we didn't know we had, and now my staff just works without complaining about the computers.",
    image: "https://picsum.photos/seed/elena/150/150"
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section id="credibility" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
         <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Trusted by Brantford's Best</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Don't just take our word for it. Here is what your neighbors are saying.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="bg-slate-50 p-8 rounded-2xl relative">
              <Quote className="absolute top-6 left-6 w-10 h-10 text-slate-200 -z-1" />
              <p className="text-slate-700 italic mb-6 relative z-10">"{t.quote}"</p>
              <div className="flex items-center">
                <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full mr-4 border-2 border-white shadow-sm" />
                <div>
                  <p className="font-bold text-primary text-sm">{t.name}</p>
                  <p className="text-slate-500 text-xs">{t.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};