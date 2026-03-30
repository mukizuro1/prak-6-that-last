// components/ProductCard.tsx
import { ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  product: {
    id: number;
    name: string;
    description: string;
    price: number;
    weight: number;
    imageUrl: string;
    isNew?: boolean;
  };
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">
      <div className="relative overflow-hidden">
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          className="w-full h-48 object-cover group-hover:scale-105 transition duration-500"
        />
        {product.isNew && (
          <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
            Новинка
          </span>
        )}
      </div>
      <div className="p-4">
        <h3 className="text-xl font-bold mb-1">{product.name}</h3>
        <p className="text-gray-500 text-sm mb-2 line-clamp-2">{product.description}</p>
        <div className="text-gray-400 text-xs mb-3">{product.weight} г</div>
        <div className="flex justify-between items-center">
          <div>
            <span className="text-2xl font-bold text-red-600">{product.price} ₽</span>
          </div>
          <button className="bg-yellow-400 hover:bg-yellow-500 text-black px-4 py-2 rounded-xl transition flex items-center gap-2">
            <ShoppingCart className="w-4 h-4" />
            В корзину
          </button>
        </div>
      </div>
    </div>
  );
}