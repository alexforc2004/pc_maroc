import { useState } from 'react';
import { useApp } from '../../hooks/useApp';

const Login = () => {
  const { login, setCurrentPage, showNotification, t } = useApp();
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.email && formData.password) {
      const success = login(formData.email, formData.password);
      if (success) {
        setCurrentPage('home');
      }
    } else {
      showNotification('Veuillez remplir tous les champs', 'error');
    }
  };

  return (
    <div className="min-h-full flex items-center justify-center py-12 px-4 fade-in">
      <div className="w-full max-w-md">
        <div className="gradient-border rounded-3xl p-8">
          <div className="text-center mb-8">
            <h1 className="font-orbitron text-2xl font-bold mb-2">{t('loginTitle')}</h1>
            <p className="text-gray-400">{t('loginSubtitle')}</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="loginEmail" className="block text-sm font-medium text-gray-300 mb-2">{t('email')}</label>
              <input
                type="email"
                id="loginEmail"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="w-full px-4 py-3 bg-[#1a1a2e] border border-[#00ff88]/30 rounded-xl focus:outline-none focus:border-[#00ff88] text-white placeholder-gray-500 transition-colors"
                placeholder="votre@email.com"
              />
            </div>
            <div>
              <label htmlFor="loginPassword" className="block text-sm font-medium text-gray-300 mb-2">{t('password')}</label>
              <input
                type="password"
                id="loginPassword"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
                className="w-full px-4 py-3 bg-[#1a1a2e] border border-[#00ff88]/30 rounded-xl focus:outline-none focus:border-[#00ff88] text-white placeholder-gray-500 transition-colors"
                placeholder="••••••••"
              />
            </div>
            <button
              type="submit"
              className="w-full py-4 cyber-button text-[#0a0a1a] rounded-xl font-bold text-lg"
            >
              {t('login')}
            </button>
          </form>
          <p className="mt-8 text-center text-gray-400">
            {t('noAccount')}{' '}
            <button onClick={() => setCurrentPage('register')} className="text-[#00ff88] hover:underline font-medium">
              {t('register')}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
