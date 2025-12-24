import { ShoppingBasket, Apple, Cake, IceCream, Coffee, Home } from 'lucide-react';

const categories = [
  { name: 'Groceries', icon: ShoppingBasket, color: 'bg-blue-500' },
  { name: 'Fresh Produce', icon: Apple, color: 'bg-green-500' },
  { name: 'Bakery', icon: Cake, color: 'bg-yellow-500' },
  { name: 'Frozen Foods', icon: IceCream, color: 'bg-cyan-500' },
  { name: 'Beverages', icon: Coffee, color: 'bg-orange-500' },
  { name: 'Household Items', icon: Home, color: 'bg-purple-500' },
];

export function Categories() {
  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h3 className="text-3xl font-bold text-center mb-12 text-gray-800">
          Shop by Category
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <div
                key={category.name}
                className="bg-white rounded-xl p-6 text-center hover:shadow-xl transition-all transform hover:scale-105 cursor-pointer"
              >
                <div className={`${category.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <Icon className="text-white" size={32} />
                </div>
                <h4 className="font-semibold text-gray-800">{category.name}</h4>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
