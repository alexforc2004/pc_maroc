import { useApp } from '../hooks/useApp';
import SettingsMenu from './SettingsMenu';

const Navigation = () => {
  const { 
    currentPage, 
    setCurrentPage, 
    cartCount, 
    wishlist, 
    user, 
    isAdmin, 
    logout, 
    adminLogout,
    showCart, 
    setShowCart, 
    showWishlist, 
    setShowWishlist, 
    config,
    userProfiles,
    t
  } = useApp();

  const navLinks = [
    { id: 'home', label: t('home'), icon: '' },
    { id: 'products', label: t('products'), icon: '' },
    { id: 'contact', label: t('contact'), icon: '' }
  ];

  if (user && !isAdmin) {
    navLinks.push({ id: 'wishlist', label: t('favorites'), icon: '' });
    navLinks.push({ id: 'profile', label: t('profile'), icon: '' });
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a1a]/95 backdrop-blur-md border-b border-[#00ff88]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentPage('home')}>
            <span className="font-orbitron font-bold text-xl text-[#00ff88] neon-glow hidden sm:block">
              {config.store_name}
            </span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => setCurrentPage(link.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${
                  currentPage === link.id ? 'bg-[#00ff88]/20 text-[#00ff88]' : 'text-gray-300 hover:text-[#00ff88]'
                }`}
              >
                <span className="font-medium">{link.label}</span>
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4">
            {!isAdmin && (
              <>
                <button
                  onClick={() => setShowWishlist(!showWishlist)}
                  className="relative p-2 text-gray-300 hover:text-[#ff6b6b] transition-colors"
                >
                  <svg className="w-6 h-6" fill={showWishlist ? '#ff6b6b' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                  </svg>
                  {wishlist.length > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#ff6b6b] rounded-full text-xs flex items-center justify-center font-bold">
                      {wishlist.length}
                    </span>
                  )}
                </button>
                <button
                  onClick={() => setShowCart(!showCart)}
                  className="relative p-2 text-gray-300 hover:text-[#00ff88] transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
                  </svg>
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#00ff88] text-[#0a0a1a] rounded-full text-xs flex items-center justify-center font-bold">
                      {cartCount}
                    </span>
                  )}
                </button>
              </>
            )}
            <SettingsMenu />
            {isAdmin && (
              <div className="flex items-center gap-2">
                <span className="px-2 py-1 bg-[#ff6b6b]/20 text-[#ff6b6b] text-xs rounded-full font-bold">ADMIN</span>
                <button
                  onClick={adminLogout}
                  className="px-3 py-1.5 bg-[#ff6b6b]/20 text-[#ff6b6b] rounded-lg hover:bg-[#ff6b6b]/30 transition-colors text-xs font-medium"
                >
                  {t('exitAdmin')}
                </button>
              </div>
            )}
            {user ? (
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setCurrentPage('profile')}
                  className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-[#00ff88]/30 bg-[#1a1a2e] flex items-center justify-center hover:border-[#00ff88] transition-colors"
                >
                  {userProfiles?.[user.email]?.profilePicture ? (
                    <img
                      src={userProfiles[user.email].profilePicture}
                      alt={user.name || user.email}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-lg font-bold text-[#00ff88]">
                      {(user.name || user.email || 'U').charAt(0).toUpperCase()}
                    </div>
                  )}
                </button>
                <span className="text-sm text-gray-400 hidden sm:block">{user.name || user.email}</span>
                <button
                  onClick={logout}
                  className="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors text-sm font-medium"
                >
                  {t('logout')}
                </button>
              </div>
            ) : !isAdmin ? (
              <button
                onClick={() => setCurrentPage('login')}
                className="px-4 py-2 cyber-button text-[#0a0a1a] rounded-lg font-bold text-sm"
              >
                {t('login')}
              </button>
            ) : null}
          </div>
        </div>
      </div>
      {/* Mobile Navigation */}
      <div className="md:hidden border-t border-[#00ff88]/10 px-4 py-2 flex justify-around">
        {navLinks.map(link => (
          <button
            key={link.id}
            onClick={() => setCurrentPage(link.id)}
            className={`flex flex-col items-center gap-1 px-3 py-1 ${
              currentPage === link.id ? 'text-[#00ff88]' : 'text-gray-400'
            }`}
          >
            <span className="text-xs">{link.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Navigation;

