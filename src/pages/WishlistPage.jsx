import { useApp } from '../hooks/useApp';
import ProductCard from '../components/ProductCard';

const WishlistPage = () => {
  const { wishlist, setCurrentPage } = useApp();

  return (
    <div className="min-h-full py-8 px-4 fade-in">
      <div className="max-w-7xl mx-auto">
        <h1 className="font-orbitron text-3xl font-bold mb-8">
          <span className="text-white">Mes </span>
          <span className="text-[#ff6b6b]">Favoris</span>
        </h1>
        {wishlist.length === 0 ? (
          <div className="text-center py-20 gradient-border rounded-3xl">
            <h2 className="text-2xl font-bold mb-4">Aucun favori</h2>
            <p className="text-gray-400 mb-8">Ajoutez des produits à vos favoris en cliquant sur le cœur</p>
            <button
              onClick={() => setCurrentPage('products')}
              className="px-8 py-4 cyber-button text-[#0a0a1a] rounded-xl font-bold text-lg"
            >
              Découvrir les produits
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {wishlist.map(item => <ProductCard key={item.id} product={item} />)}
          </div>
        )}
      </div>
    </div>
  );
};

export default WishlistPage;

