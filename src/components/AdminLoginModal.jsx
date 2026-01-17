import { useState } from 'react';
import { useApp } from '../hooks/useApp';
import { ADMIN_CREDENTIALS } from '../constants';

const AdminLoginModal = () => {
  const [show, setShow] = useState(false);
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const { adminLogin, showNotification } = useApp();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (credentials.username === ADMIN_CREDENTIALS.username && credentials.password === ADMIN_CREDENTIALS.password) {
      adminLogin();
      setShow(false);
      showNotification('Bienvenue Admin!', 'success');
    } else {
      showNotification('Identifiants incorrects', 'error');
    }
  };

  return (
    <>
      <button
        onClick={() => setShow(true)}
        className="px-4 py-2 text-sm text-gray-500 hover:text-[#ff6b6b] transition-colors flex items-center gap-2"
      >
        Admin
      </button>
      {show && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setShow(false)}></div>
          <div className="relative w-full h-full flex items-center justify-center p-4">
            <div className="bg-[#0f0f23] rounded-3xl w-full max-w-md p-8">
              <div className="text-center mb-8">
                <h2 className="font-orbitron text-xl font-bold">Accès Administrateur</h2>
                <p className="text-gray-400 mt-2">Réservé au personnel autorisé</p>
              </div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="adminUsername" className="block text-sm font-medium text-gray-300 mb-2">Nom d'utilisateur</label>
                  <input
                    type="text"
                    id="adminUsername"
                    value={credentials.username}
                    onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-[#1a1a2e] border border-[#ff6b6b]/30 rounded-xl focus:outline-none focus:border-[#ff6b6b] text-white"
                    placeholder="admin"
                  />
                </div>
                <div>
                  <label htmlFor="adminPassword" className="block text-sm font-medium text-gray-300 mb-2">Mot de passe</label>
                  <input
                    type="password"
                    id="adminPassword"
                    value={credentials.password}
                    onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-[#1a1a2e] border border-[#ff6b6b]/30 rounded-xl focus:outline-none focus:border-[#ff6b6b] text-white"
                    placeholder="••••••••"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 bg-[#ff6b6b] text-white rounded-xl font-bold hover:bg-[#ff5252] transition-colors"
                >
                  Connexion Admin
                </button>
              </form>
              <button
                onClick={() => setShow(false)}
                className="w-full mt-4 py-3 bg-gray-700 text-white rounded-xl font-medium hover:bg-gray-600 transition-colors"
              >
                Annuler
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AdminLoginModal;

