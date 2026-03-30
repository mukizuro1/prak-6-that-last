// components/PromoBanner.tsx
export function PromoBanner() {
  return (
    <div className="bg-gradient-to-r from-red-50 to-yellow-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-3xl font-bold text-red-600">750 р/кг</div>
            <h2 className="text-xl font-bold mt-1">ТОРТЫ ЛЮБОЙ СЛОЖНОСТИ НА ЗАКАЗ</h2>
            <p className="text-gray-600">ОТ НАШЕГО ШЕФ-КОНДИТЕРА</p>
          </div>
          <button className="border-2 border-red-600 text-red-600 px-6 py-2 rounded-full font-medium hover:bg-red-600 hover:text-white transition">
            Все акции
          </button>
        </div>
      </div>
    </div>
  );
}