import { useEffect, useState } from 'react';
import { Home, Plus, BarChart3 } from 'lucide-react';
import { OverviewCards } from '../components/OverviewCards';
import { ProductTable } from '../components/ProductTable';
import { ProductForm } from '../components/ProductForm';
import { supabase } from '../lib/supabase';
import { Product } from '../lib/database.types';

interface DashboardProps {
  onNavigateToHome: () => void;
}

export function Dashboard({ onNavigateToHome }: DashboardProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [activeTab, setActiveTab] = useState<'products' | 'analytics'>('products');

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setProducts(data || []);
    } catch (error) {
      console.error('Error loading products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveProduct = async (productData: Partial<Product>) => {
    try {
      if (editingProduct) {
        const { error } = await supabase
          .from('products')
          .update(productData)
          .eq('id', editingProduct.id);

        if (error) throw error;
      } else {
        const { error } = await supabase.from('products').insert([productData]);

        if (error) throw error;
      }

      await loadProducts();
      setShowForm(false);
      setEditingProduct(null);
    } catch (error) {
      console.error('Error saving product:', error);
      alert('Error saving product. Please try again.');
    }
  };

  const handleDeleteProduct = async (id: string) => {
    try {
      const { error } = await supabase.from('products').delete().eq('id', id);

      if (error) throw error;
      await loadProducts();
    } catch (error) {
      console.error('Error deleting product:', error);
      alert('Error deleting product. Please try again.');
    }
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleAddNew = () => {
    setEditingProduct(null);
    setShowForm(true);
  };

  const totalProducts = products.length;
  const availableItems = products.filter((p) => p.is_available && p.stock_quantity > 0).length;
  const outOfStockItems = products.filter((p) => p.stock_quantity === 0).length;
  const totalValue = products.reduce((sum, p) => sum + p.price * p.stock_quantity, 0);

  const getCategoryData = () => {
    const categoryMap = new Map<string, number>();
    products.forEach((product) => {
      const count = categoryMap.get(product.category) || 0;
      categoryMap.set(product.category, count + 1);
    });
    return Array.from(categoryMap.entries()).map(([name, value]) => ({ name, value }));
  };

  const getLowStockProducts = () => {
    return products.filter((p) => p.stock_quantity > 0 && p.stock_quantity < 20);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-red-600 text-white px-4 py-2 rounded-lg">
                <h1 className="text-xl font-bold">ShopRite</h1>
              </div>
              <h2 className="text-2xl font-bold text-gray-800">Admin Dashboard</h2>
            </div>

            <button
              onClick={onNavigateToHome}
              className="flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors"
            >
              <Home size={20} />
              Back to Store
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <OverviewCards
          totalProducts={totalProducts}
          availableItems={availableItems}
          outOfStockItems={outOfStockItems}
          totalValue={totalValue}
        />

        <div className="bg-white rounded-xl shadow-md mb-8">
          <div className="border-b">
            <div className="flex">
              <button
                onClick={() => setActiveTab('products')}
                className={`px-6 py-4 font-semibold transition-colors ${
                  activeTab === 'products'
                    ? 'border-b-2 border-red-600 text-red-600'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                Product Management
              </button>
              <button
                onClick={() => setActiveTab('analytics')}
                className={`px-6 py-4 font-semibold transition-colors flex items-center gap-2 ${
                  activeTab === 'analytics'
                    ? 'border-b-2 border-red-600 text-red-600'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                <BarChart3 size={20} />
                Analytics
              </button>
            </div>
          </div>
        </div>

        {activeTab === 'products' && (
          <>
            <div className="mb-6 flex justify-between items-center">
              <h3 className="text-xl font-bold text-gray-800">All Products ({totalProducts})</h3>
              <button
                onClick={handleAddNew}
                className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors flex items-center gap-2"
              >
                <Plus size={20} />
                Add New Product
              </button>
            </div>

            <ProductTable products={products} onEdit={handleEdit} onDelete={handleDeleteProduct} />
          </>
        )}

        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-6">Products by Category</h3>
              <div className="space-y-4">
                {getCategoryData().map((item) => (
                  <div key={item.name}>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium text-gray-700">{item.name}</span>
                      <span className="font-bold text-gray-900">{item.value} products</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-red-600 h-3 rounded-full transition-all"
                        style={{ width: `${(item.value / totalProducts) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-6">Low Stock Alerts</h3>
              {getLowStockProducts().length > 0 ? (
                <div className="space-y-3">
                  {getLowStockProducts().map((product) => (
                    <div
                      key={product.id}
                      className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg border-l-4 border-yellow-500"
                    >
                      <div className="flex items-center gap-4">
                        <img
                          src={product.image_url}
                          alt={product.name}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                        <div>
                          <p className="font-semibold text-gray-800">{product.name}</p>
                          <p className="text-sm text-gray-600">{product.category}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-yellow-700">
                          {product.stock_quantity} left
                        </p>
                        <p className="text-sm text-gray-600">Restock needed</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-600 text-center py-8">No low stock items</p>
              )}
            </div>
          </div>
        )}
      </main>

      {showForm && (
        <ProductForm
          product={editingProduct}
          onSave={handleSaveProduct}
          onCancel={() => {
            setShowForm(false);
            setEditingProduct(null);
          }}
        />
      )}
    </div>
  );
}
