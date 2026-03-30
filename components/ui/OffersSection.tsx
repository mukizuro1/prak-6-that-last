// components/OffersSection.tsx
export function OffersSection() {
  const offers = [
    { title: 'Скидка 20% на первый заказ', description: 'Для новых клиентов', bg: 'bg-red-100' },
    { title: 'Бесплатная доставка', description: 'При заказе от 1500 ₽', bg: 'bg-yellow-100' },
    { title: 'Комбо обед', description: 'Пицца + напиток = 499 ₽', bg: 'bg-green-100' },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {offers.map((offer, i) => (
          <div key={i} className={`${offer.bg} rounded-2xl p-6 text-center hover:shadow-lg transition cursor-pointer`}>
            <h3 className="font-bold text-lg">{offer.title}</h3>
            <p className="text-gray-600 mt-1">{offer.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}