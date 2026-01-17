import { useApp } from '../hooks/useApp';
import { ADMIN_CONTACT } from '../constants';

const CartSidebar = () => {
  const { 
    showCart, 
    setShowCart, 
    cart, 
    cartTotal, 
    removeFromCart, 
    updateCartQuantity, 
    clearCart, 
    setCurrentPage, 
    user,
    trackWhatsAppClick,
    t,
    formatPrice
  } = useApp();

  const sendOrderToWhatsApp = () => {
    // Track WhatsApp click
    if (trackWhatsAppClick) {
      trackWhatsAppClick();
    }
    if (cart.length === 0) return;

    let message = `*NOUVELLE COMMANDE PC GAMER SHOP*%0A%0A`;
    message += `*Client:* ${user?.name || user?.email || 'Client'}%0A%0A`;
    message += `*Produits:*%0A`;

    cart.forEach((item, index) => {
      message += `${index + 1}. ${item.title}%0A`;
      message += `   • Quantité: ${item.quantity}%0A`;
      message += `   • Prix unitaire: ${item.price.toLocaleString()} MAD%0A`;
      message += `   • Sous-total: ${(item.price * item.quantity).toLocaleString()} MAD%0A%0A`;
    });

    message += `*TOTAL: ${cartTotal.toLocaleString()} MAD*%0A%0A`;
    message += `Merci de me confirmer la disponibilité et les délais de livraison.`;

    const whatsappUrl = `https://wa.me/${ADMIN_CONTACT.whatsapp.replace('+', '')}?text=${message}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  if (!showCart) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end" onClick={(e) => e.target === e.currentTarget && setShowCart(false)}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
      <div className="relative w-full max-w-md bg-[#0f0f23] h-full overflow-y-auto slide-in shadow-2xl">
        <div className="sticky top-0 bg-[#0f0f23] border-b border-[#00ff88]/20 p-4 flex items-center justify-between">
          <h2 className="font-orbitron text-xl font-bold text-[#00ff88]">{t('cart')}</h2>
          <button onClick={() => setShowCart(false)} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>
        <div className="p-4">
          {cart.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-400">{t('cartEmpty')}</p>
              <button
                onClick={() => { setCurrentPage('products'); setShowCart(false); }}
                className="mt-4 px-6 py-2 cyber-button text-[#0a0a1a] rounded-lg font-bold"
              >
                {t('seeProducts')}
              </button>
            </div>
          ) : (
            <>
              <div className="space-y-4 mb-6">
                {cart.map(item => (
                  <div key={item.id} className="gradient-border rounded-xl p-4">
                    <div className="flex gap-4">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-20 h-20 object-cover rounded-lg"
                        loading="lazy"
                        onError={(e) => { e.target.src = ''; e.target.alt = 'Image non disponible'; e.target.style.background = '#1a1a2e'; }}
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold text-sm mb-1">{item.title}</h3>
                        <p className="text-[#00ff88] font-bold">{formatPrice(item.price)}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-8 rounded-lg bg-[#1a1a2e] hover:bg-[#00ff88]/20 transition-colors flex items-center justify-center"
                          >-</button>
                          <span className="w-8 text-center font-bold">{item.quantity}</span>
                          <button
                            onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-8 rounded-lg bg-[#1a1a2e] hover:bg-[#00ff88]/20 transition-colors flex items-center justify-center"
                          >+</button>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="ml-auto p-2 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors"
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
              <div className="border-t border-[#00ff88]/20 pt-4">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-gray-400">{t('total')}</span>
                  <span className="font-orbitron text-2xl font-bold text-[#00ff88]">{formatPrice(cartTotal)}</span>
                </div>
                <button
                  onClick={sendOrderToWhatsApp}
                  className="w-full py-3 cyber-button text-[#0a0a1a] rounded-xl font-bold text-lg flex items-center justify-center gap-2"
                >
                  {t('orderViaWhatsApp')}
                </button>
                <button
                  onClick={clearCart}
                  className="w-full mt-2 py-2 bg-red-500/20 text-red-400 rounded-xl hover:bg-red-500/30 transition-colors font-medium"
                >
                  {t('emptyCart')}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartSidebar;

