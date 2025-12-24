import { ShoppingCart, Tag } from 'lucide-react';
import { Product } from '../lib/database.types';

interface FeaturedProductsProps {
  products: Product[];
}

export function FeaturedProducts({ products }: FeaturedProductsProps) {
  const calculateDiscountedPrice = (price: number, discount: number) => {
    return (price * (1 - discount / 100)).toFixed(2);
  };

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <h3 className="text-3xl font-bold text-gray-800">Featured Products</h3>
          <div className="flex items-center gap-2 text-red-600">
            <Tag size={24} />
            <span className="font-semibold">Weekly Deals</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white border-2 border-gray-200 rounded-xl overflow-hidden hover:shadow-xl transition-all transform hover:scale-105"
            >
              {product.discount_percentage > 0 && (
                <div className="bg-red-600 text-white px-3 py-1 absolute m-3 rounded-full font-bold text-sm flex items-center gap-1">
                  <Tag size={16} />
                  {product.discount_percentage}% OFF
                </div>
              )}

              <div className="h-48 overflow-hidden bg-gray-100">
                <img
                  src={product.image_url}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-4">
                <h4 className="font-bold text-lg mb-2 text-gray-800 line-clamp-1">
                  {product.name}
                </h4>

                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                  {product.description}
                </p>

                <div className="flex items-center justify-between mb-3">
                  <div>
                    {product.discount_percentage > 0 ? (
                      <div>
                        <span className="text-2xl font-bold text-red-600">
                          ${calculateDiscountedPrice(product.price, product.discount_percentage)}
                        </span>
                        <span className="text-sm text-gray-500 line-through ml-2">
                          ${product.price.toFixed(2)}
                        </span>
                      </div>
                    ) : (
                      <span className="text-2xl font-bold text-gray-800">
                        ${product.price.toFixed(2)}
                      </span>
                    )}
                  </div>

                  <span className={`text-sm px-2 py-1 rounded ${
                    product.stock_quantity > 50
                      ? 'bg-green-100 text-green-700'
                      : product.stock_quantity > 0
                      ? 'bg-yellow-100 text-yellow-700'
                      : 'bg-red-100 text-red-700'
                  }`}>
                    {product.stock_quantity > 0 ? 'In Stock' : 'Out of Stock'}
                  </span>
                </div>

                <button
                  disabled={product.stock_quantity === 0}
                  className={`w-full py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all ${
                    product.stock_quantity > 0
                      ? 'bg-red-600 text-white hover:bg-red-700'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  <ShoppingCart size={20} />
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
