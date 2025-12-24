import { useEffect, useState } from 'react';
import { Hero } from '../components/Hero';
import { Categories } from '../components/Categories';
import { FeaturedProducts } from '../components/FeaturedProducts';
import { StoreInfo } from '../components/StoreInfo';
import { Footer } from '../components/Footer';
import { supabase } from '../lib/supabase';
import { Product } from '../lib/database.types';
import { LayoutDashboard } from 'lucide-react';

interface LandingPageProps {
  onNavigateToDashboard: () => void;
}

export function LandingPage({ onNavigateToDashboard }: LandingPageProps) {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFeaturedProducts();
  }, []);

  const loadFeaturedProducts = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('featured', true)
        .eq('is_available', true)
        .order('created_at', { ascending: false })
        .limit(8);

      if (error) throw error;
      setFeaturedProducts(data || []);
    } catch (error) {
      console.error('Error loading products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleShopNow = () => {
    const productsSection = document.getElementById('products');
    productsSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
      <button
        onClick={onNavigateToDashboard}
        className="fixed top-4 right-4 z-50 bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors shadow-lg flex items-center gap-2"
      >
        <LayoutDashboard size={20} />
        Dashboard
      </button>

      <Hero onShopNow={handleShopNow} />
      <Categories />

      <div id="products">
        {loading ? (
          <div className="py-16 text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
          </div>
        ) : (
          <FeaturedProducts products={featuredProducts} />
        )}
      </div>

      <StoreInfo />
      <Footer />
    </div>
  );
}
