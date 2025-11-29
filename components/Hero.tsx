import React from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { Button } from './Button';

interface HeroProps {
  onOpenScorecard: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenScorecard }) => {
  return (
    <section id="hero" className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 bg-gradient-to-br from-slate-50 to-white"></div>
      <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-100/50 skew-x-12 transform origin-top-right"></div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Content */}
          <div className="flex-1 text-center lg:text-left space-y-8">
            <div className="inline-flex items-center px-4 py-2 bg-blue-50 text-primary rounded-full text-sm font-semibold tracking-wide uppercase">
              <ShieldCheck className="w-4 h-4 mr-2 text-secondary" />
              IT Consulting for Brantford SMBs
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary leading-tight">
              Move from IT Chaos to <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-emerald-800">
                Confident Expansion
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Stop letting tech headaches slow down your business growth. 
              We build the reliable systems bridge that takes you from frustration to scale.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <Button 
                variant="cta" 
                size="lg" 
                onClick={onOpenScorecard}
                className="w-full sm:w-auto shadow-orange-200"
              >
                Take the 10-Question IT Assessment
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <span className="text-sm text-slate-500 font-medium hidden sm:block">
                Takes 2 minutes • Free Result
              </span>
            </div>
          </div>

          {/* Image / Visual */}
          <div className="flex-1 relative">
            <div className="relative z-10 mx-auto w-72 h-72 md:w-96 md:h-96 lg:w-[450px] lg:h-[450px]">
              {/* Abstract decorative circle */}
              <div className="absolute inset-0 bg-primary rounded-full opacity-5 transform translate-x-4 translate-y-4"></div>
              {/* Image Container */}
              <div className="w-full h-full rounded-full overflow-hidden border-8 border-white shadow-2xl relative">
                 <img 
                   src="https://picsum.photos/seed/jasontech/800/800" 
                   alt="Jason K. McEwan" 
                   className="w-full h-full object-cover"
                 />
                 <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6 text-center">
                    <p className="text-white font-bold text-lg">Jason K. McEwan</p>
                    <p className="text-slate-200 text-sm">The Tech Guy for Entrepreneurs</p>
                 </div>
              </div>
              
              {/* Floating Badge */}
              <div className="absolute -bottom-4 -left-4 bg-white p-4 rounded-xl shadow-lg flex items-center gap-3 animate-bounce duration-[3000ms]">
                <div className="bg-emerald-100 p-2 rounded-lg">
                  <ShieldCheck className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <p className="text-sm font-bold text-primary">System Secure</p>
                  <p className="text-xs text-slate-500">100% Uptime</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};