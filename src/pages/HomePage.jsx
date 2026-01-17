import { useApp } from '../hooks/useApp';
import ProductCard from '../components/ProductCard';

const HomePage = () => {
  const { products, categories, setCurrentPage, setSelectedCategory, config, t } = useApp();
  const featuredProducts = products.slice(0, 8);
  const heroWords = config.hero_title.split(' ');
  const lastTwo = heroWords.slice(-2).join(' ');
  const rest = heroWords.slice(0, -2).join(' ');

  return (
    <div className="min-h-full">
      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden grid-pattern">
        <div className="absolute inset-0 bg-gradient-to-br from-[#00ff88]/10 via-transparent to-[#00d4ff]/10"></div>
        <div className="relative max-w-7xl mx-auto text-center">
          <div className="inline-block mb-6 px-4 py-2 bg-[#00ff88]/20 rounded-full">
            <span className="text-[#00ff88] font-semibold">{t('deliveryMorocco') || 'Livraison partout au Maroc'}</span>
          </div>
          <h1 className="font-orbitron text-4xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight">
            <span className="text-white">{t('heroTitle')}</span>
          </h1>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            {t('heroSubtitle')}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => setCurrentPage('products')}
              className="px-8 py-4 cyber-button text-[#0a0a1a] rounded-xl font-bold text-lg"
            >
              {t('seeProducts')}
            </button>
            <button
              onClick={() => { setCurrentPage('products'); setSelectedCategory('gpu'); }}
              className="px-8 py-4 bg-transparent border-2 border-[#00ff88] text-[#00ff88] rounded-xl font-bold text-lg hover:bg-[#00ff88]/10 transition-colors"
            >
              {t('graphicsCards') || 'Cartes Graphiques'}
            </button>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 px-4 bg-[#0f0f23]">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-orbitron text-3xl font-bold text-center mb-12">
            <span className="text-white">{t('ourCategories')}</span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => { setSelectedCategory(cat.id); setCurrentPage('products'); }}
                className="gradient-border rounded-xl p-6 text-center hover:scale-105 transition-all card-glow"
              >
                <span className="font-semibold text-gray-200">{cat.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <h2 className="font-orbitron text-3xl font-bold">
              <span className="text-white">{t('featuredProducts')}</span>
            </h2>
            <button
              onClick={() => setCurrentPage('products')}
              className="px-6 py-2 border border-[#00ff88] text-[#00ff88] rounded-lg hover:bg-[#00ff88]/10 transition-colors font-medium"
            >
              {t('seeAll') || 'Voir tout →'}
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-[#0f0f23]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="gradient-border rounded-2xl p-8 text-center">
              <h3 className="font-bold text-xl mb-2">Livraison Rapide</h3>
              <p className="text-gray-400">Partout au Maroc en 24-48h</p>
            </div>
            <div className="gradient-border rounded-2xl p-8 text-center">
              <h3 className="font-bold text-xl mb-2">Paiement Sécurisé</h3>
              <p className="text-gray-400">Vos transactions sont protégées</p>
            </div>
            <div className="gradient-border rounded-2xl p-8 text-center">
              <h3 className="font-bold text-xl mb-2">Garantie Qualité</h3>
              <p className="text-gray-400">Produits 100% authentiques</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

