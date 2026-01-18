import { useState, useRef } from 'react';
import { useApp } from '../hooks/useApp';

const UserProfilePage = () => {
  const { user, userProfiles, updateUserProfile, setCurrentPage, t } = useApp();
  const fileInputRef = useRef(null);
  
  const profile = user ? userProfiles[user.email] : null;
  const [name, setName] = useState(profile?.name || user?.name || '');
  const [profilePicture, setProfilePicture] = useState(profile?.profilePicture || null);

  if (!user) {
    return (
      <div className="min-h-full flex items-center justify-center fade-in">
        <div className="text-center">
          <p className="text-gray-400 text-xl mb-4">{t('loginRequired')}</p>
          <button
            onClick={() => setCurrentPage('login')}
            className="px-6 py-3 cyber-button text-[#0a0a1a] rounded-xl font-bold"
          >
            {t('login')}
          </button>
        </div>
      </div>
    );
  }

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePicture(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      return;
    }
    updateUserProfile(user.email, {
      name: name.trim(),
      profilePicture: profilePicture
    });
  };

  return (
    <div className="min-h-full py-8 px-4 fade-in">
      <div className="max-w-2xl mx-auto">
        <div className="gradient-border rounded-3xl p-8">
          <h1 className="font-orbitron text-3xl font-bold mb-8 text-[#00ff88] text-center">
            {t('myProfile')}
          </h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Profile Picture */}
            <div className="flex flex-col items-center mb-8">
              <div className="relative">
                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-[#00ff88]/30 bg-[#1a1a2e] flex items-center justify-center">
                  {profilePicture ? (
                    <img
                      src={profilePicture}
                      alt={name || user.email}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-4xl font-bold text-[#00ff88]">
                      {(name || user.email || 'U').charAt(0).toUpperCase()}
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute bottom-0 right-0 w-10 h-10 bg-[#00ff88] text-[#0a0a1a] rounded-full flex items-center justify-center hover:bg-[#00d4ff] transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"/>
                  </svg>
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </div>
              <p className="text-gray-400 text-sm mt-2">{t('changeProfilePicture')}</p>
            </div>

            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                {t('name')} *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-4 py-3 bg-[#1a1a2e] border border-[#00ff88]/30 rounded-xl focus:outline-none focus:border-[#00ff88] text-white placeholder-gray-500"
                placeholder={t('name')}
              />
            </div>

            {/* Email (read-only) */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                {t('email')}
              </label>
              <input
                type="email"
                value={user.email}
                disabled
                className="w-full px-4 py-3 bg-[#1a1a2e]/50 border border-[#00ff88]/20 rounded-xl text-gray-400 cursor-not-allowed"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-4 cyber-button text-[#0a0a1a] rounded-xl font-bold text-lg"
            >
              {t('updateProfile')}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UserProfilePage;
