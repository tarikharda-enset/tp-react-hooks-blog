import { useState, useEffect, useCallback, useMemo } from 'react';
import useDebounce from './useDebounce';

function usePosts({ searchTerm = '', tag = '', limit = 10, infinite = true } = {}) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [total, setTotal] = useState(0);
  const [skip, setSkip] = useState(0);
  const [selectedPost, setSelectedPost] = useState(null);

  const debouncedSearch = useDebounce(searchTerm, 500);

  const buildApiUrl = useCallback((currentSkip = 0) => {
    if (tag) return `https://dummyjson.com/posts/tag/${tag}`;
    if (debouncedSearch) return `https://dummyjson.com/posts/search?q=${debouncedSearch}&limit=${limit}&skip=${currentSkip}`;
    return `https://dummyjson.com/posts?limit=${limit}&skip=${currentSkip}`;
  }, [debouncedSearch, tag, limit]);

  const fetchPosts = useCallback(async (reset = false) => {
    try {
      setLoading(true);
      setError(null);
      const currentSkip = reset ? 0 : skip;
      const res = await fetch(buildApiUrl(currentSkip));
      if (!res.ok) throw new Error('Failed to fetch posts');
      const data = await res.json();
      setPosts(prev => reset ? data.posts : [...prev, ...data.posts]);
      setTotal(data.total);
      setSkip(currentSkip + data.posts.length);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [buildApiUrl, skip]);

  useEffect(() => {
    setPosts([]);
    setSkip(0);
    setSelectedPost(null);
    fetchPosts(true);
  }, [debouncedSearch, tag]);

  const loadMore = useCallback(() => {
    if (!loading && skip < total) fetchPosts(false);
  }, [loading, skip, total, fetchPosts]);

  const availableTags = useMemo(() => {
    const allTags = posts.flatMap(p => p.tags || []);
    return [...new Set(allTags)].sort();
  }, [posts]);

  const fetchPostById = useCallback(async (id) => {
    try {
      setLoading(true);
      const res = await fetch(`https://dummyjson.com/posts/${id}`);
      if (!res.ok) throw new Error('Failed to fetch post');
      const data = await res.json();
      setSelectedPost(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    posts,
    loading,
    error,
    total,
    hasMore: skip < total,
    selectedPost,
    setSelectedPost,
    loadMore,
    availableTags,
    fetchPostById,
  };
}

export default usePosts;
