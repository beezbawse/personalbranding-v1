import React from 'react';
import { Search, PenTool, BarChart3, Shield } from 'lucide-react';

const steps = [
  {
    icon: Search,
    title: "1. The Deep Dive Audit",
    desc: "We don't guess. We scan your network, interview your team, and find the hidden bottlenecks slowing you down."
  },
  {
    icon: PenTool,
    title: "2. The Blueprint",
    desc: "We design a custom roadmap. No jargon—just a clear plan to secure your data and optimize your workflow."
  },
  {
    icon: Shield,
    title: "3. Implementation",
    desc: "We deploy the fixes. We handle the migration. You keep working while we build the bridge beneath you."
  },
  {
    icon: BarChart3,
    title: "4. Managed Growth",
    desc: "Quarterly reviews and 24/7 monitoring ensure your tech evolves as fast as your business does."
  }
];

export const Process: React.FC = () => {
  return (
    <section id="process" className="py-20 bg-slate-900 text-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Not Just Support. Strategy.</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            We replace "break/fix" panic with a structured, enterprise-grade methodology adapted for SMBs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative group">
              <div className="bg-slate-800 p-8 rounded-xl h-full border border-slate-700 hover:border-secondary transition-colors duration-300">
                <div className="mb-6 bg-slate-900 w-14 h-14 rounded-full flex items-center justify-center border border-slate-700 group-hover:border-secondary group-hover:text-secondary transition-all">
                  <step.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
              </div>
              {/* Connector Line for large screens */}
              {index < 3 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-slate-700 transform -translate-y-1/2 z-10"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};