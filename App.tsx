import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProblemSolution } from './components/ProblemSolution';
import { Process } from './components/Process';
import { Services } from './components/Services';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { ScorecardModal } from './components/ScorecardModal';
import { Button } from './components/Button';
import { SectionId } from './types';

function App() {
  const [isScorecardOpen, setIsScorecardOpen] = useState(false);

  const handleBookConsultation = () => {
    // In a real app, this would link to Calendly or a contact form
    window.location.href = `mailto:jason@example.com?subject=Consultation%20Request`;
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <Header onBook={handleBookConsultation} />
      
      <main>
        <Hero onOpenScorecard={() => setIsScorecardOpen(true)} />
        <ProblemSolution />
        <Process />
        <Testimonials />
        <Services onBook={handleBookConsultation} />
        
        {/* Final CTA Section */}
        <section className="py-24 bg-primary text-center">
           <div className="container mx-auto px-4">
             <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
               Ready to Secure Your Business?
             </h2>
             <p className="text-slate-300 text-lg mb-10 max-w-2xl mx-auto">
               You can keep fighting fires, or you can build a fireproof house. 
               The choice is yours.
             </p>
             <div className="flex flex-col sm:flex-row justify-center gap-4">
               <Button variant="cta" size="lg" onClick={() => setIsScorecardOpen(true)}>
                 Take the Free Assessment
               </Button>
               <Button variant="outline" size="lg" onClick={handleBookConsultation} className="border-white text-white hover:bg-white hover:text-primary">
                 Book 30-Min Strategy Call
               </Button>
             </div>
           </div>
        </section>
      </main>

      <Footer />
      
      <ScorecardModal 
        isOpen={isScorecardOpen} 
        onClose={() => setIsScorecardOpen(false)} 
        onBookConsultation={handleBookConsultation}
      />
    </div>
  );
}

export default App;