import React, { useState, useCallback } from 'react';
import './App.css';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import ThemeToggle from './components/ThemeToggle';
import PostList from './components/PostList';
import PostSearch from './components/PostSearch';
import PostDetails from './components/PostDetails';
import usePosts from './hooks/usePosts';
import useLocalStorage from './hooks/useLocalStorage';

function BlogApp() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  const [infiniteScroll, setInfiniteScroll] = useLocalStorage('blog-infinite-scroll', true);
  const { isDark } = useTheme();

  const { posts, loading, error, hasMore, selectedPost, setSelectedPost, loadMore, availableTags } = usePosts({
    searchTerm,
    tag: selectedTag,
    limit: 10,
    infinite: infiniteScroll,
  });

  const handleSearch = useCallback((term) => {
    setSearchTerm(term);
    setSelectedTag('');
  }, []);

  const handleTagSelect = useCallback((tag) => {
    setSelectedTag(tag);
    setSearchTerm('');
  }, []);

  const handlePostClick = useCallback((post) => {
    setSelectedPost(post);
  }, [setSelectedPost]);

  const handleCloseDetails = useCallback(() => {
    setSelectedPost(null);
  }, [setSelectedPost]);

  const appClass = isDark ? 'bg-dark text-light min-vh-100' : 'min-vh-100';

  return (
    <div className={appClass}>
      <div className="container py-4">
        <header className="pb-3 mb-4 border-bottom">
          <div className="d-flex justify-content-between align-items-center">
            <h1 className="display-5 fw-bold">Blog</h1>
            <div className="d-flex gap-2 align-items-center">
              <button
                className={`btn btn-sm ${isDark ? 'btn-outline-light' : 'btn-outline-secondary'}`}
                onClick={() => setInfiniteScroll(prev => !prev)}
                title={infiniteScroll ? 'Passer en pagination' : 'Passer en défilement infini'}
              >
                {infiniteScroll ? '📄 Pagination' : '∞ Infini'}
              </button>
              <ThemeToggle />
            </div>
          </div>
        </header>

        <main>
          <PostSearch
            onSearch={handleSearch}
            onTagSelect={handleTagSelect}
            availableTags={availableTags}
            selectedTag={selectedTag}
          />

          {error && (
            <div className="alert alert-danger" role="alert">
              Erreur : {error}
            </div>
          )}

          {selectedPost && (
            <PostDetails
              post={selectedPost}
              onClose={handleCloseDetails}
              onTagClick={handleTagSelect}
            />
          )}

          <PostList
            posts={posts}
            loading={loading}
            hasMore={hasMore}
            onLoadMore={loadMore}
            onPostClick={handlePostClick}
            onTagClick={handleTagSelect}
            infiniteScroll={infiniteScroll}
          />
        </main>

        <footer className={`pt-3 mt-4 text-center border-top ${isDark ? 'text-light' : ''}`}>
          <p>TP React Hooks - Blog &middot; {new Date().getFullYear()}</p>
        </footer>
      </div>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <BlogApp />
    </ThemeProvider>
  );
}

export default App;
