import React from 'react';
import {
  ScrollView,
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';

function StoryItem({ story, onPress }) {
  const isOwn = story.isOwn;

  return (
    <TouchableOpacity style={styles.item} onPress={() => onPress(story)}>
      {isOwn ? (
        <View style={styles.ownRing}>
          <Image source={{ uri: story.user.avatar }} style={styles.avatar} />
          <View style={styles.addBadge}>
            <Ionicons name="add" size={12} color="#fff" />
          </View>
        </View>
      ) : story.seen ? (
        <View style={styles.seenRing}>
          <Image source={{ uri: story.user.avatar }} style={styles.avatar} />
        </View>
      ) : (
        <LinearGradient
          colors={['#FCAF45', '#FD1D1D', '#833AB4']}
          start={{ x: 0.0, y: 1.0 }}
          end={{ x: 1.0, y: 0.0 }}
          style={styles.gradientRing}
        >
          <View style={styles.innerRing}>
            <Image source={{ uri: story.user.avatar }} style={styles.avatar} />
          </View>
        </LinearGradient>
      )}
      <Text style={styles.username} numberOfLines={1}>
        {isOwn ? 'Tu historia' : story.user.username}
      </Text>
    </TouchableOpacity>
  );
}

export default function StoryList({ stories }) {
  const { markStorySeen } = useApp();

  const handlePress = (story) => {
    if (!story.isOwn) {
      markStorySeen(story.id);
    }
  };

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      {stories.map((story) => (
        <StoryItem key={story.id} story={story} onPress={handlePress} />
      ))}
    </ScrollView>
  );
}

const AVATAR_SIZE = 62;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    paddingVertical: 10,
  },
  content: {
    paddingHorizontal: 10,
  },
  item: {
    alignItems: 'center',
    marginHorizontal: 6,
    width: 70,
  },
  gradientRing: {
    width: AVATAR_SIZE + 6,
    height: AVATAR_SIZE + 6,
    borderRadius: (AVATAR_SIZE + 6) / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerRing: {
    width: AVATAR_SIZE + 2,
    height: AVATAR_SIZE + 2,
    borderRadius: (AVATAR_SIZE + 2) / 2,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  seenRing: {
    width: AVATAR_SIZE + 6,
    height: AVATAR_SIZE + 6,
    borderRadius: (AVATAR_SIZE + 6) / 2,
    borderWidth: 2,
    borderColor: '#DBDBDB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ownRing: {
    width: AVATAR_SIZE + 6,
    height: AVATAR_SIZE + 6,
    borderRadius: (AVATAR_SIZE + 6) / 2,
    borderWidth: 1.5,
    borderColor: '#DBDBDB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
  },
  addBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#0095F6',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  username: {
    fontSize: 11,
    marginTop: 5,
    color: '#262626',
    textAlign: 'center',
    width: 70,
  },
});
