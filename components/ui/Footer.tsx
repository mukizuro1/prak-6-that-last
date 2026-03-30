// components/Footer.tsx
import { Phone, Mail, MapPin, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold text-red-500">FIB pasta bar</h3>
            <p className="text-gray-400 mt-2">Доставка пасты Москва</p>
            <div className="flex gap-3 mt-4">
              <span className="text-sm text-gray-400">ВКонтакте</span>
              <span className="text-sm text-gray-400">Telegram</span>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Информация</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition">Калорийность и состав</a></li>
              <li><a href="#" className="hover:text-white transition">Правовая информация</a></li>
              <li><a href="#" className="hover:text-white transition">Мы в соцсетях</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Контакты</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Москва, ул. Проспект Вернадского 86В</li>
              <li className="flex items-center gap-2"><Phone className="w-4 h-4" /> 8 499 391-84-49</li>
              <li className="flex items-center gap-2"><Mail className="w-4 h-4" /> info@fibpasta.ru</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Остались вопросы?</h4>
            <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition w-full">
              Написать нам
            </button>
            <button className="border border-gray-600 text-gray-300 px-4 py-2 rounded-lg hover:bg-gray-800 transition w-full mt-3">
              Заказать звонок
            </button>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-6 text-center text-gray-500 text-sm">
          Все права защищены © 2026
        </div>
      </div>
    </footer>
  );
}