import { createContext, useState, useCallback, useMemo, useEffect } from 'react';
import { INITIAL_PRODUCTS, CATEGORIES as INITIAL_CATEGORIES } from '../constants';
import { translations, currencies } from '../constants/translations';

export const AppContext = createContext();

// Load from localStorage or use initial values
const loadFromStorage = (key, defaultValue) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error loading ${key} from localStorage:`, error);
    return defaultValue;
  }
};

// Save to localStorage
const saveToStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error saving ${key} to localStorage:`, error);
  }
};

export const AppProvider = ({ children }) => {
  const [currentPage, setCurrentPage] = useState('home');
  const [products, setProducts] = useState(() => loadFromStorage('pc-gamer-products', INITIAL_PRODUCTS));
  const [categories, setCategories] = useState(() => loadFromStorage('pc-gamer-categories', INITIAL_CATEGORIES));
  const [registeredUsers, setRegisteredUsers] = useState(() => loadFromStorage('pc-gamer-users', []));
  const [userProfiles, setUserProfiles] = useState(() => loadFromStorage('pc-gamer-user-profiles', {}));
  const [comments, setComments] = useState(() => loadFromStorage('pc-gamer-comments', []));
  const [adminNotifications, setAdminNotifications] = useState(() => loadFromStorage('pc-gamer-admin-notifications', []));
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [user, setUser] = useState(() => loadFromStorage('pc-gamer-user-session', null));
  const [isAdmin, setIsAdmin] = useState(() => loadFromStorage('pc-gamer-admin-session', false));
  const [notification, setNotification] = useState(null);
  const [showCart, setShowCart] = useState(false);
  const [showWishlist, setShowWishlist] = useState(false);
  const [config, setConfig] = useState({
    store_name: 'PC Gamer Shop',
    hero_title: 'Équipez-vous pour la victoire'
  });

  // Analytics state
  const [analytics, setAnalytics] = useState(() => {
    const saved = loadFromStorage('pc-gamer-analytics', {
      totalVisits: 0,
      whatsappClicks: 0,
      visitsHistory: [],
      whatsappHistory: [],
      onlineStatus: true
    });
    return saved;
  });

  // Theme, Language, Currency state
  const [theme, setTheme] = useState(() => loadFromStorage('pc-gamer-theme', 'dark'));
  const [language, setLanguage] = useState(() => loadFromStorage('pc-gamer-language', 'fr'));
  const [currency, setCurrency] = useState(() => loadFromStorage('pc-gamer-currency', 'MAD'));

  const showNotification = useCallback((message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  }, []);

  const addToCart = useCallback((product) => {
    // Check if user is logged in
    if (!user) {
      showNotification('Veuillez vous connecter pour ajouter des produits au panier', 'error');
      setCurrentPage('login');
      return;
    }

    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    showNotification('Ajouté au panier!', 'success');
  }, [user, showNotification, setCurrentPage]);

  const removeFromCart = useCallback((productId) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  }, []);

  const updateCartQuantity = useCallback((productId, quantity) => {
    if (quantity < 1) return;
    setCart(prev =>
      prev.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const addToWishlist = useCallback((product) => {
    setWishlist(prev => {
      if (prev.find(item => item.id === product.id)) return prev;
      return [...prev, product];
    });
    showNotification('Ajouté aux favoris!', 'success');
  }, [showNotification]);

  const removeFromWishlist = useCallback((productId) => {
    setWishlist(prev => prev.filter(item => item.id !== productId));
  }, []);

  const register = useCallback((userData) => {
    // Check if email already exists
    const existingUser = registeredUsers.find(u => u.email === userData.email);
    if (existingUser) {
      showNotification(translations[language]?.emailExists || 'Cet email est déjà utilisé!', 'error');
      return false;
    }
    
    // Add new user
    const newUser = {
      name: userData.name,
      email: userData.email,
      password: userData.password // In production, this should be hashed
    };
    
    const updatedUsers = [...registeredUsers, newUser];
    setRegisteredUsers(updatedUsers);
    saveToStorage('pc-gamer-users', updatedUsers);
    
    // Initialize user profile
    const updatedProfiles = {
      ...userProfiles,
      [userData.email]: {
        name: userData.name,
        profilePicture: null,
        email: userData.email
      }
    };
    setUserProfiles(updatedProfiles);
    saveToStorage('pc-gamer-user-profiles', updatedProfiles);
    
    // Auto login after registration
    const userSession = { name: userData.name, email: userData.email };
    setUser(userSession);
    saveToStorage('pc-gamer-user-session', userSession);
    showNotification(translations[language]?.registrationSuccess || 'Compte créé avec succès!', 'success');
    return true;
  }, [registeredUsers, userProfiles, showNotification, language]);

  const login = useCallback((email, password) => {
    // Find user by email
    const foundUser = registeredUsers.find(u => u.email === email && u.password === password);
    
    if (!foundUser) {
      showNotification(translations[language]?.invalidCredentials || 'Email ou mot de passe incorrect!', 'error');
      return false;
    }
    
    // Initialize profile if doesn't exist
    if (!userProfiles[email]) {
      const updatedProfiles = {
        ...userProfiles,
        [email]: {
          name: foundUser.name,
          profilePicture: null,
          email: email
        }
      };
      setUserProfiles(updatedProfiles);
      saveToStorage('pc-gamer-user-profiles', updatedProfiles);
    }
    
    // Login successful
    const userData = { name: foundUser.name, email: foundUser.email };
    setUser(userData);
    saveToStorage('pc-gamer-user-session', userData);
    showNotification(translations[language]?.loginSuccess || 'Connexion réussie!', 'success');
    return true;
  }, [registeredUsers, userProfiles, showNotification, language]);

  const logout = useCallback(() => {
    // Only log out user, keep admin session if active
    setUser(null);
    saveToStorage('pc-gamer-user-session', null);
    setCart([]);
    setWishlist([]);
    if (!isAdmin) {
      setCurrentPage('home');
    }
  }, [isAdmin]);

  const adminLogout = useCallback(() => {
    // Only log out admin, keep user session if active
    setIsAdmin(false);
    saveToStorage('pc-gamer-admin-session', false);
    if (currentPage === 'admin') {
      setCurrentPage('home');
    }
  }, [currentPage]);

  const adminLogin = useCallback(() => {
    // Admin login doesn't affect user session
    // User can stay logged in while admin is active
    setIsAdmin(true);
    saveToStorage('pc-gamer-admin-session', true);
    setCurrentPage('admin');
  }, []);

  const addProduct = useCallback((product) => {
    const newProduct = {
      ...product,
      id: 'p' + Date.now(),
      price: Number(product.price) || 0
    };
    setProducts(prev => [...prev, newProduct]);
    showNotification('Produit ajouté avec succès!', 'success');
  }, [showNotification]);

  const addCategory = useCallback((category) => {
    const newCategory = {
      ...category,
      id: category.id || category.name.toLowerCase().replace(/\s+/g, '-')
    };
    setCategories(prev => {
      if (prev.find(c => c.id === newCategory.id)) {
        showNotification('Cette catégorie existe déjà!', 'error');
        return prev;
      }
      return [...prev, newCategory];
    });
    showNotification('Catégorie ajoutée avec succès!', 'success');
  }, [showNotification]);

  const updateProduct = useCallback((product) => {
    setProducts(prev =>
      prev.map(p => (p.id === product.id ? product : p))
    );
    showNotification('Produit modifié!', 'success');
  }, [showNotification]);

  const deleteProduct = useCallback((productId) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
    showNotification('Produit supprimé!', 'success');
  }, [showNotification]);

  const cartTotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [cart]);

  const cartCount = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  }, [cart]);

  const filteredProducts = useMemo(() => {
    return selectedCategory === 'all'
      ? products
      : products.filter(p => p.category === selectedCategory);
  }, [products, selectedCategory]);

  // Save products to localStorage whenever they change
  useEffect(() => {
    saveToStorage('pc-gamer-products', products);
  }, [products]);

  // Save categories to localStorage whenever they change
  useEffect(() => {
    saveToStorage('pc-gamer-categories', categories);
  }, [categories]);

  // Save registered users to localStorage whenever they change
  useEffect(() => {
    saveToStorage('pc-gamer-users', registeredUsers);
  }, [registeredUsers]);

  // Save user profiles to localStorage whenever they change
  useEffect(() => {
    saveToStorage('pc-gamer-user-profiles', userProfiles);
  }, [userProfiles]);

  // Save comments to localStorage whenever they change
  useEffect(() => {
    saveToStorage('pc-gamer-comments', comments);
  }, [comments]);

  // Save admin notifications to localStorage whenever they change
  useEffect(() => {
    saveToStorage('pc-gamer-admin-notifications', adminNotifications);
  }, [adminNotifications]);

  // Track page visit on mount
  useEffect(() => {
    const trackVisit = () => {
      const now = new Date();
      const visitDate = now.toISOString().split('T')[0]; // YYYY-MM-DD
      
      setAnalytics(prev => {
        const newHistory = [...(prev?.visitsHistory || [])];
        const lastEntry = newHistory[newHistory.length - 1];
        
        // Only count new visit if it's a different day or first visit
        if (!lastEntry || lastEntry.date !== visitDate) {
          const updated = {
            ...prev,
            totalVisits: (prev?.totalVisits || 0) + 1,
            visitsHistory: [...newHistory, { date: visitDate, count: 1 }]
          };
          saveToStorage('pc-gamer-analytics', updated);
          return updated;
        } else {
          // Same day, increment count for today
          newHistory[newHistory.length - 1] = {
            ...lastEntry,
            count: lastEntry.count + 1
          };
          const updated = {
            ...prev,
            totalVisits: (prev?.totalVisits || 0) + 1,
            visitsHistory: newHistory
          };
          saveToStorage('pc-gamer-analytics', updated);
          return updated;
        }
      });
    };

    // Track visit after a small delay to avoid multiple counts on refresh
    const timeout = setTimeout(trackVisit, 1000);
    return () => clearTimeout(timeout);
  }, []); // Only run once on mount

  // Track online status
  useEffect(() => {
    const handleOnline = () => {
      setAnalytics(prev => {
        const updated = { ...prev, onlineStatus: true };
        saveToStorage('pc-gamer-analytics', updated);
        return updated;
      });
    };
    const handleOffline = () => {
      setAnalytics(prev => {
        const updated = { ...prev, onlineStatus: false };
        saveToStorage('pc-gamer-analytics', updated);
        return updated;
      });
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    setAnalytics(prev => {
      const updated = { ...prev, onlineStatus: navigator.onLine };
      return updated;
    });

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Theme effect - apply immediately on mount and changes
  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    }
    saveToStorage('pc-gamer-theme', theme);
  }, [theme]);

  // Language and Currency effects
  useEffect(() => {
    saveToStorage('pc-gamer-language', language);
    document.documentElement.setAttribute('lang', language);
    document.documentElement.setAttribute('dir', language === 'ar' ? 'rtl' : 'ltr');
  }, [language]);

  useEffect(() => {
    saveToStorage('pc-gamer-currency', currency);
  }, [currency]);

  // Translation helper
  const t = useCallback((key) => {
    return translations[language]?.[key] || translations['fr'][key] || key;
  }, [language]);

  // Price formatter
  const formatPrice = useCallback((price) => {
    const currencyData = currencies[currency];
    const convertedPrice = price * currencyData.rate;
    return `${convertedPrice.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 })} ${currencyData.symbol}`;
  }, [currency]);

  const trackWhatsAppClick = useCallback(() => {
    const now = new Date();
    const clickDate = now.toISOString().split('T')[0];
    
    setAnalytics(prev => {
      const newHistory = [...(prev?.whatsappHistory || [])];
      const lastEntry = newHistory[newHistory.length - 1];
      
      if (!lastEntry || lastEntry.date !== clickDate) {
        const updated = {
          ...prev,
          whatsappClicks: (prev?.whatsappClicks || 0) + 1,
          whatsappHistory: [...newHistory, { date: clickDate, count: 1 }]
        };
        saveToStorage('pc-gamer-analytics', updated);
        return updated;
      } else {
        newHistory[newHistory.length - 1] = {
          ...lastEntry,
          count: lastEntry.count + 1
        };
        const updated = {
          ...prev,
          whatsappClicks: (prev?.whatsappClicks || 0) + 1,
          whatsappHistory: newHistory
        };
        saveToStorage('pc-gamer-analytics', updated);
        return updated;
      }
    });
  }, []);

  // Comment functions
  const addComment = useCallback((productId, text) => {
    if (!user) {
      showNotification(translations[language]?.loginRequired || 'Veuillez vous connecter pour commenter', 'error');
      return false;
    }

    // Extract mentions from text (@username)
    const mentionRegex = /@(\w+)/g;
    const mentions = [];
    let match;
    while ((match = mentionRegex.exec(text)) !== null) {
      mentions.push(match[1].toLowerCase());
    }

    // Check if admin is mentioned
    const adminMentioned = mentions.some(m => m === 'admin' || m === 'administrator');

    const newComment = {
      id: 'c' + Date.now(),
      productId,
      userId: user.email,
      userName: userProfiles[user.email]?.name || user.name,
      userProfilePicture: userProfiles[user.email]?.profilePicture || null,
      text,
      mentions,
      status: 'pending', // pending, approved, rejected
      timestamp: new Date().toISOString(),
      parentCommentId: null,
      replies: []
    };

    setComments(prev => [...prev, newComment]);

    // Add admin notification if admin is mentioned
    if (adminMentioned) {
      const notification = {
        id: 'n' + Date.now(),
        type: 'mention',
        commentId: newComment.id,
        productId,
        userId: user.email,
        userName: userProfiles[user.email]?.name || user.name,
        text: `@admin ${text}`,
        timestamp: new Date().toISOString(),
        read: false
      };
      setAdminNotifications(prev => [...prev, notification]);
    }

    showNotification(translations[language]?.commentSubmitted || 'Commentaire soumis pour modération', 'success');
    return true;
  }, [user, userProfiles, showNotification, language]);

  const replyToComment = useCallback((parentCommentId, text) => {
    if (!user) {
      showNotification(translations[language]?.loginRequired || 'Veuillez vous connecter pour répondre', 'error');
      return false;
    }

    const parentComment = comments.find(c => c.id === parentCommentId);
    if (!parentComment) return false;

    // Extract mentions
    const mentionRegex = /@(\w+)/g;
    const mentions = [];
    let match;
    while ((match = mentionRegex.exec(text)) !== null) {
      mentions.push(match[1].toLowerCase());
    }

    const adminMentioned = mentions.some(m => m === 'admin' || m === 'administrator');

    const reply = {
      id: 'c' + Date.now(),
      productId: parentComment.productId,
      userId: user.email,
      userName: userProfiles[user.email]?.name || user.name,
      userProfilePicture: userProfiles[user.email]?.profilePicture || null,
      text,
      mentions,
      status: 'pending',
      timestamp: new Date().toISOString(),
      parentCommentId,
      replies: []
    };

    setComments(prev => prev.map(c => 
      c.id === parentCommentId 
        ? { ...c, replies: [...(c.replies || []), reply] }
        : c
    ));

    // Add admin notification if admin is mentioned
    if (adminMentioned) {
      const notification = {
        id: 'n' + Date.now(),
        type: 'mention',
        commentId: reply.id,
        productId: parentComment.productId,
        userId: user.email,
        userName: userProfiles[user.email]?.name || user.name,
        text: `@admin ${text}`,
        timestamp: new Date().toISOString(),
        read: false
      };
      setAdminNotifications(prev => [...prev, notification]);
    }

    showNotification(translations[language]?.replySubmitted || 'Réponse soumise pour modération', 'success');
    return true;
  }, [user, userProfiles, comments, showNotification, language]);

  const approveComment = useCallback((commentId) => {
    const updateCommentStatus = (commentList) => {
      return commentList.map(c => {
        if (c.id === commentId) {
          return { ...c, status: 'approved' };
        }
        if (c.replies && c.replies.length > 0) {
          return { ...c, replies: updateCommentStatus(c.replies) };
        }
        return c;
      });
    };

    setComments(prev => updateCommentStatus(prev));
    showNotification(translations[language]?.commentApproved || 'Commentaire approuvé', 'success');
  }, [showNotification, language]);

  const rejectComment = useCallback((commentId) => {
    const updateCommentStatus = (commentList) => {
      return commentList.map(c => {
        if (c.id === commentId) {
          return { ...c, status: 'rejected' };
        }
        if (c.replies && c.replies.length > 0) {
          return { ...c, replies: updateCommentStatus(c.replies) };
        }
        return c;
      });
    };

    setComments(prev => updateCommentStatus(prev));
    showNotification(translations[language]?.commentRejected || 'Commentaire rejeté', 'success');
  }, [showNotification, language]);

  const replyToMention = useCallback((notificationId, replyText) => {
    const notification = adminNotifications.find(n => n.id === notificationId);
    if (!notification) return false;

    // Create a reply comment
    const reply = {
      id: 'c' + Date.now(),
      productId: notification.productId,
      userId: 'admin',
      userName: 'Admin',
      userProfilePicture: null,
      text: replyText,
      mentions: [],
      status: 'approved', // Admin replies are auto-approved
      timestamp: new Date().toISOString(),
      parentCommentId: notification.commentId,
      replies: []
    };

    // Find and add reply to the comment
    const addReplyToComment = (commentList) => {
      return commentList.map(c => {
        if (c.id === notification.commentId) {
          return { ...c, replies: [...(c.replies || []), reply] };
        }
        if (c.replies && c.replies.length > 0) {
          return { ...c, replies: addReplyToComment(c.replies) };
        }
        return c;
      });
    };

    setComments(prev => addReplyToComment(prev));

    // Mark notification as read
    setAdminNotifications(prev => prev.map(n => 
      n.id === notificationId ? { ...n, read: true } : n
    ));

    showNotification(translations[language]?.replySent || 'Réponse envoyée', 'success');
    return true;
  }, [adminNotifications, comments, showNotification, language]);

  const updateUserProfile = useCallback((email, updates) => {
    const updatedProfiles = {
      ...userProfiles,
      [email]: {
        ...userProfiles[email],
        ...updates
      }
    };
    setUserProfiles(updatedProfiles);
    saveToStorage('pc-gamer-user-profiles', updatedProfiles);

    // Update user session if it's the current user
    if (user && user.email === email) {
      const updatedUser = {
        ...user,
        name: updates.name || user.name
      };
      setUser(updatedUser);
      saveToStorage('pc-gamer-user-session', updatedUser);
    }

    showNotification(translations[language]?.profileUpdated || 'Profil mis à jour', 'success');
  }, [userProfiles, user, showNotification, language]);

  const markNotificationAsRead = useCallback((notificationId) => {
    setAdminNotifications(prev => prev.map(n => 
      n.id === notificationId ? { ...n, read: true } : n
    ));
  }, []);

  const value = {
    currentPage,
    setCurrentPage,
    products,
    categories,
    filteredProducts,
    selectedCategory,
    setSelectedCategory,
    selectedProductId,
    setSelectedProductId,
    cart,
    cartTotal,
    cartCount,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    wishlist,
    addToWishlist,
    removeFromWishlist,
    user,
    isAdmin,
    login,
    register,
    logout,
    adminLogin,
    adminLogout,
    notification,
    showNotification,
    showCart,
    setShowCart,
    showWishlist,
    setShowWishlist,
    addProduct,
    updateProduct,
    deleteProduct,
    addCategory,
    config,
    setConfig,
    analytics,
    trackWhatsAppClick,
    theme,
    setTheme,
    language,
    setLanguage,
    currency,
    setCurrency,
    t,
    formatPrice,
    comments,
    userProfiles,
    adminNotifications,
    addComment,
    replyToComment,
    approveComment,
    rejectComment,
    replyToMention,
    updateUserProfile,
    markNotificationAsRead
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

