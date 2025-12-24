import { ShoppingCart, Tag } from 'lucide-react';

interface HeroProps {
  onShopNow: () => void;
}

export function Hero({ onShopNow }: HeroProps) {
  return (
    <div className="bg-gradient-to-r from-red-600 to-red-700 text-white py-20 px-4">
      <div className="max-w-7xl mx-auto text-center">
        <div className="flex justify-center mb-6">
          <div className="bg-white text-red-600 px-8 py-4 rounded-lg shadow-lg">
            <h1 className="text-4xl font-bold">ShopRite</h1>
          </div>
        </div>

        <h2 className="text-5xl font-bold mb-6">
          Fresh Food, Everyday Low Prices
        </h2>

        <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
          Your neighborhood supermarket offering quality products, unbeatable prices,
          and exceptional service. Shop fresh produce, bakery items, and everything you need.
        </p>

        <div className="flex gap-4 justify-center flex-wrap">
          <button
            onClick={onShopNow}
            className="bg-white text-red-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg flex items-center gap-2"
          >
            <ShoppingCart size={24} />
            Shop Now
          </button>

          <button
            onClick={onShopNow}
            className="bg-red-800 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-red-900 transition-all transform hover:scale-105 shadow-lg flex items-center gap-2"
          >
            <Tag size={24} />
            View Deals
          </button>
        </div>
      </div>
    </div>
  );
}
