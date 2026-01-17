import { useState } from 'react';
import { useApp } from '../hooks/useApp';

const ContactPage = () => {
  const { showNotification, t } = useApp();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    phone: '',
    problem: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.username || !formData.email || !formData.phone || !formData.problem) {
      showNotification(t('fillAllFields') || 'Veuillez remplir tous les champs', 'error');
      return;
    }

    // Create email subject and body
    const subject = encodeURIComponent('Demande de Contact - PC Gamer Shop');
    const body = encodeURIComponent(
      `Bonjour,\n\n` +
      `J'ai une demande/ problème concernant PC Gamer Shop.\n\n` +
      `Informations du client:\n` +
      `- Nom d'utilisateur: ${formData.username}\n` +
      `- Email: ${formData.email}\n` +
      `- Téléphone: ${formData.phone}\n\n` +
      `Description du problème:\n${formData.problem}\n\n` +
      `Cordialement,\n${formData.username}`
    );

    // Open email client with mailto link
    const mailtoLink = `mailto:gptworm9@gmail.com?subject=${subject}&body=${body}`;
    window.location.href = mailtoLink;

    showNotification('Ouverture de votre client email...', 'success');
    
    // Reset form after a delay
    setTimeout(() => {
      setFormData({
        username: '',
        email: '',
        phone: '',
        problem: ''
      });
    }, 1000);
  };

  return (
    <div className="min-h-full flex items-center justify-center py-12 px-4 fade-in">
      <div className="w-full max-w-2xl">
        <div className="gradient-border rounded-3xl p-8">
          <div className="text-center mb-8">
            <h1 className="font-orbitron text-3xl font-bold mb-2">
              <span className="text-white">{t('contactUs')}</span>
            </h1>
            <p className="text-gray-400">{t('contactSubtitle')}</p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-300 mb-2">
                {t('username')} *
              </label>
              <input
                type="text"
                id="username"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                required
                className="w-full px-4 py-3 bg-[#1a1a2e] border border-[#00ff88]/30 rounded-xl focus:outline-none focus:border-[#00ff88] text-white placeholder-gray-500 transition-colors"
                placeholder="Votre nom d'utilisateur"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                {t('email')} *
              </label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="w-full px-4 py-3 bg-[#1a1a2e] border border-[#00ff88]/30 rounded-xl focus:outline-none focus:border-[#00ff88] text-white placeholder-gray-500 transition-colors"
                placeholder="votre@email.com"
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                {t('phone')} *
              </label>
              <input
                type="tel"
                id="phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
                className="w-full px-4 py-3 bg-[#1a1a2e] border border-[#00ff88]/30 rounded-xl focus:outline-none focus:border-[#00ff88] text-white placeholder-gray-500 transition-colors"
                placeholder="0631721359"
              />
            </div>

            <div>
              <label htmlFor="problem" className="block text-sm font-medium text-gray-300 mb-2">
                {t('describeProblem')} *
              </label>
              <textarea
                id="problem"
                value={formData.problem}
                onChange={(e) => setFormData({ ...formData, problem: e.target.value })}
                required
                rows="6"
                className="w-full px-4 py-3 bg-[#1a1a2e] border border-[#00ff88]/30 rounded-xl focus:outline-none focus:border-[#00ff88] text-white placeholder-gray-500 resize-none transition-colors"
                placeholder="Décrivez votre problème, question ou demande en détail..."
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 cyber-button text-[#0a0a1a] rounded-xl font-bold text-lg"
            >
              {t('sendRequest')}
            </button>
          </form>

          <p className="mt-6 text-center text-gray-400 text-sm">
            {t('emailClientNotice') || 'En cliquant sur "Envoyer la demande", votre client email s\'ouvrira avec un message pré-rempli destiné à gptworm9@gmail.com'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;

