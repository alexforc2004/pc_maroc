import { useEffect } from 'react';
import { AppProvider } from './context/AppContext.jsx';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import CartSidebar from './components/CartSidebar';
import WishlistSidebar from './components/WishlistSidebar';
import Notification from './components/Notification';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import WishlistPage from './pages/WishlistPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ContactPage from './pages/ContactPage';
import AdminDashboard from './pages/AdminDashboard';
import UserProfilePage from './pages/UserProfilePage';
import { useApp } from './hooks/useApp';
import './App.css';

const AppContent = () => {
  const { currentPage, isAdmin, setConfig } = useApp();

  useEffect(() => {
    // SDK Integration
    const defaultConfig = {
      store_name: 'PC Gamer Shop',
      hero_title: 'Équipez-vous pour la victoire'
    };

    const onConfigChange = async (newConfig) => {
      setConfig({ ...defaultConfig, ...newConfig });
    };

    const mapToCapabilities = (cfg) => ({
      recolorables: [],
      borderables: [],
      fontEditable: undefined,
      fontSizeable: undefined
    });

    const mapToEditPanelValues = (cfg) => new Map([
      ['store_name', cfg.store_name || defaultConfig.store_name],
      ['hero_title', cfg.hero_title || defaultConfig.hero_title]
    ]);

    if (window.elementSdk) {
      window.elementSdk.init({
        defaultConfig,
        onConfigChange,
        mapToCapabilities,
        mapToEditPanelValues
      }).then(() => {
        setConfig({ ...defaultConfig, ...window.elementSdk.config });
      });
    }
  }, [setConfig]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <HomePage />;
      case 'products': return <ProductsPage />;
      case 'product': return <ProductDetailPage />;
      case 'wishlist': return <WishlistPage />;
      case 'login': return <LoginPage />;
      case 'register': return <RegisterPage />;
      case 'contact': return <ContactPage />;
      case 'profile': return <UserProfilePage />;
      case 'admin': return isAdmin ? <AdminDashboard /> : <HomePage />;
      default: return <HomePage />;
    }
  };

  return (
    <div className="min-h-full flex flex-col">
      <Navigation />
      <main className="flex-1 pt-24 md:pt-16">
        {renderPage()}
      </main>
      <Footer />
      <CartSidebar />
      <WishlistSidebar />
      <Notification />
    </div>
  );
};

const App = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
