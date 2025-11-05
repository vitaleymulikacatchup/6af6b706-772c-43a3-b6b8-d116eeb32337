import React from 'react';

const Navigation = () => {
  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center space-x-8 py-4">
          <a href="#" className="text-brand-blue hover:text-blue-700 font-medium text-lg">
            Населенню
          </a>
          <a href="#" className="text-brand-red hover:text-red-700 font-medium text-lg flex items-center">
            <span className="mr-2">📅</span>
            Графіки відключень
          </a>
          <a href="#" className="text-brand-yellow hover:text-yellow-600 font-medium text-lg">
            Підприємствам
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;