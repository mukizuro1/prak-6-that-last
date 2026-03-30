// components/Header.tsx
import { Star, Clock, Phone, User } from 'lucide-react';

export function Header() {
  const navItems = ['Пицца', 'Паста', 'Супы', 'Салаты', 'Напитки', 'Десерты', 'Бакалея', 'Антипасти', 'Акции', 'Комбо', 'Контакты'];
  
  return (
    <header className="bg-white shadow-sm border-b">
      {/* Верхняя строка */}
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Логотип */}
          <div className="flex items-center gap-1">
            <h1 className="text-2xl font-bold text-red-600">FIB</h1>
            <span className="text-sm text-gray-500">pasta bar</span>
          </div>

          {/* Информация о доставке */}
          <div className="flex items-center gap-4 text-sm">
            <span className="text-gray-600">Доставка пасты Москва</span>
            <div className="flex items-center gap-1 bg-green-50 px-2 py-1 rounded-full">
              <Star className="w-4 h-4 fill-green-600 text-green-600" />
              <span className="text-green-600 font-medium">4.8</span>
            </div>
            <div className="flex items-center gap-1 text-gray-600">
              <Clock className="w-4 h-4" />
              <span>от 31 мин</span>
            </div>
          </div>

          {/* Кнопка и телефон */}
          <div className="flex items-center gap-3">
            <button className="text-sm border rounded-md px-3 py-1.5 hover:bg-gray-50 transition flex items-center gap-1">
              <Phone className="w-4 h-4" />
              Заказать звонок
            </button>
            <div className="font-semibold text-lg">8 499 391-84-49</div>
          </div>
        </div>
      </div>

      {/* Нижняя строка с навигацией */}
      <div className="border-t">
        <div className="max-w-7xl mx-auto px-4 py-2">
          <nav className="flex flex-wrap items-center gap-5 text-sm font-medium overflow-x-auto">
            {navItems.map((item) => (
              <a 
                key={item} 
                href="#" 
                className="text-gray-700 hover:text-red-600 whitespace-nowrap transition"
              >
                {item}
              </a>
            ))}
            <button className="ml-auto text-gray-600 hover:text-red-600 flex items-center gap-1">
              <User className="w-4 h-4" />
              Войти
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}