import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StatusBar,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { CURRENT_USER } from '../data/mockData';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

function formatCount(n) {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return String(n);
}

function CommentItem({ comment }) {
  return (
    <View style={styles.commentItem}>
      <Image source={{ uri: comment.user.avatar }} style={styles.commentAvatar} />
      <View style={styles.commentBody}>
        <Text style={styles.commentText}>
          <Text style={styles.commentUsername}>{comment.user.username} </Text>
          {comment.text}
        </Text>
        <View style={styles.commentMeta}>
          <Text style={styles.commentTime}>1d</Text>
          <TouchableOpacity>
            <Text style={styles.commentAction}>Me gusta</Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text style={styles.commentAction}>Responder</Text>
          </TouchableOpacity>
        </View>
      </View>
      <TouchableOpacity style={styles.commentLike}>
        <Ionicons name="heart-outline" size={12} color="#8E8E8E" />
        {comment.likes > 0 && (
          <Text style={styles.commentLikeCount}>{comment.likes}</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

export default function PostDetailScreen({ route, navigation }) {
  const { postId } = route.params;
  const { posts, toggleLike, toggleSave, addComment } = useApp();
  const post = posts.find((p) => p.id === postId);
  const [commentText, setCommentText] = useState('');
  const inputRef = useRef(null);

  if (!post) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={{ textAlign: 'center', marginTop: 40 }}>Post no encontrado</Text>
      </SafeAreaView>
    );
  }

  const handleSubmitComment = () => {
    if (commentText.trim()) {
      addComment(post.id, commentText);
      setCommentText('');
    }
  };

  const ListHeader = () => (
    <>
      {/* Post header */}
      <View style={styles.postHeader}>
        <TouchableOpacity style={styles.userRow}>
          <Image source={{ uri: post.user.avatar }} style={styles.postAvatar} />
          <View>
            <View style={styles.usernameRow}>
              <Text style={styles.postUsername}>{post.user.username}</Text>
              {post.user.verified && (
                <Ionicons name="checkmark-circle" size={13} color="#0095F6" style={{ marginLeft: 3 }} />
              )}
            </View>
            {post.location && <Text style={styles.postLocation}>{post.location}</Text>}
          </View>
        </TouchableOpacity>
        <TouchableOpacity>
          <Ionicons name="ellipsis-horizontal" size={20} color="#262626" />
        </TouchableOpacity>
      </View>

      {/* Post image */}
      <Image source={{ uri: post.image }} style={styles.postImage} resizeMode="cover" />

      {/* Actions */}
      <View style={styles.actionsRow}>
        <View style={styles.leftActions}>
          <TouchableOpacity onPress={() => toggleLike(post.id)} style={styles.actionBtn}>
            <Ionicons
              name={post.liked ? 'heart' : 'heart-outline'}
              size={26}
              color={post.liked ? '#ED4956' : '#262626'}
            />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => inputRef.current?.focus()} style={styles.actionBtn}>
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
      <Text style={styles.likes}>{formatCount(post.likes)} Me gusta</Text>

      {/* Caption */}
      <View style={styles.captionRow}>
        <Text style={styles.captionText}>
          <Text style={styles.captionUsername}>{post.user.username} </Text>
          {post.caption}
        </Text>
      </View>
      <Text style={styles.timeAgo}>Hace {post.timeAgo}</Text>

      {/* Comments title */}
      <View style={styles.commentsDivider}>
        <Text style={styles.commentsTitle}>Comentarios</Text>
      </View>
    </>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* Navigation header */}
      <View style={styles.navHeader}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#262626" />
        </TouchableOpacity>
        <Text style={styles.navTitle}>Publicación</Text>
        <TouchableOpacity>
          <Ionicons name="ellipsis-horizontal" size={24} color="#262626" />
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={90}
      >
        <FlatList
          data={post.comments}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <CommentItem comment={item} />}
          ListHeaderComponent={ListHeader}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        />

        {/* Comment input */}
        <View style={styles.inputContainer}>
          <Image source={{ uri: CURRENT_USER.avatar }} style={styles.inputAvatar} />
          <TextInput
            ref={inputRef}
            style={styles.textInput}
            placeholder="Añade un comentario..."
            placeholderTextColor="#8E8E8E"
            value={commentText}
            onChangeText={setCommentText}
            multiline
            returnKeyType="send"
            onSubmitEditing={handleSubmitComment}
          />
          {commentText.trim().length > 0 && (
            <TouchableOpacity onPress={handleSubmitComment} style={styles.sendBtn}>
              <Text style={styles.sendBtnText}>Publicar</Text>
            </TouchableOpacity>
          )}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  navHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: '#DBDBDB',
  },
  backBtn: {
    padding: 2,
  },
  navTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#262626',
  },
  postHeader: {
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
  postAvatar: {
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
  postUsername: {
    fontWeight: '600',
    fontSize: 13.5,
    color: '#262626',
  },
  postLocation: {
    fontSize: 11,
    color: '#262626',
    marginTop: 1,
  },
  postImage: {
    width: SCREEN_WIDTH,
    height: SCREEN_WIDTH,
  },
  actionsRow: {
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
  likes: {
    fontWeight: '600',
    fontSize: 13.5,
    color: '#262626',
    paddingHorizontal: 12,
    marginBottom: 4,
  },
  captionRow: {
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
  },
  timeAgo: {
    paddingHorizontal: 12,
    color: '#8E8E8E',
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.3,
    marginBottom: 12,
  },
  commentsDivider: {
    borderTopWidth: 0.5,
    borderTopColor: '#DBDBDB',
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  commentsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#262626',
  },
  commentItem: {
    flexDirection: 'row',
    paddingHorizontal: 14,
    paddingVertical: 10,
    alignItems: 'flex-start',
  },
  commentAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    marginRight: 10,
  },
  commentBody: {
    flex: 1,
  },
  commentText: {
    fontSize: 13.5,
    color: '#262626',
    lineHeight: 19,
  },
  commentUsername: {
    fontWeight: '600',
  },
  commentMeta: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 4,
  },
  commentTime: {
    fontSize: 12,
    color: '#8E8E8E',
  },
  commentAction: {
    fontSize: 12,
    color: '#8E8E8E',
    fontWeight: '600',
  },
  commentLike: {
    alignItems: 'center',
    marginLeft: 8,
    paddingTop: 2,
  },
  commentLikeCount: {
    fontSize: 10,
    color: '#8E8E8E',
    marginTop: 2,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderTopWidth: 0.5,
    borderTopColor: '#DBDBDB',
    backgroundColor: '#fff',
  },
  inputAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    marginRight: 10,
  },
  textInput: {
    flex: 1,
    fontSize: 14,
    color: '#262626',
    maxHeight: 80,
    paddingVertical: 4,
  },
  sendBtn: {
    marginLeft: 10,
    paddingHorizontal: 4,
  },
  sendBtnText: {
    color: '#0095F6',
    fontWeight: '700',
    fontSize: 14,
  },
});
