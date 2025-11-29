import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './Button';
import { SectionId } from '../types';

interface HeaderProps {
  onBook: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onBook }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'The Problem', href: `#${SectionId.PROBLEM}` },
    { label: 'Process', href: `#${SectionId.PROCESS}` },
    { label: 'Services', href: `#${SectionId.OFFER}` },
    { label: 'Results', href: `#${SectionId.CREDIBILITY}` },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-md py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <a href="#" className="font-bold text-xl md:text-2xl text-primary tracking-tight">
          Jason K. McEwan
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map(link => (
            <a 
              key={link.label} 
              href={link.href} 
              className="text-slate-600 hover:text-secondary font-medium text-sm transition-colors"
            >
              {link.label}
            </a>
          ))}
          <Button variant="primary" size="sm" onClick={onBook}>
            Book Consultation
          </Button>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-primary"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t border-slate-100 p-4 flex flex-col space-y-4">
          {navLinks.map(link => (
             <a 
              key={link.label} 
              href={link.href} 
              className="text-slate-800 font-medium py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <Button variant="primary" fullWidth onClick={() => { onBook(); setMobileMenuOpen(false); }}>
            Book Consultation
          </Button>
        </div>
      )}
    </header>
  );
};