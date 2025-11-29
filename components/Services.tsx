import React from 'react';
import { Check } from 'lucide-react';
import { Button } from './Button';

const tiers = [
  {
    name: "Foundation",
    desc: "Perfect for small teams needing security basics.",
    color: "border-slate-200",
    features: ["Remote Monitoring", "Antivirus Management", "Patch Management", "Email Security", "8x5 Helpdesk"]
  },
  {
    name: "Growth",
    desc: "Our most popular plan for scaling SMBs.",
    color: "border-secondary ring-2 ring-secondary ring-offset-2",
    popular: true,
    features: ["Everything in Foundation", "Unlimited Remote Support", "Microsoft 365 Management", "Disaster Recovery Planning", "Quarterly Strategy Calls"]
  },
  {
    name: "Enterprise",
    desc: "Full comprehensive IT department outsourcing.",
    color: "border-primary",
    features: ["Everything in Growth", "Onsite Support Included", "Vendor Management", "Compliance Reporting", "Dedicated CIO Services"]
  }
];

export const Services: React.FC<{ onBook: () => void }> = ({ onBook }) => {
  return (
    <section id="offer" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Simple, Transparent Partnership</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            No hidden fees. No hourly billing surprises. Just a flat monthly rate for peace of mind.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {tiers.map((tier, idx) => (
            <div key={idx} className={`bg-white rounded-2xl p-8 shadow-sm flex flex-col border ${tier.color} relative`}>
              {tier.popular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-secondary text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-bold text-primary mb-2">{tier.name}</h3>
              <p className="text-slate-500 text-sm mb-6 h-10">{tier.desc}</p>
              
              <div className="flex-1 space-y-4 mb-8">
                {tier.features.map((feat, i) => (
                  <div key={i} className="flex items-start">
                    <Check className="w-5 h-5 text-secondary mr-2 shrink-0" />
                    <span className="text-slate-700 text-sm">{feat}</span>
                  </div>
                ))}
              </div>

              <Button 
                variant={tier.popular ? "cta" : "outline"} 
                fullWidth 
                onClick={onBook}
              >
                Discuss {tier.name}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};