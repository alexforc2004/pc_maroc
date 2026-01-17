import { useApp } from '../hooks/useApp';
import { ADMIN_CONTACT } from '../constants';
import AdminLoginModal from './AdminLoginModal';

const Footer = () => {
  const { categories, setCurrentPage, setSelectedCategory, config, t } = useApp();

  return (
    <footer className="bg-[#0f0f23] border-t border-[#00ff88]/20 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="font-orbitron font-bold text-xl text-[#00ff88]">{config.store_name}</span>
            </div>
            <p className="text-gray-400 text-sm">
              Le meilleur du hardware gaming au Maroc. Composants PC de qualité premium.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">{t('navigation') || 'Navigation'}</h3>
            <ul className="space-y-2">
              <li><button onClick={() => setCurrentPage('home')} className="text-gray-400 hover:text-[#00ff88]">{t('home')}</button></li>
              <li><button onClick={() => setCurrentPage('products')} className="text-gray-400 hover:text-[#00ff88]">{t('products')}</button></li>
              <li><button onClick={() => setCurrentPage('contact')} className="text-gray-400 hover:text-[#00ff88]">{t('contact')}</button></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">{t('categories')}</h3>
            <ul className="space-y-2">
              {categories.slice(0, 4).map(cat => (
                <li key={cat.id}>
                  <button
                    onClick={() => { setSelectedCategory(cat.id); setCurrentPage('products'); }}
                    className="text-gray-400 hover:text-[#00ff88]"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">{t('contact')}</h3>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-center gap-2">
                {ADMIN_CONTACT.phone}
              </li>
              <li className="flex items-center gap-2">
                {ADMIN_CONTACT.email}
              </li>
              <li className="flex items-center gap-2">
                Maroc
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-[#00ff88]/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">© 2024 PC Gamer Shop. Tous droits réservés.</p>
          <AdminLoginModal />
        </div>
      </div>
    </footer>
  );
};

export default Footer;

