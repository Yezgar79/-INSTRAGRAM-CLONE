import React, { useRef, useState, useCallback } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

function formatCount(n) {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}k`;
  return String(n);
}

export default function PostCard({ post, onPress }) {
  const { toggleLike, toggleSave } = useApp();
  const heartScale = useRef(new Animated.Value(1)).current;
  const heartOpacity = useRef(new Animated.Value(0)).current;
  const lastTap = useRef(null);
  const [captionExpanded, setCaptionExpanded] = useState(false);

  const animateHeart = useCallback(() => {
    heartOpacity.setValue(1);
    heartScale.setValue(0.3);
    Animated.sequence([
      Animated.spring(heartScale, { toValue: 1.3, useNativeDriver: true }),
      Animated.timing(heartScale, { toValue: 1, duration: 100, useNativeDriver: true }),
      Animated.delay(600),
      Animated.timing(heartOpacity, { toValue: 0, duration: 300, useNativeDriver: true }),
    ]).start();
  }, [heartScale, heartOpacity]);

  const handleDoubleTap = useCallback(() => {
    const now = Date.now();
    if (lastTap.current && now - lastTap.current < 300) {
      if (!post.liked) {
        toggleLike(post.id);
      }
      animateHeart();
    }
    lastTap.current = now;
  }, [post.id, post.liked, toggleLike, animateHeart]);

  const shortCaption = post.caption.length > 100 && !captionExpanded
    ? post.caption.slice(0, 100) + '...'
    : post.caption;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.userRow}>
          <Image source={{ uri: post.user.avatar }} style={styles.avatar} />
          <View>
            <View style={styles.usernameRow}>
              <Text style={styles.username}>{post.user.username}</Text>
              {post.user.verified && (
                <Ionicons name="checkmark-circle" size={13} color="#0095F6" style={styles.verified} />
              )}
            </View>
            {post.location && (
              <Text style={styles.location}>{post.location}</Text>
            )}
          </View>
        </TouchableOpacity>
        <TouchableOpacity hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
          <Ionicons name="ellipsis-horizontal" size={20} color="#262626" />
        </TouchableOpacity>
      </View>

      {/* Image with double-tap */}
      <TouchableOpacity activeOpacity={1} onPress={handleDoubleTap}>
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: post.image }}
            style={styles.postImage}
            resizeMode="cover"
          />
          <Animated.View
            style={[styles.heartOverlay, { opacity: heartOpacity, transform: [{ scale: heartScale }] }]}
            pointerEvents="none"
          >
            <Ionicons name="heart" size={80} color="#fff" />
          </Animated.View>
        </View>
      </TouchableOpacity>

      {/* Actions */}
      <View style={styles.actions}>
        <View style={styles.leftActions}>
          <TouchableOpacity onPress={() => toggleLike(post.id)} style={styles.actionBtn}>
            <Ionicons
              name={post.liked ? 'heart' : 'heart-outline'}
              size={26}
              color={post.liked ? '#ED4956' : '#262626'}
            />
          </TouchableOpacity>
          <TouchableOpacity onPress={onPress} style={styles.actionBtn}>
            <Ionicons name="chatbubble-outline" size={24} color="#262626" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
            <Ionicons name="paper-plane-outline" size={24} color="#262626" />
          </TouchableOpacity>
        </View>
        <TouchableOpacity onPress={() => toggleSave(post.id)}>
          <Ionicons
            name={post.saved ? 'bookmark' : 'bookmark-outline'}
            size={24}
            color="#262626"
          />
        </TouchableOpacity>
      </View>

      {/* Likes */}
      <View style={styles.likesRow}>
        <Text style={styles.likes}>{formatCount(post.likes)} likes</Text>
      </View>

      {/* Caption */}
      <View style={styles.captionRow}>
        <Text style={styles.captionUsername}>{post.user.username} </Text>
        <Text style={styles.captionText}>
          {shortCaption}
          {post.caption.length > 100 && !captionExpanded && (
            <Text style={styles.moreText} onPress={() => setCaptionExpanded(true)}> más</Text>
          )}
        </Text>
      </View>

      {/* Comments preview */}
      {post.comments.length > 0 && (
        <TouchableOpacity onPress={onPress}>
          <Text style={styles.viewComments}>
            Ver los {post.comments.length} comentarios
          </Text>
        </TouchableOpacity>
      )}

      {/* Time ago */}
      <Text style={styles.timeAgo}>Hace {post.timeAgo}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    marginBottom: 8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    marginRight: 10,
    borderWidth: 0.5,
    borderColor: '#DBDBDB',
  },
  usernameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  username: {
    fontWeight: '600',
    fontSize: 13.5,
    color: '#262626',
  },
  verified: {
    marginLeft: 3,
  },
  location: {
    fontSize: 11,
    color: '#262626',
    marginTop: 1,
  },
  imageContainer: {
    width: SCREEN_WIDTH,
    height: SCREEN_WIDTH,
    position: 'relative',
  },
  postImage: {
    width: SCREEN_WIDTH,
    height: SCREEN_WIDTH,
  },
  heartOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  leftActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionBtn: {
    marginRight: 14,
  },
  likesRow: {
    paddingHorizontal: 12,
    marginBottom: 4,
  },
  likes: {
    fontWeight: '600',
    fontSize: 13.5,
    color: '#262626',
  },
  captionRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
    marginBottom: 4,
  },
  captionUsername: {
    fontWeight: '600',
    fontSize: 13.5,
    color: '#262626',
  },
  captionText: {
    fontSize: 13.5,
    color: '#262626',
    flexShrink: 1,
  },
  moreText: {
    color: '#8E8E8E',
    fontSize: 13.5,
  },
  viewComments: {
    paddingHorizontal: 12,
    color: '#8E8E8E',
    fontSize: 13.5,
    marginBottom: 4,
  },
  timeAgo: {
    paddingHorizontal: 12,
    color: '#8E8E8E',
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.3,
    marginBottom: 12,
  },
});
