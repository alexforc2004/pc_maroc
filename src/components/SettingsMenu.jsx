import { useState } from 'react';
import { useApp } from '../hooks/useApp';

const SettingsMenu = () => {
  const { theme, setTheme, language, setLanguage, currency, setCurrency } = useApp();
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setShowMenu(!showMenu)}
        className="p-2 text-gray-300 hover:text-[#00ff88] transition-colors"
        title="Settings"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      </button>

      {showMenu && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setShowMenu(false)}></div>
          <div className="absolute right-0 mt-2 w-64 bg-[#0f0f23] border border-[#00ff88]/30 rounded-xl shadow-2xl z-50 overflow-hidden">
            {/* Theme Toggle */}
            <div className="p-4 border-b border-[#00ff88]/20">
              <label className="block text-sm font-medium text-gray-300 mb-2">Theme</label>
              <div className="flex gap-2">
                <button
                  onClick={() => { setTheme('light'); setShowMenu(false); }}
                  className={`flex-1 px-3 py-2 rounded-lg font-medium transition-all ${
                    theme === 'light' 
                      ? 'bg-[#00ff88] text-[#0a0a1a]' 
                      : 'bg-[#1a1a2e] text-gray-300 hover:bg-[#00ff88]/20'
                  }`}
                >
                  ☀️ Light
                </button>
                <button
                  onClick={() => { setTheme('dark'); setShowMenu(false); }}
                  className={`flex-1 px-3 py-2 rounded-lg font-medium transition-all ${
                    theme === 'dark' 
                      ? 'bg-[#00ff88] text-[#0a0a1a]' 
                      : 'bg-[#1a1a2e] text-gray-300 hover:bg-[#00ff88]/20'
                  }`}
                >
                  🌙 Dark
                </button>
              </div>
            </div>

            {/* Language Selector */}
            <div className="p-4 border-b border-[#00ff88]/20">
              <label className="block text-sm font-medium text-gray-300 mb-2">Language</label>
              <div className="flex flex-col gap-2">
                <button
                  onClick={() => { setLanguage('ar'); setShowMenu(false); }}
                  className={`w-full px-3 py-2 rounded-lg font-medium transition-all text-left ${
                    language === 'ar' 
                      ? 'bg-[#00ff88] text-[#0a0a1a]' 
                      : 'bg-[#1a1a2e] text-gray-300 hover:bg-[#00ff88]/20'
                  }`}
                >
                  🇸🇦 العربية (Arabic)
                </button>
                <button
                  onClick={() => { setLanguage('en'); setShowMenu(false); }}
                  className={`w-full px-3 py-2 rounded-lg font-medium transition-all text-left ${
                    language === 'en' 
                      ? 'bg-[#00ff88] text-[#0a0a1a]' 
                      : 'bg-[#1a1a2e] text-gray-300 hover:bg-[#00ff88]/20'
                  }`}
                >
                  🇬🇧 English
                </button>
                <button
                  onClick={() => { setLanguage('fr'); setShowMenu(false); }}
                  className={`w-full px-3 py-2 rounded-lg font-medium transition-all text-left ${
                    language === 'fr' 
                      ? 'bg-[#00ff88] text-[#0a0a1a]' 
                      : 'bg-[#1a1a2e] text-gray-300 hover:bg-[#00ff88]/20'
                  }`}
                >
                  🇫🇷 Français (French)
                </button>
              </div>
            </div>

            {/* Currency Selector */}
            <div className="p-4">
              <label className="block text-sm font-medium text-gray-300 mb-2">Currency</label>
              <div className="flex gap-2">
                <button
                  onClick={() => { setCurrency('MAD'); setShowMenu(false); }}
                  className={`flex-1 px-3 py-2 rounded-lg font-medium transition-all ${
                    currency === 'MAD' 
                      ? 'bg-[#00ff88] text-[#0a0a1a]' 
                      : 'bg-[#1a1a2e] text-gray-300 hover:bg-[#00ff88]/20'
                  }`}
                >
                  MAD
                </button>
                <button
                  onClick={() => { setCurrency('EUR'); setShowMenu(false); }}
                  className={`flex-1 px-3 py-2 rounded-lg font-medium transition-all ${
                    currency === 'EUR' 
                      ? 'bg-[#00ff88] text-[#0a0a1a]' 
                      : 'bg-[#1a1a2e] text-gray-300 hover:bg-[#00ff88]/20'
                  }`}
                >
                  € EUR
                </button>
                <button
                  onClick={() => { setCurrency('USD'); setShowMenu(false); }}
                  className={`flex-1 px-3 py-2 rounded-lg font-medium transition-all ${
                    currency === 'USD' 
                      ? 'bg-[#00ff88] text-[#0a0a1a]' 
                      : 'bg-[#1a1a2e] text-gray-300 hover:bg-[#00ff88]/20'
                  }`}
                >
                  $ USD
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default SettingsMenu;

