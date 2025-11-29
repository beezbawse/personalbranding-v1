import React from 'react';
import { AlertCircle, ArrowRight, CheckCircle2 } from 'lucide-react';

export const ProblemSolution: React.FC = () => {
  return (
    <section id="problem" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Are You Stuck on the Wrong Side of the Bridge?</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">Most entrepreneurs in Brantford accept tech frustration as "part of the job." It doesn't have to be.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-center">
          
          {/* The Pain (Chaos) */}
          <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
            <div className="absolute top-0 left-0 w-2 h-full bg-red-400"></div>
            <div className="mb-6 bg-red-100 w-12 h-12 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
            <h3 className="text-xl font-bold text-primary mb-4">The Chaos Zone</h3>
            <ul className="space-y-3">
              {[
                "Constant printer/network outages",
                "Fear of ransomware attacks",
                "Slow computers killing productivity",
                "No documented passwords"
              ].map((item, i) => (
                <li key={i} className="flex items-start text-slate-600">
                  <span className="mr-2 text-red-400">•</span> {item}
                </li>
              ))}
            </ul>
          </div>

          {/* The Bridge (Visual) */}
          <div className="flex flex-col items-center justify-center text-center space-y-4 py-8 md:py-0">
             <div className="w-full h-1 bg-slate-200 relative">
               <div className="absolute inset-0 bg-secondary w-1/2 animate-[pulse_3s_infinite]"></div>
             </div>
             <div className="bg-white p-4 rounded-full shadow-xl border-4 border-slate-50 z-10">
               <ArrowRight className="w-8 h-8 text-secondary" />
             </div>
             <div>
               <p className="font-bold text-primary text-lg">The Bridge</p>
               <p className="text-sm text-slate-500">Documented Processes & Systems</p>
             </div>
          </div>

          {/* The Promise (Expansion) */}
          <div className="bg-emerald-50 p-8 rounded-2xl border border-emerald-100 shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
            <div className="absolute top-0 left-0 w-2 h-full bg-secondary"></div>
            <div className="mb-6 bg-emerald-100 w-12 h-12 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-secondary" />
            </div>
            <h3 className="text-xl font-bold text-primary mb-4">Confident Expansion</h3>
            <ul className="space-y-3">
              {[
                "Systems that scale with you",
                "Automated, verified backups",
                "99.9% Uptime guaranteed",
                "Predictable IT budget"
              ].map((item, i) => (
                <li key={i} className="flex items-start text-slate-700">
                  <CheckCircle2 className="w-4 h-4 mr-2 text-secondary mt-1" /> {item}
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};