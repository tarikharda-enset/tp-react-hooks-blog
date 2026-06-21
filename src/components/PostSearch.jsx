import React, { useState, useCallback } from 'react';
import { useTheme } from '../context/ThemeContext';

/**
 * Composant de recherche de posts
 * @param {Object} props - Propriétés du composant
 * @param {Function} props.onSearch - Fonction appelée lors de la saisie
 * @param {Function} props.onTagSelect - Fonction appelée lors de la sélection d'un tag
 * @param {Array} props.availableTags - Liste des tags disponibles
 * @param {string} props.selectedTag - Tag actuellement sélectionné
 */
function PostSearch({ onSearch, onTagSelect, availableTags = [], selectedTag = '' }) {
  const [searchInput, setSearchInput] = useState('');
  const { isDark } = useTheme();

  const handleSearchChange = useCallback((e) => {
    const value = e.target.value;
    setSearchInput(value);
    onSearch(value);
  }, [onSearch]);

  const clearSearch = () => {
    setSearchInput('');
    onSearch('');
  };

  const inputClass = `form-control ${isDark ? 'bg-dark text-light border-secondary' : ''}`;
  const spanClass = `input-group-text ${isDark ? 'bg-dark text-light border-secondary' : ''}`;

  return (
    <div className="mb-4">
      <div className="row">
        <div className="col-md-8 mb-3 mb-md-0">
          <div className="input-group">
            <span className={spanClass}>
              <i className="bi bi-search"></i>
            </span>
            <input
              type="text"
              className={inputClass}
              placeholder="Rechercher des articles..."
              value={searchInput}
              onChange={handleSearchChange}
              aria-label="Rechercher"
            />
            {searchInput && (
              <button
                className={`btn ${isDark ? 'btn-outline-light' : 'btn-outline-secondary'}`}
                onClick={clearSearch}
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {availableTags.length > 0 && (
          <div className="col-md-4">
            <select
              className={`form-select ${isDark ? 'bg-dark text-light border-secondary' : ''}`}
              value={selectedTag}
              onChange={e => onTagSelect(e.target.value)}
            >
              <option value="">Tous les tags</option>
              {availableTags.map(tag => (
                <option key={tag} value={tag}>{tag}</option>
              ))}
            </select>
          </div>
        )}
      </div>
    </div>
  );
}

export default React.memo(PostSearch);
