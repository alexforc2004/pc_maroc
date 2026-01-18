import { useState } from 'react';
import { useApp } from '../hooks/useApp';
import ProductCard from '../components/ProductCard';

const ProductDetailPage = () => {
  const { 
    products, 
    categories, 
    selectedProductId, 
    user, 
    addToCart, 
    wishlist, 
    addToWishlist, 
    removeFromWishlist, 
    setCurrentPage, 
    t, 
    formatPrice,
    comments,
    userProfiles,
    addComment,
    replyToComment,
    language
  } = useApp();
  
  const [commentText, setCommentText] = useState('');
  const [replyTexts, setReplyTexts] = useState({});
  const [showReplyBox, setShowReplyBox] = useState(null);
  const product = products.find(p => p.id === selectedProductId);

  if (!product) {
    return (
      <div className="min-h-full flex items-center justify-center fade-in">
        <div className="text-center">
          <p className="text-gray-400 text-xl mb-4">{t('productNotFound') || 'Produit non trouvé'}</p>
          <button
            onClick={() => setCurrentPage('products')}
            className="px-6 py-3 cyber-button text-[#0a0a1a] rounded-xl font-bold"
          >
            {t('backToProducts') || 'Retour aux produits'}
          </button>
        </div>
      </div>
    );
  }

  const isInWishlist = wishlist.some(item => item.id === product.id);
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  // Get approved comments for this product
  const productComments = comments
    .filter(c => c.productId === product.id && c.status === 'approved' && !c.parentCommentId)
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    if (addComment(product.id, commentText.trim())) {
      setCommentText('');
    }
  };

  const handleReplySubmit = (parentCommentId) => {
    const replyText = replyTexts[parentCommentId];
    if (!replyText || !replyText.trim()) return;
    if (replyToComment(parentCommentId, replyText.trim())) {
      setReplyTexts({ ...replyTexts, [parentCommentId]: '' });
      setShowReplyBox(null);
    }
  };

  const formatMentions = (text) => {
    const parts = text.split(/(@\w+)/g);
    return parts.map((part, index) => {
      if (part.startsWith('@')) {
        return (
          <span key={index} className="text-[#00ff88] font-semibold">
            {part}
          </span>
        );
      }
      return part;
    });
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString(language === 'ar' ? 'ar' : language === 'fr' ? 'fr' : 'en', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-full py-8 px-4 fade-in">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-8">
          <button onClick={() => setCurrentPage('home')} className="hover:text-[#00ff88]">{t('home')}</button>
          <span>/</span>
          <button onClick={() => setCurrentPage('products')} className="hover:text-[#00ff88]">{t('products')}</button>
          <span>/</span>
          <span className="text-[#00ff88]">{product.title}</span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="gradient-border rounded-3xl overflow-hidden">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-96 lg:h-[500px] object-cover"
              loading="lazy"
              onError={(e) => { e.target.src = ''; e.target.alt = 'Image non disponible'; e.target.className = 'w-full h-96 lg:h-[500px] bg-[#1a1a2e] flex items-center justify-center'; }}
            />
          </div>
          {/* Product Info */}
          <div>
            <div className="inline-block px-3 py-1 bg-[#00ff88]/20 text-[#00ff88] rounded-full text-sm font-medium mb-4">
              {categories.find(c => c.id === product.category)?.name || product.category}
            </div>
            <h1 className="font-orbitron text-3xl lg:text-4xl font-bold mb-4">{product.title}</h1>
            <p className="text-gray-400 text-lg mb-6">{product.description}</p>
            <div className="flex items-baseline gap-4 mb-8">
              <span className="font-orbitron text-4xl font-bold text-[#00ff88]">{formatPrice(product.price)}</span>
            </div>
            <div className="flex flex-wrap gap-4 mb-8">
              <button
                onClick={() => addToCart(product)}
                className="flex-1 py-4 cyber-button text-[#0a0a1a] rounded-xl font-bold text-lg flex items-center justify-center gap-2"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
                </svg>
                {t('addToCart')}
              </button>
              <button
                onClick={() => isInWishlist ? removeFromWishlist(product.id) : addToWishlist(product)}
                className={`p-4 rounded-xl ${
                  isInWishlist ? 'bg-[#ff6b6b] text-white' : 'bg-[#1a1a2e] text-gray-300 hover:text-[#ff6b6b]'
                } transition-all`}
              >
                <svg className="w-6 h-6" fill={isInWishlist ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                </svg>
              </button>
            </div>
            {/* Features */}
            <div className="gradient-border rounded-2xl p-6">
              <h3 className="font-bold text-lg mb-4 text-[#00ff88]">Avantages</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-center gap-3">
                  Garantie 2 ans
                </li>
                <li className="flex items-center gap-3">
                  Livraison gratuite au Maroc
                </li>
                <li className="flex items-center gap-3">
                  Support technique 24/7
                </li>
                <li className="flex items-center gap-3">
                  Produit 100% authentique
                </li>
              </ul>
            </div>
          </div>
        </div>
        {/* Comments Section */}
        <div className="mt-16">
          <h2 className="font-orbitron text-2xl font-bold mb-8">
            <span className="text-white">{t('comments')}</span>
          </h2>

          {/* Comment Form */}
          {user ? (
            <div className="gradient-border rounded-2xl p-6 mb-8">
              <form onSubmit={handleCommentSubmit} className="space-y-4">
                <textarea
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder={t('writeComment')}
                  rows="3"
                  className="w-full px-4 py-3 bg-[#1a1a2e] border border-[#00ff88]/30 rounded-xl focus:outline-none focus:border-[#00ff88] text-white placeholder-gray-500 resize-none"
                />
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <p className="text-gray-400 text-sm">{t('mentionUser')}</p>
                    <span className="text-[#00ff88] text-sm font-semibold">@admin</span>
                    <span className="text-gray-500 text-xs">({t('mentionAdminHint')})</span>
                  </div>
                  <button
                    type="submit"
                    className="px-6 py-2 cyber-button text-[#0a0a1a] rounded-lg font-bold"
                  >
                    {t('postComment')}
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="gradient-border rounded-2xl p-6 mb-8 text-center">
              <p className="text-gray-400 mb-4">{t('loginToComment')}</p>
              <button
                onClick={() => setCurrentPage('login')}
                className="px-6 py-2 cyber-button text-[#0a0a1a] rounded-lg font-bold"
              >
                {t('login')}
              </button>
            </div>
          )}

          {/* Comments List */}
          {productComments.length === 0 ? (
            <div className="gradient-border rounded-2xl p-8 text-center">
              <p className="text-gray-400">{t('noComments')}</p>
            </div>
          ) : (
            <div className="space-y-6">
              {productComments.map(comment => {
                const profile = userProfiles[comment.userId];
                const commentReplies = (comment.replies || []).filter(r => r.status === 'approved');
                
                return (
                  <div key={comment.id} className="gradient-border rounded-2xl p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#00ff88]/30 bg-[#1a1a2e] flex items-center justify-center flex-shrink-0">
                        {comment.userProfilePicture ? (
                          <img
                            src={comment.userProfilePicture}
                            alt={comment.userName}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-xl font-bold text-[#00ff88]">
                            {comment.userName.charAt(0).toUpperCase()}
                          </div>
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-bold text-white">{comment.userName}</h4>
                          <span className="text-gray-400 text-sm">{formatDate(comment.timestamp)}</span>
                        </div>
                        <p className="text-gray-300 whitespace-pre-wrap">{formatMentions(comment.text)}</p>
                        {user && (
                          <button
                            onClick={() => setShowReplyBox(showReplyBox === comment.id ? null : comment.id)}
                            className="mt-3 text-[#00ff88] hover:text-[#00d4ff] text-sm font-medium"
                          >
                            {t('reply')}
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Reply Form */}
                    {showReplyBox === comment.id && user && (
                      <div className="ml-16 mt-4 p-4 bg-[#1a1a2e] rounded-xl">
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            handleReplySubmit(comment.id);
                          }}
                          className="space-y-3"
                        >
                          <textarea
                            value={replyTexts[comment.id] || ''}
                            onChange={(e) => setReplyTexts({ ...replyTexts, [comment.id]: e.target.value })}
                            placeholder={`${t('reply')} @${comment.userName} ${t('or')} @admin`}
                            rows="2"
                            className="w-full px-4 py-2 bg-[#0a0a1a] border border-[#00ff88]/30 rounded-lg focus:outline-none focus:border-[#00ff88] text-white placeholder-gray-500 resize-none text-sm"
                          />
                          <p className="text-gray-500 text-xs mt-1">
                            {t('tip')}: {t('useAtAdminToMention')}
                          </p>
                          <div className="flex gap-2">
                            <button
                              type="submit"
                              className="px-4 py-1.5 bg-[#00ff88] text-[#0a0a1a] rounded-lg font-bold text-sm hover:bg-[#00d4ff] transition-colors"
                            >
                              {t('postComment')}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setShowReplyBox(null);
                                setReplyTexts({ ...replyTexts, [comment.id]: '' });
                              }}
                              className="px-4 py-1.5 bg-gray-700 text-white rounded-lg font-bold text-sm hover:bg-gray-600 transition-colors"
                            >
                              {t('cancel')}
                            </button>
                          </div>
                        </form>
                      </div>
                    )}

                    {/* Replies */}
                    {commentReplies.length > 0 && (
                      <div className="ml-16 mt-4 space-y-4">
                        {commentReplies.map(reply => {
                          const replyProfile = userProfiles[reply.userId];
                          return (
                            <div key={reply.id} className="flex items-start gap-3 p-4 bg-[#1a1a2e] rounded-xl">
                              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#00ff88]/30 bg-[#0a0a1a] flex items-center justify-center flex-shrink-0">
                                {reply.userProfilePicture ? (
                                  <img
                                    src={reply.userProfilePicture}
                                    alt={reply.userName}
                                    className="w-full h-full object-cover"
                                  />
                                ) : (
                                  <div className="w-full h-full flex items-center justify-center text-lg font-bold text-[#00ff88]">
                                    {reply.userName.charAt(0).toUpperCase()}
                                  </div>
                                )}
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <h5 className="font-semibold text-white text-sm">{reply.userName}</h5>
                                  <span className="text-gray-400 text-xs">{formatDate(reply.timestamp)}</span>
                                </div>
                                <p className="text-gray-300 text-sm whitespace-pre-wrap">{formatMentions(reply.text)}</p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="font-orbitron text-2xl font-bold mb-8">
              <span className="text-white">{t('relatedProducts') || 'Produits Similaires'}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetailPage;

