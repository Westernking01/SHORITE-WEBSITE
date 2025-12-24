import { Package, CheckCircle, XCircle, DollarSign } from 'lucide-react';

interface OverviewCardsProps {
  totalProducts: number;
  availableItems: number;
  outOfStockItems: number;
  totalValue: number;
}

export function OverviewCards({
  totalProducts,
  availableItems,
  outOfStockItems,
  totalValue,
}: OverviewCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <div className="bg-white rounded-xl p-6 shadow-md border-l-4 border-blue-500">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-sm font-medium mb-1">Total Products</p>
            <p className="text-3xl font-bold text-gray-800">{totalProducts}</p>
          </div>
          <div className="bg-blue-100 p-3 rounded-full">
            <Package className="text-blue-600" size={28} />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-md border-l-4 border-green-500">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-sm font-medium mb-1">Available Items</p>
            <p className="text-3xl font-bold text-gray-800">{availableItems}</p>
          </div>
          <div className="bg-green-100 p-3 rounded-full">
            <CheckCircle className="text-green-600" size={28} />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-md border-l-4 border-red-500">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-sm font-medium mb-1">Out of Stock</p>
            <p className="text-3xl font-bold text-gray-800">{outOfStockItems}</p>
          </div>
          <div className="bg-red-100 p-3 rounded-full">
            <XCircle className="text-red-600" size={28} />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-md border-l-4 border-yellow-500">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-sm font-medium mb-1">Total Value</p>
            <p className="text-3xl font-bold text-gray-800">${totalValue.toFixed(2)}</p>
          </div>
          <div className="bg-yellow-100 p-3 rounded-full">
            <DollarSign className="text-yellow-600" size={28} />
          </div>
        </div>
      </div>
    </div>
  );
}
