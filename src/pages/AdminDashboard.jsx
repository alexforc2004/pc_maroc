import { useState } from 'react';
import { useApp } from '../hooks/useApp';

const AdminDashboard = () => {
  const { 
    products, 
    categories, 
    addProduct, 
    updateProduct, 
    deleteProduct, 
    addCategory, 
    showNotification, 
    analytics,
    comments,
    adminNotifications,
    approveComment,
    rejectComment,
    replyToMention,
    markNotificationAsRead,
    t
  } = useApp();
  const [activeTab, setActiveTab] = useState('stats');
  const [replyText, setReplyText] = useState({});
  const [editingProduct, setEditingProduct] = useState(null);

  // Add Product Form State
  const [productForm, setProductForm] = useState({
    title: '',
    price: '',
    category: '',
    image: '',
    description: ''
  });

  // Add Category Form State
  const [categoryForm, setCategoryForm] = useState({
    name: '',
    icon: '',
    id: ''
  });

  // Edit Product Form State
  const [editForm, setEditForm] = useState({
    title: '',
    price: '',
    category: '',
    image: '',
    description: ''
  });

  const handleProductSubmit = (e) => {
    e.preventDefault();
    if (!productForm.title || !productForm.price || !productForm.category || !productForm.description) {
      showNotification('Veuillez remplir tous les champs requis', 'error');
      return;
    }

    if (!productForm.image) {
      // Use a default placeholder image if none provided
      productForm.image = 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=400';
    }

    addProduct({
      title: productForm.title,
      price: Number(productForm.price),
      category: productForm.category,
      image: productForm.image,
      description: productForm.description
    });

    // Reset form
    setProductForm({
      title: '',
      price: '',
      category: '',
      image: '',
      description: ''
    });
  };

  const handleCategorySubmit = (e) => {
    e.preventDefault();
    if (!categoryForm.name || !categoryForm.icon) {
      showNotification('Veuillez remplir le nom et l\'icône', 'error');
      return;
    }

    addCategory({
      name: categoryForm.name,
      icon: categoryForm.icon,
      id: categoryForm.id || categoryForm.name.toLowerCase().replace(/\s+/g, '-')
    });

    // Reset form
    setCategoryForm({
      name: '',
      icon: '',
      id: ''
    });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Convert to base64 or use FileReader to get data URL
      const reader = new FileReader();
      reader.onloadend = () => {
        if (editingProduct) {
          setEditForm({ ...editForm, image: reader.result });
        } else {
          setProductForm({ ...productForm, image: reader.result });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setEditForm({
      title: product.title,
      price: product.price.toString(),
      category: product.category,
      image: product.image || '',
      description: product.description
    });
    setActiveTab('add-product');
  };

  const handleUpdateProduct = (e) => {
    e.preventDefault();
    if (!editForm.title || !editForm.price || !editForm.category || !editForm.description) {
      showNotification('Veuillez remplir tous les champs requis', 'error');
      return;
    }

    if (!editForm.image) {
      editForm.image = 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=400';
    }

    updateProduct({
      id: editingProduct.id,
      title: editForm.title,
      price: Number(editForm.price),
      category: editForm.category,
      image: editForm.image,
      description: editForm.description
    });

    // Reset
    setEditingProduct(null);
    setEditForm({
      title: '',
      price: '',
      category: '',
      image: '',
      description: ''
    });
  };

  const handleDeleteProduct = (productId, productTitle) => {
    if (window.confirm(`Êtes-vous sûr de vouloir supprimer "${productTitle}" ?`)) {
      deleteProduct(productId);
    }
  };

  return (
    <div className="min-h-full py-8 px-4 fade-in">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="font-orbitron text-3xl font-bold mb-4">
            <span className="text-white">Dashboard </span>
            <span className="text-[#ff6b6b]">Admin</span>
          </h1>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 justify-center flex-wrap">
          <button
            onClick={() => { setActiveTab('stats'); setEditingProduct(null); }}
            className={`px-6 py-3 rounded-xl font-bold transition-all ${
              activeTab === 'stats' 
                ? 'bg-[#00ff88] text-[#0a0a1a]' 
                : 'bg-[#1a1a2e] text-gray-300 hover:bg-[#00ff88]/20'
            }`}
          >
            Statistiques
          </button>
          <button
            onClick={() => { setActiveTab('add-product'); setEditingProduct(null); }}
            className={`px-6 py-3 rounded-xl font-bold transition-all ${
              activeTab === 'add-product' 
                ? 'bg-[#00ff88] text-[#0a0a1a]' 
                : 'bg-[#1a1a2e] text-gray-300 hover:bg-[#00ff88]/20'
            }`}
          >
            Ajouter Produit
          </button>
          <button
            onClick={() => { setActiveTab('manage-products'); setEditingProduct(null); }}
            className={`px-6 py-3 rounded-xl font-bold transition-all ${
              activeTab === 'manage-products' 
                ? 'bg-[#00ff88] text-[#0a0a1a]' 
                : 'bg-[#1a1a2e] text-gray-300 hover:bg-[#00ff88]/20'
            }`}
          >
            Gérer Produits
          </button>
          <button
            onClick={() => { setActiveTab('add-category'); setEditingProduct(null); }}
            className={`px-6 py-3 rounded-xl font-bold transition-all ${
              activeTab === 'add-category' 
                ? 'bg-[#00ff88] text-[#0a0a1a]' 
                : 'bg-[#1a1a2e] text-gray-300 hover:bg-[#00ff88]/20'
            }`}
          >
            {t('addCategory')}
          </button>
          <button
            onClick={() => { setActiveTab('moderation'); setEditingProduct(null); }}
            className={`px-6 py-3 rounded-xl font-bold transition-all ${
              activeTab === 'moderation' 
                ? 'bg-[#00ff88] text-[#0a0a1a]' 
                : 'bg-[#1a1a2e] text-gray-300 hover:bg-[#00ff88]/20'
            }`}
          >
            {t('commentModeration')}
          </button>
          <button
            onClick={() => { setActiveTab('notifications'); setEditingProduct(null); }}
            className={`px-6 py-3 rounded-xl font-bold transition-all relative ${
              activeTab === 'notifications' 
                ? 'bg-[#00ff88] text-[#0a0a1a]' 
                : 'bg-[#1a1a2e] text-gray-300 hover:bg-[#00ff88]/20'
            }`}
          >
            {t('adminNotifications')}
            {adminNotifications.filter(n => !n.read).length > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#ff6b6b] rounded-full text-xs flex items-center justify-center font-bold">
                {adminNotifications.filter(n => !n.read).length}
              </span>
            )}
          </button>
        </div>

        {/* Stats Tab */}
        {activeTab === 'stats' && (
          <div className="space-y-8">
            {/* Online Status Indicator */}
            <div className="flex items-center justify-center gap-4">
              <div className={`w-4 h-4 rounded-full ${analytics?.onlineStatus ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
              <span className="text-gray-400">
                Statut: <span className={`font-bold ${analytics?.onlineStatus ? 'text-green-400' : 'text-red-400'}`}>
                  {analytics?.onlineStatus ? 'En ligne' : 'Hors ligne'}
                </span>
              </span>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="gradient-border rounded-xl p-6 text-center">
                <p className="text-gray-400 text-sm mb-2">Visiteurs Total</p>
                <p className="font-orbitron text-3xl font-bold text-[#00ff88]">{analytics?.totalVisits || 0}</p>
              </div>
              <div className="gradient-border rounded-xl p-6 text-center">
                <p className="text-gray-400 text-sm mb-2">Clics WhatsApp</p>
                <p className="font-orbitron text-3xl font-bold text-[#00d4ff]">{analytics?.whatsappClicks || 0}</p>
              </div>
              <div className="gradient-border rounded-xl p-6 text-center">
                <p className="text-gray-400 text-sm mb-2">Total Produits</p>
                <p className="font-orbitron text-3xl font-bold text-[#ff6b6b]">{products.length}</p>
              </div>
              <div className="gradient-border rounded-xl p-6 text-center">
                <p className="text-gray-400 text-sm mb-2">Catégories</p>
                <p className="font-orbitron text-3xl font-bold text-[#ffd700]">{categories.length}</p>
              </div>
            </div>

            {/* Conversion Rate Circle */}
            <div className="flex flex-col md:flex-row gap-8 items-center justify-center">
              <div className="relative w-64 h-64">
                <svg className="transform -rotate-90 w-64 h-64">
                  <circle
                    cx="128"
                    cy="128"
                    r="100"
                    stroke="#1a1a2e"
                    strokeWidth="20"
                    fill="none"
                  />
                  <circle
                    cx="128"
                    cy="128"
                    r="100"
                    stroke="#00ff88"
                    strokeWidth="20"
                    fill="none"
                    strokeDasharray={`${Math.min((analytics?.whatsappClicks || 0) / Math.max(analytics?.totalVisits || 1, 1) * 628, 628)} 628`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-orbitron font-bold text-[#00ff88]">
                    {analytics?.totalVisits > 0 
                      ? ((analytics?.whatsappClicks || 0) / analytics?.totalVisits * 100).toFixed(1)
                      : '0'
                    }%
                  </span>
                  <span className="text-gray-400 text-sm">Taux Conversion</span>
                </div>
              </div>
              <div className="space-y-4">
                <div className="gradient-border rounded-xl p-4">
                  <p className="text-gray-400 text-sm mb-1">Visiteurs → WhatsApp</p>
                  <p className="text-xl font-bold text-[#00ff88]">
                    {analytics?.whatsappClicks || 0} / {analytics?.totalVisits || 0}
                  </p>
                </div>
                <div className="gradient-border rounded-xl p-4">
                  <p className="text-gray-400 text-sm mb-1">Visiteurs sans action</p>
                  <p className="text-xl font-bold text-[#ff6b6b]">
                    {Math.max((analytics?.totalVisits || 0) - (analytics?.whatsappClicks || 0), 0)}
                  </p>
                </div>
              </div>
            </div>

            {/* Circle Chart - Visitors (Red) vs WhatsApp Clicks (Green) */}
            <div className="gradient-border rounded-xl p-6">
              <h3 className="font-orbitron text-xl font-bold mb-4 text-center">Visiteurs vs Clics WhatsApp</h3>
              <div className="flex flex-col md:flex-row items-center justify-center gap-8">
                <div className="relative w-80 h-80">
                  <svg className="transform -rotate-90 w-80 h-80">
                    {/* Background circle */}
                    <circle
                      cx="160"
                      cy="160"
                      r="140"
                      stroke="#1a1a2e"
                      strokeWidth="40"
                      fill="none"
                    />
                    {(() => {
                      const totalVisits = analytics?.totalVisits || 0;
                      const whatsappClicks = analytics?.whatsappClicks || 0;
                      const total = Math.max(totalVisits + whatsappClicks, 1);
                      const circumference = 2 * Math.PI * 140; // 2πr where r=140
                      const visitsArc = (totalVisits / total) * circumference;
                      const whatsappArc = (whatsappClicks / total) * circumference;
                      
                      return (
                        <>
                          {/* Visitors - Red */}
                          <circle
                            cx="160"
                            cy="160"
                            r="140"
                            stroke="#ff6b6b"
                            strokeWidth="40"
                            fill="none"
                            strokeDasharray={`${visitsArc} ${circumference}`}
                            strokeLinecap="round"
                          />
                          {/* WhatsApp Clicks - Green */}
                          <circle
                            cx="160"
                            cy="160"
                            r="140"
                            stroke="#00ff88"
                            strokeWidth="40"
                            fill="none"
                            strokeDasharray={`${whatsappArc} ${circumference}`}
                            strokeDashoffset={`-${visitsArc}`}
                            strokeLinecap="round"
                          />
                        </>
                      );
                    })()}
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-5xl font-orbitron font-bold text-white mb-2">
                      {analytics?.totalVisits || 0}
                    </span>
                    <span className="text-gray-400 text-sm">Total Visiteurs</span>
                    <span className="text-3xl font-orbitron font-bold text-[#00ff88] mt-4">
                      {analytics?.whatsappClicks || 0}
                    </span>
                    <span className="text-gray-400 text-xs">Clics WhatsApp</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#ff6b6b]"></div>
                    <div>
                      <p className="text-white font-bold">Visiteurs du Site</p>
                      <p className="text-gray-400 text-sm">{analytics?.totalVisits || 0} personnes</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#00ff88]"></div>
                    <div>
                      <p className="text-white font-bold">Clics WhatsApp</p>
                      <p className="text-gray-400 text-sm">{analytics?.whatsappClicks || 0} personnes</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Manage Products Tab */}
        {activeTab === 'manage-products' && (
          <div className="max-w-7xl mx-auto">
            <h2 className="font-orbitron text-2xl font-bold mb-6 text-[#00ff88] text-center">
              Gérer les Produits
            </h2>
            {products.length === 0 ? (
              <div className="text-center py-12 gradient-border rounded-3xl">
                <p className="text-gray-400 text-xl">Aucun produit à afficher</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map(product => {
                  const category = categories.find(c => c.id === product.category);
                  return (
                    <div key={product.id} className="gradient-border rounded-2xl overflow-hidden">
                      <div className="relative">
                        <img
                          src={product.image}
                          alt={product.title}
                          className="w-full h-48 object-cover"
                          onError={(e) => { e.target.src = ''; e.target.className = 'w-full h-48 bg-[#1a1a2e] flex items-center justify-center'; }}
                        />
                        <div className="absolute top-3 left-3">
                          <span className="px-2 py-1 bg-[#00ff88]/90 text-[#0a0a1a] text-xs font-bold rounded-full">
                            {category?.name || product.category}
                          </span>
                        </div>
                      </div>
                      <div className="p-4">
                        <h3 className="font-bold text-lg mb-2 line-clamp-1">{product.title}</h3>
                        <p className="text-gray-400 text-sm mb-3 line-clamp-2">{product.description}</p>
                        <div className="flex items-center justify-between mb-4">
                          <span className="font-orbitron text-xl font-bold text-[#00ff88]">
                            {product.price.toLocaleString()} MAD
                          </span>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEditProduct(product)}
                            className="flex-1 py-2 bg-[#00ff88]/20 text-[#00ff88] rounded-lg hover:bg-[#00ff88]/30 transition-colors text-sm font-medium"
                          >
                            Modifier
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(product.id, product.title)}
                            className="flex-1 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors text-sm font-medium"
                          >
                            Supprimer
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Add/Edit Product Form */}
        {activeTab === 'add-product' && (
          <div className="max-w-2xl mx-auto">
            <div className="gradient-border rounded-3xl p-8">
              <h2 className="font-orbitron text-2xl font-bold mb-6 text-[#00ff88]">
                {editingProduct ? 'Modifier le Produit' : 'Ajouter un Nouveau Produit'}
              </h2>
              <form onSubmit={editingProduct ? handleUpdateProduct : handleProductSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Titre du Produit *
                  </label>
                  <input
                    type="text"
                    value={editingProduct ? editForm.title : productForm.title}
                    onChange={(e) => editingProduct 
                      ? setEditForm({ ...editForm, title: e.target.value })
                      : setProductForm({ ...productForm, title: e.target.value })
                    }
                    required
                    className="w-full px-4 py-3 bg-[#1a1a2e] border border-[#00ff88]/30 rounded-xl focus:outline-none focus:border-[#00ff88] text-white placeholder-gray-500"
                    placeholder="Ex: NVIDIA RTX 5090"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Catégorie *
                  </label>
                  <select
                    value={editingProduct ? editForm.category : productForm.category}
                    onChange={(e) => editingProduct
                      ? setEditForm({ ...editForm, category: e.target.value })
                      : setProductForm({ ...productForm, category: e.target.value })
                    }
                    required
                    className="w-full px-4 py-3 bg-[#1a1a2e] border border-[#00ff88]/30 rounded-xl focus:outline-none focus:border-[#00ff88] text-white"
                  >
                    <option value="">Sélectionner une catégorie</option>
                    {categories.map(cat => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Prix (MAD) *
                  </label>
                  <input
                    type="number"
                    value={editingProduct ? editForm.price : productForm.price}
                    onChange={(e) => editingProduct
                      ? setEditForm({ ...editForm, price: e.target.value })
                      : setProductForm({ ...productForm, price: e.target.value })
                    }
                    required
                    min="0"
                    step="0.01"
                    className="w-full px-4 py-3 bg-[#1a1a2e] border border-[#00ff88]/30 rounded-xl focus:outline-none focus:border-[#00ff88] text-white placeholder-gray-500"
                    placeholder="Ex: 18999"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Description *
                  </label>
                  <textarea
                    value={editingProduct ? editForm.description : productForm.description}
                    onChange={(e) => editingProduct
                      ? setEditForm({ ...editForm, description: e.target.value })
                      : setProductForm({ ...productForm, description: e.target.value })
                    }
                    required
                    rows="4"
                    className="w-full px-4 py-3 bg-[#1a1a2e] border border-[#00ff88]/30 rounded-xl focus:outline-none focus:border-[#00ff88] text-white placeholder-gray-500 resize-none"
                    placeholder="Décrivez le produit..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Image (URL ou Upload)
                  </label>
                  <input
                    type="text"
                    value={editingProduct ? editForm.image : productForm.image}
                    onChange={(e) => editingProduct
                      ? setEditForm({ ...editForm, image: e.target.value })
                      : setProductForm({ ...productForm, image: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-[#1a1a2e] border border-[#00ff88]/30 rounded-xl focus:outline-none focus:border-[#00ff88] text-white placeholder-gray-500 mb-2"
                    placeholder="URL de l'image (ex: https://...) ou uploader un fichier"
                  />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="w-full px-4 py-3 bg-[#1a1a2e] border border-[#00ff88]/30 rounded-xl focus:outline-none focus:border-[#00ff88] text-white"
                  />
                  {(editingProduct ? editForm.image : productForm.image) && (
                    <div className="mt-4">
                      <img
                        src={editingProduct ? editForm.image : productForm.image}
                        alt="Preview"
                        className="w-32 h-32 object-cover rounded-lg border border-[#00ff88]/30"
                        onError={(e) => { e.target.style.display = 'none'; }}
                      />
                    </div>
                  )}
                </div>

                <div className="flex gap-4">
                  {editingProduct && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingProduct(null);
                        setEditForm({ title: '', price: '', category: '', image: '', description: '' });
                      }}
                      className="flex-1 py-4 bg-gray-700 text-white rounded-xl font-bold text-lg hover:bg-gray-600 transition-colors"
                    >
                      Annuler
                    </button>
                  )}
                  <button
                    type="submit"
                    className={`${editingProduct ? 'flex-1' : 'w-full'} py-4 cyber-button text-[#0a0a1a] rounded-xl font-bold text-lg`}
                  >
                    {editingProduct ? 'Enregistrer les Modifications' : 'Ajouter le Produit'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Add Category Form */}
        {activeTab === 'add-category' && (
          <div className="max-w-2xl mx-auto">
            <div className="gradient-border rounded-3xl p-8">
              <h2 className="font-orbitron text-2xl font-bold mb-6 text-[#00ff88]">
                Ajouter une Nouvelle Catégorie
              </h2>
              <form onSubmit={handleCategorySubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Nom de la Catégorie *
                  </label>
                  <input
                    type="text"
                    value={categoryForm.name}
                    onChange={(e) => setCategoryForm({ ...categoryForm, name: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-[#1a1a2e] border border-[#00ff88]/30 rounded-xl focus:outline-none focus:border-[#00ff88] text-white placeholder-gray-500"
                    placeholder="Ex: Carte Son"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Icône (Emoji) *
                  </label>
                  <input
                    type="text"
                    value={categoryForm.icon}
                    onChange={(e) => setCategoryForm({ ...categoryForm, icon: e.target.value })}
                    required
                    maxLength="2"
                    className="w-full px-4 py-3 bg-[#1a1a2e] border border-[#00ff88]/30 rounded-xl focus:outline-none focus:border-[#00ff88] text-white placeholder-gray-500 text-2xl"
                    placeholder=""
                  />
                  <p className="text-gray-400 text-sm mt-2">
                    Optionnel: symbole ou caractère spécial
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    ID (Optionnel)
                  </label>
                  <input
                    type="text"
                    value={categoryForm.id}
                    onChange={(e) => setCategoryForm({ ...categoryForm, id: e.target.value })}
                    className="w-full px-4 py-3 bg-[#1a1a2e] border border-[#00ff88]/30 rounded-xl focus:outline-none focus:border-[#00ff88] text-white placeholder-gray-500"
                    placeholder="Sera généré automatiquement si vide"
                  />
                  <p className="text-gray-400 text-sm mt-2">
                    L'ID sera généré automatiquement à partir du nom si laissé vide
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 cyber-button text-[#0a0a1a] rounded-xl font-bold text-lg"
                >
                  Ajouter la Catégorie
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Comment Moderation Tab */}
        {activeTab === 'moderation' && (
          <div className="space-y-8">
            <h2 className="font-orbitron text-2xl font-bold mb-6 text-[#00ff88] text-center">
              {t('commentModeration')}
            </h2>

            {/* Pending Comments */}
            <div>
              <h3 className="font-bold text-xl mb-4 text-white">{t('pendingComments')}</h3>
              {(() => {
                // Flatten comments to include nested replies
                const flattenComments = (commentList) => {
                  const flat = [];
                  commentList.forEach(comment => {
                    if (comment.status === 'pending') {
                      flat.push(comment);
                    }
                    if (comment.replies && comment.replies.length > 0) {
                      flat.push(...flattenComments(comment.replies));
                    }
                  });
                  return flat;
                };
                const pendingComments = flattenComments(comments);
                
                if (pendingComments.length === 0) {
                  return (
                    <div className="gradient-border rounded-xl p-8 text-center">
                      <p className="text-gray-400">{t('noComments')}</p>
                    </div>
                  );
                }
                
                return (
                  <div className="space-y-4">
                    {pendingComments.map(comment => {
                      const product = products.find(p => p.id === comment.productId);
                      return (
                        <div key={comment.id} className="gradient-border rounded-xl p-6">
                          <div className="flex items-start gap-4 mb-4">
                            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#00ff88]/30 bg-[#1a1a2e] flex items-center justify-center flex-shrink-0">
                              {comment.userProfilePicture ? (
                                <img src={comment.userProfilePicture} alt={comment.userName} className="w-full h-full object-cover" />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center text-xl font-bold text-[#00ff88]">
                                  {comment.userName.charAt(0).toUpperCase()}
                                </div>
                              )}
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <h4 className="font-bold text-white">{comment.userName}</h4>
                                <span className="text-gray-400 text-sm">on {product?.title || 'Product'}</span>
                                {comment.parentCommentId && (
                                  <span className="px-2 py-1 bg-[#00d4ff]/20 text-[#00d4ff] text-xs rounded-full">Reply</span>
                                )}
                              </div>
                              <p className="text-gray-300 mb-2">{comment.text}</p>
                              <div className="flex gap-2">
                                <button
                                  onClick={() => approveComment(comment.id)}
                                  className="px-4 py-2 bg-[#00ff88] text-[#0a0a1a] rounded-lg font-bold hover:bg-[#00d4ff] transition-colors"
                                >
                                  {t('approve')}
                                </button>
                                <button
                                  onClick={() => rejectComment(comment.id)}
                                  className="px-4 py-2 bg-[#ff6b6b] text-white rounded-lg font-bold hover:bg-[#ff5252] transition-colors"
                                >
                                  {t('reject')}
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                );
              })()}
            </div>

            {/* Approved Comments */}
            <div>
              <h3 className="font-bold text-xl mb-4 text-white">{t('approvedComments')}</h3>
              {comments.filter(c => c.status === 'approved').length === 0 ? (
                <div className="gradient-border rounded-xl p-8 text-center">
                  <p className="text-gray-400">{t('noComments')}</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {comments
                    .filter(c => c.status === 'approved')
                    .slice(0, 10)
                    .map(comment => {
                      const product = products.find(p => p.id === comment.productId);
                      return (
                        <div key={comment.id} className="gradient-border rounded-xl p-4 bg-[#00ff88]/10">
                          <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#00ff88]/30 bg-[#1a1a2e] flex items-center justify-center flex-shrink-0">
                              {comment.userProfilePicture ? (
                                <img src={comment.userProfilePicture} alt={comment.userName} className="w-full h-full object-cover" />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center text-lg font-bold text-[#00ff88]">
                                  {comment.userName.charAt(0).toUpperCase()}
                                </div>
                              )}
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <h5 className="font-semibold text-white text-sm">{comment.userName}</h5>
                                <span className="text-gray-400 text-xs">on {product?.title || 'Product'}</span>
                              </div>
                              <p className="text-gray-300 text-sm">{comment.text}</p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Admin Notifications Tab */}
        {activeTab === 'notifications' && (
          <div className="space-y-8">
            <h2 className="font-orbitron text-2xl font-bold mb-6 text-[#00ff88] text-center">
              {t('adminNotifications')}
            </h2>

            {adminNotifications.length === 0 ? (
              <div className="gradient-border rounded-xl p-8 text-center">
                <p className="text-gray-400">{t('noNotifications')}</p>
              </div>
            ) : (
              <div className="space-y-4">
                {adminNotifications
                  .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
                  .map(notification => {
                    const product = products.find(p => p.id === notification.productId);
                    return (
                      <div
                        key={notification.id}
                        className={`gradient-border rounded-xl p-6 ${!notification.read ? 'bg-[#00ff88]/10' : ''}`}
                      >
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#00ff88]/30 bg-[#1a1a2e] flex items-center justify-center flex-shrink-0">
                            <div className="w-full h-full flex items-center justify-center text-xl font-bold text-[#00ff88]">
                              @
                            </div>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h4 className="font-bold text-white">{notification.userName}</h4>
                              <span className="text-gray-400 text-sm">mentioned you on {product?.title || 'Product'}</span>
                              {!notification.read && (
                                <span className="px-2 py-1 bg-[#00ff88] text-[#0a0a1a] text-xs rounded-full font-bold">
                                  {t('unreadNotifications')}
                                </span>
                              )}
                            </div>
                            <p className="text-gray-300 mb-4">{notification.text}</p>
                            
                            {/* Reply Form */}
                            <div className="mt-4 p-4 bg-[#1a1a2e] rounded-xl">
                              <form
                                onSubmit={(e) => {
                                  e.preventDefault();
                                  const reply = replyText[notification.id];
                                  if (reply && reply.trim()) {
                                    replyToMention(notification.id, reply.trim());
                                    setReplyText({ ...replyText, [notification.id]: '' });
                                  }
                                }}
                                className="space-y-3"
                              >
                                <textarea
                                  value={replyText[notification.id] || ''}
                                  onChange={(e) => setReplyText({ ...replyText, [notification.id]: e.target.value })}
                                  placeholder={t('replyToMention')}
                                  rows="2"
                                  className="w-full px-4 py-2 bg-[#0a0a1a] border border-[#00ff88]/30 rounded-lg focus:outline-none focus:border-[#00ff88] text-white placeholder-gray-500 resize-none"
                                />
                                <div className="flex gap-2">
                                  <button
                                    type="submit"
                                    className="px-4 py-2 bg-[#00ff88] text-[#0a0a1a] rounded-lg font-bold hover:bg-[#00d4ff] transition-colors"
                                  >
                                    {t('sendReply')}
                                  </button>
                                  {!notification.read && (
                                    <button
                                      type="button"
                                      onClick={() => markNotificationAsRead(notification.id)}
                                      className="px-4 py-2 bg-gray-700 text-white rounded-lg font-bold hover:bg-gray-600 transition-colors"
                                    >
                                      {t('markAsRead')}
                                    </button>
                                  )}
                                </div>
                              </form>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
