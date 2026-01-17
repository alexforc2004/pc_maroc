import { useApp } from '../hooks/useApp';

const ProductCard = ({ product }) => {
  const { categories, user, addToCart, wishlist, addToWishlist, removeFromWishlist, setSelectedProductId, setCurrentPage, formatPrice } = useApp();

  const isInWishlist = wishlist.some(item => item.id === product.id);

  return (
    <div className="gradient-border rounded-2xl overflow-hidden product-card card-glow">
      <div className="relative">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-48 object-cover cursor-pointer"
          loading="lazy"
          onClick={() => { setSelectedProductId(product.id); setCurrentPage('product'); }}
          onError={(e) => { e.target.src = ''; e.target.alt = 'Image non disponible'; e.target.className = 'w-full h-48 bg-[#1a1a2e] flex items-center justify-center'; }}
        />
        <button
          onClick={(e) => {
            e.stopPropagation();
            isInWishlist ? removeFromWishlist(product.id) : addToWishlist(product);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full ${
            isInWishlist ? 'bg-[#ff6b6b] text-white' : 'bg-black/50 text-white hover:bg-[#ff6b6b]'
          } transition-all`}
        >
          <svg className="w-5 h-5" fill={isInWishlist ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
          </svg>
        </button>
        <div className="absolute top-3 left-3">
          <span className="px-2 py-1 bg-[#00ff88]/90 text-[#0a0a1a] text-xs font-bold rounded-full">
            {categories.find(c => c.id === product.category)?.name || product.category}
          </span>
        </div>
      </div>
      <div className="p-4">
        <h3
          className="font-bold text-lg mb-2 cursor-pointer hover:text-[#00ff88] transition-colors line-clamp-1"
          onClick={() => { setSelectedProductId(product.id); setCurrentPage('product'); }}
        >
          {product.title}
        </h3>
        <p className="text-gray-400 text-sm mb-3 line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="font-orbitron text-xl font-bold text-[#00ff88]">{formatPrice(product.price)}</span>
          <button
            onClick={() => addToCart(product)}
            className="p-3 cyber-button rounded-xl text-[#0a0a1a]"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

