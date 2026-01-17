import { useApp } from '../hooks/useApp';

const WishlistSidebar = () => {
  const { 
    showWishlist, 
    setShowWishlist, 
    wishlist, 
    removeFromWishlist, 
    addToCart, 
    setCurrentPage, 
    setSelectedProductId,
    t,
    formatPrice
  } = useApp();

  if (!showWishlist) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end" onClick={(e) => e.target === e.currentTarget && setShowWishlist(false)}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
      <div className="relative w-full max-w-md bg-[#0f0f23] h-full overflow-y-auto slide-in shadow-2xl">
        <div className="sticky top-0 bg-[#0f0f23] border-b border-[#ff6b6b]/20 p-4 flex items-center justify-between">
          <h2 className="font-orbitron text-xl font-bold text-[#ff6b6b]">{t('wishlist')}</h2>
          <button onClick={() => setShowWishlist(false)} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>
        <div className="p-4">
          {wishlist.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-400">{t('wishlistEmpty')}</p>
              <button
                onClick={() => { setCurrentPage('products'); setShowWishlist(false); }}
                className="mt-4 px-6 py-2 cyber-button text-[#0a0a1a] rounded-lg font-bold"
              >
                {t('seeProducts')}
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {wishlist.map(item => (
                <div key={item.id} className="gradient-border rounded-xl p-4 product-card">
                  <div className="flex gap-4">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-20 h-20 object-cover rounded-lg cursor-pointer"
                      loading="lazy"
                      onClick={() => { setSelectedProductId(item.id); setCurrentPage('product'); setShowWishlist(false); }}
                      onError={(e) => { e.target.src = ''; e.target.alt = 'Image non disponible'; e.target.style.background = '#1a1a2e'; }}
                    />
                    <div className="flex-1">
                      <h3
                        className="font-semibold text-sm mb-1 cursor-pointer hover:text-[#00ff88]"
                        onClick={() => { setSelectedProductId(item.id); setCurrentPage('product'); setShowWishlist(false); }}
                      >
                        {item.title}
                      </h3>
                      <p className="text-[#00ff88] font-bold">{formatPrice(item.price)}</p>
                      <div className="flex gap-2 mt-2">
                        <button
                          onClick={() => addToCart(item)}
                          className="flex-1 py-2 bg-[#00ff88]/20 text-[#00ff88] rounded-lg hover:bg-[#00ff88]/30 transition-colors text-sm font-medium"
                        >
                          {t('addToCart')}
                        </button>
                        <button
                          onClick={() => removeFromWishlist(item.id)}
                          className="p-2 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WishlistSidebar;

