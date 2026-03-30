// components/DeliverySection.tsx
import { Truck, Clock, Shield } from 'lucide-react';

export function DeliverySection() {
  return (
    <section className="bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center">
            <Truck className="w-12 h-12 text-red-500" />
            <h3 className="font-bold text-lg mt-3">Бесплатная доставка</h3>
            <p className="text-gray-500 text-sm">При заказе от 1500 ₽</p>
          </div>
          <div className="flex flex-col items-center">
            <Clock className="w-12 h-12 text-red-500" />
            <h3 className="font-bold text-lg mt-3">Быстрая доставка</h3>
            <p className="text-gray-500 text-sm">В среднем 31 минута</p>
          </div>
          <div className="flex flex-col items-center">
            <Shield className="w-12 h-12 text-red-500" />
            <h3 className="font-bold text-lg mt-3">Гарантия качества</h3>
            <p className="text-gray-500 text-sm">Свежие продукты</p>
          </div>
        </div>
      </div>
    </section>
  );
}