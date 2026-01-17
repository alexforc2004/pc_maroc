import { useApp } from '../hooks/useApp';
import ProductCard from '../components/ProductCard';

const ProductsPage = () => {
  const { products, categories, filteredProducts, selectedCategory, setSelectedCategory, t } = useApp();

  return (
    <div className="min-h-full py-8 px-4 fade-in">
      <div className="max-w-7xl mx-auto">
        <h1 className="font-orbitron text-3xl font-bold mb-8">
          <span className="text-white">{t('products')}</span>
        </h1>
        {/* Filters */}
        <div className="mb-8 flex flex-wrap gap-3">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-xl font-medium transition-all ${
              selectedCategory === 'all' ? 'bg-[#00ff88] text-[#0a0a1a]' : 'bg-[#1a1a2e] text-gray-300 hover:bg-[#00ff88]/20'
            }`}
          >
            {t('all')} ({products.length})
          </button>
              {categories.map(cat => {
            const count = products.filter(p => p.category === cat.id).length;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl font-medium transition-all ${
                  selectedCategory === cat.id ? 'bg-[#00ff88] text-[#0a0a1a]' : 'bg-[#1a1a2e] text-gray-300 hover:bg-[#00ff88]/20'
                }`}
              >
                {cat.name} ({count})
              </button>
            );
          })}
        </div>
        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-400 text-xl">{t('noProductsCategory')}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductsPage;

