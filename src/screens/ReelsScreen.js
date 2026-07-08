import React, { useRef, useCallback } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useApp } from '../context/AppContext';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

function formatCount(n) {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return String(n);
}

function ReelItem({ reel, onLike }) {
  return (
    <View style={styles.reelContainer}>
      {/* Background thumbnail */}
      <Image source={{ uri: reel.thumbnail }} style={styles.thumbnail} resizeMode="cover" />

      {/* Gradient overlay */}
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.7)']}
        style={styles.gradient}
      />

      {/* Top bar */}
      <View style={styles.topBar}>
        <Text style={styles.topBarTitle}>Reels</Text>
        <TouchableOpacity>
          <Ionicons name="camera-outline" size={26} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Play icon overlay */}
      <TouchableOpacity style={styles.playOverlay} activeOpacity={0.9}>
        <Ionicons name="play" size={56} color="rgba(255,255,255,0.5)" />
      </TouchableOpacity>

      {/* Right action bar */}
      <View style={styles.rightBar}>
        <TouchableOpacity style={styles.actionItem} onPress={() => onLike(reel.id)}>
          <Ionicons
            name={reel.liked ? 'heart' : 'heart-outline'}
            size={28}
            color={reel.liked ? '#ED4956' : '#fff'}
          />
          <Text style={styles.actionCount}>{formatCount(reel.likes)}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionItem}>
          <Ionicons name="chatbubble-outline" size={26} color="#fff" />
          <Text style={styles.actionCount}>{formatCount(reel.comments)}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionItem}>
          <Ionicons name="paper-plane-outline" size={26} color="#fff" />
          <Text style={styles.actionCount}>Compartir</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionItem}>
          <Ionicons name="ellipsis-horizontal" size={24} color="#fff" />
        </TouchableOpacity>

        <View style={styles.authorAvatar}>
          <Image source={{ uri: reel.user.avatar }} style={styles.avatarSmall} />
        </View>
      </View>

      {/* Bottom info */}
      <View style={styles.bottomInfo}>
        <View style={styles.userRow}>
          <Image source={{ uri: reel.user.avatar }} style={styles.avatarInline} />
          <Text style={styles.reelUsername}>{reel.user.username}</Text>
          {reel.user.verified && (
            <Ionicons name="checkmark-circle" size={13} color="#0095F6" style={{ marginLeft: 3 }} />
          )}
          <TouchableOpacity style={styles.followBtn}>
            <Text style={styles.followBtnText}>Seguir</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.reelCaption} numberOfLines={2}>{reel.caption}</Text>
        <View style={styles.audioRow}>
          <Ionicons name="musical-notes" size={13} color="#fff" />
          <Text style={styles.audioText} numberOfLines={1}> {reel.audio}</Text>
        </View>
      </View>
    </View>
  );
}

export default function ReelsScreen() {
  const { reels, toggleReelLike } = useApp();
  const viewabilityConfig = useRef({ itemVisiblePercentThreshold: 80 });

  const renderItem = useCallback(
    ({ item }) => <ReelItem reel={item} onLike={toggleReelLike} />,
    [toggleReelLike]
  );

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      <FlatList
        data={reels}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        snapToInterval={SCREEN_HEIGHT}
        decelerationRate="fast"
        viewabilityConfig={viewabilityConfig.current}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#000',
  },
  reelContainer: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
    backgroundColor: '#000',
    position: 'relative',
  },
  thumbnail: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
    position: 'absolute',
  },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: SCREEN_HEIGHT * 0.55,
  },
  topBar: {
    position: 'absolute',
    top: 52,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  topBarTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  playOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 70,
    bottom: 140,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rightBar: {
    position: 'absolute',
    right: 12,
    bottom: 120,
    alignItems: 'center',
  },
  actionItem: {
    alignItems: 'center',
    marginBottom: 20,
  },
  actionCount: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 3,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  authorAvatar: {
    marginTop: 10,
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 2,
    borderColor: '#fff',
    overflow: 'hidden',
  },
  avatarSmall: {
    width: '100%',
    height: '100%',
  },
  bottomInfo: {
    position: 'absolute',
    left: 14,
    right: 70,
    bottom: 80,
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  avatarInline: {
    width: 28,
    height: 28,
    borderRadius: 14,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#fff',
  },
  reelUsername: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
    textShadowColor: 'rgba(0,0,0,0.4)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  followBtn: {
    marginLeft: 10,
    borderWidth: 1,
    borderColor: '#fff',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  followBtnText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
  reelCaption: {
    color: '#fff',
    fontSize: 13.5,
    marginBottom: 8,
    textShadowColor: 'rgba(0,0,0,0.4)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  audioRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  audioText: {
    color: '#fff',
    fontSize: 12.5,
    textShadowColor: 'rgba(0,0,0,0.4)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
});
