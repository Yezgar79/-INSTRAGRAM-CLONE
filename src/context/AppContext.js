import React, { createContext, useContext, useState, useCallback } from 'react';
import { POSTS, STORIES, REELS, CURRENT_USER } from '../data/mockData';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [posts, setPosts] = useState(POSTS);
  const [stories, setStories] = useState(STORIES);
  const [reels, setReels] = useState(REELS);

  const toggleLike = useCallback((postId) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        return {
          ...post,
          liked: !post.liked,
          likes: post.liked ? post.likes - 1 : post.likes + 1,
        };
      })
    );
  }, []);

  const toggleSave = useCallback((postId) => {
    setPosts((prev) =>
      prev.map((post) => (post.id === postId ? { ...post, saved: !post.saved } : post))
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
