import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { CURRENT_USER } from '../data/mockData';
import { fetchPosts, fetchStories, fetchReels } from '../services/api';
import {
  getLikedPostIds,
  getSavedPostIds,
  setLiked,
  setSaved,
  getCommentsForPost,
  persistComment,
} from '../services/db';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [posts, setPosts] = useState([]);
  const [stories, setStories] = useState([]);
  const [reels, setReels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadData() {
      try {
        // Carga API REST + estado persistido en SQLite en paralelo
        const [apiPosts, apiStories, apiReels, likedIds, savedIds] = await Promise.all([
          fetchPosts(),
          fetchStories(),
          fetchReels(),
          getLikedPostIds(),
          getSavedPostIds(),
        ]);

        // Aplica estado persistido (likes/saves/comentarios del usuario) sobre los posts de la API
        const hydratedPosts = await Promise.all(
          apiPosts.map(async (post) => {
            const userComments = await getCommentsForPost(post.id);
            return {
              ...post,
              liked: likedIds.has(post.id),
              saved: savedIds.has(post.id),
              comments: [...post.comments, ...userComments],
            };
          })
        );

        setPosts(hydratedPosts);
        setStories(apiStories);
        setReels(apiReels);
      } catch (e) {
        setError('No se pudo cargar el contenido. Revisa tu conexión.');
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  const toggleLike = useCallback((postId) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        const newLiked = !post.liked;
        setLiked(postId, newLiked); // persiste en SQLite
        return {
          ...post,
          liked: newLiked,
          likes: newLiked ? post.likes + 1 : post.likes - 1,
        };
      })
    );
  }, []);

  const toggleSave = useCallback((postId) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        const newSaved = !post.saved;
        setSaved(postId, newSaved); // persiste en SQLite
        return { ...post, saved: newSaved };
      })
    );
  }, []);

  const toggleReelLike = useCallback((reelId) => {
    setReels((prev) =>
      prev.map((reel) => {
        if (reel.id !== reelId) return reel;
        return {
          ...reel,
          liked: !reel.liked,
          likes: reel.liked ? reel.likes - 1 : reel.likes + 1,
        };
      })
    );
  }, []);

  const markStorySeen = useCallback((storyId) => {
    setStories((prev) =>
      prev.map((s) => (s.id === storyId ? { ...s, seen: true } : s))
    );
  }, []);

  const addComment = useCallback((postId, text) => {
    if (!text.trim()) return;
    const newComment = {
      id: `c_${Date.now()}`,
      user: CURRENT_USER,
      text: text.trim(),
      likes: 0,
    };
    persistComment(postId, newComment); // persiste en SQLite
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? { ...post, comments: [...post.comments, newComment] }
          : post
      )
    );
  }, []);

  return (
    <AppContext.Provider
      value={{
        posts,
        stories,
        reels,
        currentUser: CURRENT_USER,
        loading,
        error,
        toggleLike,
        toggleSave,
        toggleReelLike,
        markStorySeen,
        addComment,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
