import React from 'react';
import { Calendar, Clock } from 'lucide-react';

const MainContent = () => {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left column - Latest News */}
        <div className="lg:col-span-2">
          <div className="mb-6">
            <div className="flex items-center text-sm text-gray-500 mb-2">
              <Calendar className="w-4 h-4 mr-1" />
              ОСТАННІ НОВИНИ
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              06 ЛИСТОПАДА ПО ЗАПОРІЗЬКІЙ ОБЛАСТІ ДІЯТИМУТЬ ГТВ
            </h2>
            <div className="flex items-center text-sm text-gray-500 mb-4">
              <Calendar className="w-4 h-4 mr-1" />
              5 листопада 2023
            </div>
            <div className="prose max-w-none text-gray-700">
              <p className="mb-4">
                Відповідно до команди НЕК «Укренерго», з метою стабілізації ситуації в ОЕС України 
                енергосистемі, 06 листопада по Запорізькій області будуть застосовані графіки погодинних 
                відключень (ГПВ). Орієнтовно вимкнуться споживачі 1-ї, 2-ї та 3-ї черги з 08:00 до 10:00 - 
                1,2 черга; з 20:00 до 22:00 - 1,2 черга; з 16:00 до 20:00 - 3 черга.
              </p>
              <p className="mb-4">
                Графік вимкнення електропостачання по чергам (підгрупам) із урахуванням часу на 
                перемикання:
              </p>
              <ul className="list-disc pl-6 space-y-1 text-sm">
                <li>1.1: 19:00 - 20:30</li>
                <li>1.2: 19:00 - 22:30</li>
                <li>2.1: 15:30 - 19:00</li>
                <li>2.2: 15:30 - 19:00</li>
                <li>3.1: 15:30 - 19:00</li>
                <li>3.2: 15:30 - 19:00</li>
                <li>4.1 - не вимикається</li>
                <li>4.2: 08:30 - 10:30</li>
                <li>5.1: 19:00 - 22:30</li>
                <li>5.2: 19:00 - 22:30</li>
                <li>6.1: 13:30 - 15:30</li>
                <li>6.2: 13:30 - 15:30</li>
              </ul>
              <p className="mt-4 text-sm">
                Також з 08:00 до 22:00 діятимуть графіки обмеження потужності (ГОП) в повному обсязі (5 черг).
              </p>
            </div>
          </div>
          
          {/* Schedule graphic */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <img src="/images/schedule-graphic.jpg" alt="Діяти графік погодинних відключень" className="w-full h-auto" />
          </div>
        </div>
        
        {/* Right column - Current News */}
        <div className="lg:col-span-1">
          <div className="mb-6">
            <div className="flex items-center text-sm text-gray-500 mb-4">
              <Clock className="w-4 h-4 mr-1" />
              АКТУАЛЬНІ НОВИНИ
            </div>
            
            <div className="space-y-6">
              <article className="border-b border-gray-200 pb-4">
                <h3 className="font-semibold text-gray-900 mb-2">
                  Реєстр електропостачальників
                </h3>
                <p className="text-sm text-gray-600 mb-2">
                  Реєстр електропостачальників, які приєдналися до умов публічного договору 
                  електропостачальника про надання послуг з розподілу електроенергії...
                </p>
                <a href="#" className="text-brand-blue text-sm hover:underline">Читати далі</a>
              </article>
              
              <article className="border-b border-gray-200 pb-4">
                <h3 className="font-semibold text-gray-900 mb-2">
                  Перелік типів лічильників, рекомендованих до встановлення ПАТ «Запоріжжяобленерго», 
                  та їх технічні характеристики
                </h3>
                <p className="text-sm text-gray-600 mb-2">
                  У відповідності до вимог Кодексу комерційного обліку електричної енергії, 
                  затвердженого Постановою НКРЕКП від 14.03.2018 № 311...
                </p>
                <a href="#" className="text-brand-blue text-sm hover:underline">Читати далі</a>
              </article>
              
              <article className="border-b border-gray-200 pb-4">
                <h3 className="font-semibold text-gray-900 mb-2">
                  До уваги споживачів за об'єктами, розташованими на території, де ведуться бойові дії, 
                  або тимчасово окупованих російською федерацією
                </h3>
                <p className="text-sm text-gray-600 mb-2">
                  3.24.02.2022 групи України здійснюється військова агресія російської федерації, 
                  у зв'язку з чим з 24.02.2022 Україна...
                </p>
                <a href="#" className="text-brand-blue text-sm hover:underline">Читати далі</a>
              </article>
              
              <article>
                <h3 className="font-semibold text-gray-900 mb-2">
                  ПАТ «Запоріжжяобленерго» інформує щодо розгляду звернень (листів) споживачів 
                  (заявників) з метою врегулювання договірних відносин в період дії правового 
                  режиму воєнного стану
                </h3>
                <p className="text-sm text-gray-600 mb-2">
                  3.24.02.2022 групи України здійснюється військова агресія російської федерації, 
                  у зв'язку з чим з 24.02.2022 Україна...
                </p>
                <a href="#" className="text-brand-blue text-sm hover:underline">Читати далі</a>
              </article>
            </div>
          </div>
          
          <div className="text-center">
            <button className="bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded text-sm text-gray-700">
              Переглянути всі новини
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default MainContent;