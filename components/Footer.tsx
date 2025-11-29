import React from 'react';
import { Linkedin, Mail, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-primary text-slate-400 py-12 border-t border-slate-800">
      <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-2">
          <h4 className="text-white text-xl font-bold mb-4">Jason K. McEwan</h4>
          <p className="mb-4 max-w-sm">The Tech Guy for Entrepreneurs. Helping Brantford SMBs scale with confidence through secure, reliable technology systems.</p>
        </div>
        
        <div>
          <h5 className="text-white font-semibold mb-4">Contact</h5>
          <ul className="space-y-2">
            <li className="flex items-center hover:text-white transition-colors">
              <Mail className="w-4 h-4 mr-2" />
              <a href="mailto:jason@example.com">hello@jasonkmcewan.com</a>
            </li>
            <li className="flex items-center">
              <MapPin className="w-4 h-4 mr-2" />
              Brantford, ON
            </li>
          </ul>
        </div>

        <div>
          <h5 className="text-white font-semibold mb-4">Connect</h5>
          <a href="#" className="inline-flex items-center hover:text-white transition-colors">
            <Linkedin className="w-5 h-5 mr-2" />
            LinkedIn Profile
          </a>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-12 pt-8 border-t border-slate-800 text-center text-sm">
        &copy; {new Date().getFullYear()} Jason K. McEwan. All rights reserved.
      </div>
    </footer>
  );
};