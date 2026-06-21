import React from 'react';

//feat:Ex03
import { useTheme } from '../context/ThemeContext';

/**
 * Composant d'indicateur de chargement
 */
function LoadingSpinner() {
  //feat:Ex03
  const { isDark } = useTheme();

  return (
    <div className="d-flex justify-content-center my-4">
      <div
        className={`spinner-border ${isDark ? 'text-light' : 'text-dark'}`}
        role="status"
      >
        <span className="visually-hidden">Chargement...</span>
      </div>
    </div>
  );
}

export default LoadingSpinner;
