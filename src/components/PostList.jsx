import React, { useCallback } from 'react';
//ex : ex03
import { useTheme } from '../context/ThemeContext';
import useIntersectionObserver from '../hooks/useIntersectionObserver';
import LoadingSpinner from './LoadingSpinner';

/**
 * Composant d'affichage de la liste des posts
 * @param {Object} props - Propriétés du composant
 * @param {Array} props.posts - Liste des posts à afficher
 * @param {boolean} props.loading - Indicateur de chargement
 * @param {boolean} props.hasMore - Indique s'il y a plus de posts à charger
 * @param {Function} props.onLoadMore - Fonction pour charger plus de posts
 * @param {Function} props.onPostClick - Fonction appelée au clic sur un post
 * @param {Function} props.onTagClick - Fonction appelée au clic sur un tag
 * @param {boolean} props.infiniteScroll - Mode de défilement infini activé ou non
 */
function PostList({ posts = [], loading = false, hasMore = false, onLoadMore, onPostClick, onTagClick, infiniteScroll = true }) {
  //feat : ex03 / ex04
  const { isDark } = useTheme();
  const [sentinelRef, isVisible] = useIntersectionObserver({ enabled: infiniteScroll && hasMore && !loading });

  React.useEffect(() => {
    if (isVisible && hasMore && !loading) onLoadMore?.();
  }, [isVisible, hasMore, loading]);

  const handlePostClick = useCallback((post) => {
    onPostClick?.(post);
  }, [onPostClick]);

  const handleTagClick = useCallback((e, tag) => {
    e.stopPropagation();
    onTagClick?.(tag);
  }, [onTagClick]);

  const cardClass = isDark ? 'card bg-dark text-light border-secondary' : 'card';
  const badgeClass = isDark ? 'badge bg-secondary me-1' : 'badge bg-primary me-1';

  if (!loading && posts.length === 0) {
    return <p className="text-center text-muted mt-5">Aucun post trouvé.</p>;
  }

  return (
    <div className="post-list">
      <div className="row row-cols-1 row-cols-md-2 g-4 mb-4">
        {posts.map(post => (
          <div key={post.id} className="col">
            <div className={`${cardClass} h-100`} style={{ cursor: 'pointer' }} onClick={() => handlePostClick(post)}>
              <div className="card-body">
                <h5 className="card-title">{post.title}</h5>
                <p className="card-text small">{post.body?.slice(0, 100)}...</p>
                <div className="mt-2">
                  {post.tags?.map(tag => (
                    <span
                      key={tag}
                      className={badgeClass}
                      onClick={e => handleTagClick(e, tag)}
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="card-footer text-muted small d-flex justify-content-between">
                <span>❤️ {post.reactions?.likes ?? post.reactions ?? 0}</span>
                <span>Post #{post.id}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {loading && <LoadingSpinner />}

      {infiniteScroll ? (
        <div ref={sentinelRef} style={{ height: 1 }} />
      ) : (
        hasMore && !loading && (
          <div className="text-center mb-4">
            <button className={`btn ${isDark ? 'btn-outline-light' : 'btn-outline-dark'}`} onClick={onLoadMore}>
              Charger plus
            </button>
          </div>
        )
      )}
    </div>
  );
}

export default React.memo(PostList);
