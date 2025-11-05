import React from 'react';
import { Menu, Phone } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Mobile menu button */}
          <button className="md:hidden p-2">
            <Menu className="w-6 h-6" />
          </button>
          
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <img src="/images/logo.png" alt="Запорізька обленерго" className="h-10 w-auto" />
            </div>
          </div>
          
          {/* Contact info */}
          <div className="hidden md:flex items-center space-x-6">
            <div className="flex items-center space-x-2 text-sm">
              <Phone className="w-4 h-4 text-brand-blue" />
              <span className="text-brand-blue">Передати показ</span>
              <span className="font-semibold">0-800-304-502</span>
              <span className="text-gray-600">call-center</span>
            </div>
            
            {/* Additional icons */}
            <div className="flex items-center space-x-2">
              <img src="/images/icon1.png" alt="Icon 1" className="h-8 w-8" />
              <img src="/images/icon2.png" alt="Icon 2" className="h-8 w-8" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;