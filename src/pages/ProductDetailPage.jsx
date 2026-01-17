import { useApp } from '../hooks/useApp';
import ProductCard from '../components/ProductCard';

const ProductDetailPage = () => {
  const { products, categories, selectedProductId, user, addToCart, wishlist, addToWishlist, removeFromWishlist, setCurrentPage, t, formatPrice } = useApp();
  const product = products.find(p => p.id === selectedProductId);

  if (!product) {
    return (
      <div className="min-h-full flex items-center justify-center fade-in">
        <div className="text-center">
          <p className="text-gray-400 text-xl mb-4">{t('productNotFound') || 'Produit non trouvé'}</p>
          <button
            onClick={() => setCurrentPage('products')}
            className="px-6 py-3 cyber-button text-[#0a0a1a] rounded-xl font-bold"
          >
            {t('backToProducts') || 'Retour aux produits'}
          </button>
        </div>
      </div>
    );
  }

  const isInWishlist = wishlist.some(item => item.id === product.id);
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="min-h-full py-8 px-4 fade-in">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-8">
          <button onClick={() => setCurrentPage('home')} className="hover:text-[#00ff88]">{t('home')}</button>
          <span>/</span>
          <button onClick={() => setCurrentPage('products')} className="hover:text-[#00ff88]">{t('products')}</button>
          <span>/</span>
          <span className="text-[#00ff88]">{product.title}</span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="gradient-border rounded-3xl overflow-hidden">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-96 lg:h-[500px] object-cover"
              loading="lazy"
              onError={(e) => { e.target.src = ''; e.target.alt = 'Image non disponible'; e.target.className = 'w-full h-96 lg:h-[500px] bg-[#1a1a2e] flex items-center justify-center'; }}
            />
          </div>
          {/* Product Info */}
          <div>
            <div className="inline-block px-3 py-1 bg-[#00ff88]/20 text-[#00ff88] rounded-full text-sm font-medium mb-4">
              {categories.find(c => c.id === product.category)?.name || product.category}
            </div>
            <h1 className="font-orbitron text-3xl lg:text-4xl font-bold mb-4">{product.title}</h1>
            <p className="text-gray-400 text-lg mb-6">{product.description}</p>
            <div className="flex items-baseline gap-4 mb-8">
              <span className="font-orbitron text-4xl font-bold text-[#00ff88]">{formatPrice(product.price)}</span>
            </div>
            <div className="flex flex-wrap gap-4 mb-8">
              <button
                onClick={() => addToCart(product)}
                className="flex-1 py-4 cyber-button text-[#0a0a1a] rounded-xl font-bold text-lg flex items-center justify-center gap-2"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
                </svg>
                {t('addToCart')}
              </button>
              <button
                onClick={() => isInWishlist ? removeFromWishlist(product.id) : addToWishlist(product)}
                className={`p-4 rounded-xl ${
                  isInWishlist ? 'bg-[#ff6b6b] text-white' : 'bg-[#1a1a2e] text-gray-300 hover:text-[#ff6b6b]'
                } transition-all`}
              >
                <svg className="w-6 h-6" fill={isInWishlist ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                </svg>
              </button>
            </div>
            {/* Features */}
            <div className="gradient-border rounded-2xl p-6">
              <h3 className="font-bold text-lg mb-4 text-[#00ff88]">Avantages</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-center gap-3">
                  Garantie 2 ans
                </li>
                <li className="flex items-center gap-3">
                  Livraison gratuite au Maroc
                </li>
                <li className="flex items-center gap-3">
                  Support technique 24/7
                </li>
                <li className="flex items-center gap-3">
                  Produit 100% authentique
                </li>
              </ul>
            </div>
          </div>
        </div>
        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="font-orbitron text-2xl font-bold mb-8">
              <span className="text-white">{t('relatedProducts') || 'Produits Similaires'}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetailPage;

