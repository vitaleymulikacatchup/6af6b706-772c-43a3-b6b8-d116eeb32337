import React from 'react';
import { Phone, Mail, MapPin, ExternalLink } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-700 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Contact Information */}
          <div>
            <h3 className="text-brand-blue text-lg font-semibold mb-4">Контакти</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-2">
                <Phone className="w-4 h-4 mt-1 flex-shrink-0" />
                <div>
                  <p>Телефон: прийом показів (для побутових споживачів): (061)228-51-09, (061)702-05-50,</p>
                  <p>(098)168-01-01; (050)19-91-69; (093)170-28-35</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <div>
                  <p>Адреса: вул. Славгарів, 14, м. Запоріжжя, 69035;</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <Mail className="w-4 h-4 mt-1 flex-shrink-0" />
                <p>e-mail: kanc@zoe.com.ua</p>
              </div>
            </div>
            <div className="mt-4">
              <a href="#" className="text-brand-blue hover:underline text-sm flex items-center">
                <ExternalLink className="w-4 h-4 mr-1" />
                Особистий кабінет замовника послуг комерційного обліку
              </a>
            </div>
          </div>
          
          {/* Mobile Apps and Services */}
          <div>
            <p className="text-sm mb-4">
              Споживачі можуть подати скаргу до АТ "Запоріжжяобленерго" щодо якості послуг 
              через мобільний додаток "Енергетика Онлайн"
            </p>
            
            <div className="flex space-x-4 mb-6">
              <img src="/images/google-play.png" alt="Google Play" className="h-10" />
              <img src="/images/app-store.png" alt="App Store" className="h-10" />
            </div>
            
            <div className="flex space-x-3 mb-6">
              <img src="/images/partner1.png" alt="Partner 1" className="h-8" />
              <img src="/images/partner2.png" alt="Partner 2" className="h-8" />
              <img src="/images/partner3.png" alt="Partner 3" className="h-8" />
              <img src="/images/partner4.png" alt="Partner 4" className="h-8" />
              <img src="/images/partner5.png" alt="Partner 5" className="h-8" />
            </div>
            
            <div className="mb-6">
              <img src="/images/qr-code.png" alt="QR Code" className="h-20" />
            </div>
          </div>
          
          {/* Anti-corruption */}
          <div>
            <h3 className="text-brand-blue text-lg font-semibold mb-4">Антикорупційна діяльність</h3>
            <div className="space-y-3 text-sm">
              <p>Шановні споживачі!</p>
              <p>
                В АТ "Запоріжжяобленерго" працює Лінія довіри з питань запобігання та протидії корупції
              </p>
              <div className="mt-4">
                <p className="text-brand-blue font-semibold">ТЕЛЕФОН: (050) 822-64-26</p>
                <p>
                  <span className="text-brand-blue">E-mail:</span>
                  <a href="mailto:stopcorrupt@zoe.com.ua" className="text-brand-blue hover:underline ml-1">
                    stopcorrupt@zoe.com.ua
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Social Media */}
        <div className="border-t border-gray-600 pt-8 mt-8">
          <div className="text-center">
            <a href="#" className="inline-block bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded text-white font-medium">
              слідкуйте за нами на facebook
            </a>
          </div>
          
          <div className="text-center mt-4">
            <p className="text-sm text-gray-400">Передати покази:</p>
            <div className="flex justify-center mt-2">
              <img src="/images/telegram-icon.png" alt="Telegram" className="h-8" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;