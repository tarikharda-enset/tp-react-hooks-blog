import React, { useMemo } from 'react';
// feat: ex03
import { useTheme } from '../context/ThemeContext';

/**
 * Composant d'affichage détaillé d'un post
 * @param {Object} props - Propriétés du composant
 * @param {Object} props.post - Le post à afficher
 * @param {Function} props.onClose - Fonction pour fermer les détails
 * @param {Function} props.onTagClick - Fonction appelée lors du clic sur un tag
 */

function PostDetails({ post, onClose, onTagClick }) {
  // feat: ex03 
  const { isDark } = useTheme();

  const classes = useMemo(() => ({
    card: isDark ? 'card bg-dark text-light border-secondary' : 'card',
    badge: isDark ? 'badge bg-secondary me-1' : 'badge bg-primary me-1',
    button: isDark ? 'btn btn-sm btn-outline-light' : 'btn btn-sm btn-outline-secondary',
  }), [isDark]);

  if (!post) return null;

  return (
    <div className={`${classes.card} mb-4`}>
      <div className="card-header d-flex justify-content-between align-items-center">
        <h5 className="card-title mb-0">{post.title}</h5>
        <button className={classes.button} onClick={onClose} aria-label="Fermer">
          <i className="bi bi-x-lg"></i>
        </button>
      </div>

      <div className="card-body">
        //feat: ex04
        <p className="card-text">{post.body}</p>

        <div className="d-flex gap-3 text-muted small mb-3">
          <span>👤 Utilisateur #{post.userId}</span>
          <span>❤️ {post.reactions?.likes ?? post.reactions ?? 0} réactions</span>
          {post.views && <span>👁 {post.views} vues</span>}
        </div>

        {post.tags?.length > 0 && (
          <div>
            {post.tags.map(tag => (
              <span
                key={tag}
                className={classes.badge}
                style={{ cursor: 'pointer' }}
                onClick={() => onTagClick?.(tag)}
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

//feat : ex03
export default React.memo(PostDetails);
