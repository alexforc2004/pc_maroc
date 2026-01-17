import { useState } from 'react';
import { useApp } from '../hooks/useApp';

const RegisterPage = () => {
  const { register, setCurrentPage, showNotification, t } = useApp();
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate password match
    if (formData.password !== formData.confirmPassword) {
      showNotification(t('passwordMismatch') || 'Les mots de passe ne correspondent pas', 'error');
      return;
    }
    
    // Validate all fields
    if (!formData.name || !formData.email || !formData.password) {
      showNotification(t('fillAllFields') || 'Veuillez remplir tous les champs', 'error');
      return;
    }
    
    // Validate password length
    if (formData.password.length < 6) {
      showNotification(t('passwordMinLength') || 'Le mot de passe doit contenir au moins 6 caractères', 'error');
      return;
    }
    
    // Register user
    const success = register({
      name: formData.name,
      email: formData.email,
      password: formData.password
    });
    
    if (success) {
      setCurrentPage('home');
    }
  };

  return (
    <div className="min-h-full flex items-center justify-center py-12 px-4 fade-in">
      <div className="w-full max-w-md">
        <div className="gradient-border rounded-3xl p-8">
          <div className="text-center mb-8">
            <h1 className="font-orbitron text-2xl font-bold mb-2">{t('registerTitle')}</h1>
            <p className="text-gray-400">{t('registerSubtitle')}</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="registerName" className="block text-sm font-medium text-gray-300 mb-2">{t('fullName')}</label>
              <input
                type="text"
                id="registerName"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="w-full px-4 py-3 bg-[#1a1a2e] border border-[#00ff88]/30 rounded-xl focus:outline-none focus:border-[#00ff88] text-white placeholder-gray-500 transition-colors"
                placeholder="Votre nom"
              />
            </div>
            <div>
              <label htmlFor="registerEmail" className="block text-sm font-medium text-gray-300 mb-2">{t('email')}</label>
              <input
                type="email"
                id="registerEmail"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="w-full px-4 py-3 bg-[#1a1a2e] border border-[#00ff88]/30 rounded-xl focus:outline-none focus:border-[#00ff88] text-white placeholder-gray-500 transition-colors"
                placeholder="votre@email.com"
              />
            </div>
            <div>
              <label htmlFor="registerPassword" className="block text-sm font-medium text-gray-300 mb-2">{t('password')}</label>
              <input
                type="password"
                id="registerPassword"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
                minLength="6"
                className="w-full px-4 py-3 bg-[#1a1a2e] border border-[#00ff88]/30 rounded-xl focus:outline-none focus:border-[#00ff88] text-white placeholder-gray-500 transition-colors"
                placeholder="••••••••"
              />
            </div>
            <div>
              <label htmlFor="registerConfirmPassword" className="block text-sm font-medium text-gray-300 mb-2">{t('confirmPassword')}</label>
              <input
                type="password"
                id="registerConfirmPassword"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                required
                minLength="6"
                className="w-full px-4 py-3 bg-[#1a1a2e] border border-[#00ff88]/30 rounded-xl focus:outline-none focus:border-[#00ff88] text-white placeholder-gray-500 transition-colors"
                placeholder="••••••••"
              />
            </div>
            <button
              type="submit"
              className="w-full py-4 cyber-button text-[#0a0a1a] rounded-xl font-bold text-lg"
            >
              {t('createAccount')}
            </button>
          </form>
          <p className="mt-8 text-center text-gray-400">
            {t('alreadyHaveAccount')}{' '}
            <button onClick={() => setCurrentPage('login')} className="text-[#00ff88] hover:underline font-medium">
              {t('login')}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;

