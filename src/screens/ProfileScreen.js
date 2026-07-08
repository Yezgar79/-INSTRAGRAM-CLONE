import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  SafeAreaView,
  StatusBar,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CURRENT_USER, MY_POSTS } from '../data/mockData';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const GRID_CELL = SCREEN_WIDTH / 3 - 1;

const HIGHLIGHTS = [
  { id: 'h1', label: 'Viajes', cover: 'https://picsum.photos/seed/hl1/100/100' },
  { id: 'h2', label: 'Comida', cover: 'https://picsum.photos/seed/hl2/100/100' },
  { id: 'h3', label: 'Dev', cover: 'https://picsum.photos/seed/hl3/100/100' },
  { id: 'h4', label: 'Amigos', cover: 'https://picsum.photos/seed/hl4/100/100' },
];

function StatItem({ count, label }) {
  const formatted =
    count >= 1000000
      ? `${(count / 1000000).toFixed(1)}M`
      : count >= 1000
      ? `${(count / 1000).toFixed(1)}k`
      : String(count);

  return (
    <TouchableOpacity style={styles.statItem}>
      <Text style={styles.statNumber}>{formatted}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </TouchableOpacity>
  );
}

const TABS = ['grid', 'film', 'person'];

export default function ProfileScreen() {
  const [activeTab, setActiveTab] = useState(0);
  const [following, setFollowing] = useState(false);

  const renderGrid = () => (
    <FlatList
      data={MY_POSTS}
      keyExtractor={(item) => item.id}
      numColumns={3}
      scrollEnabled={false}
      renderItem={({ item }) => (
        <TouchableOpacity style={styles.gridCell} activeOpacity={0.85}>
          <Image source={{ uri: item.image }} style={styles.gridImage} />
        </TouchableOpacity>
      )}
      ItemSeparatorComponent={() => <View style={{ height: 1.5 }} />}
      columnWrapperStyle={{ gap: 1.5 }}
    />
  );

  const renderEmpty = (msg) => (
    <View style={styles.emptyTab}>
      <Ionicons name="camera-outline" size={48} color="#DBDBDB" />
      <Text style={styles.emptyText}>{msg}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Top nav */}
        <View style={styles.topNav}>
          <View style={styles.topNavLeft}>
            <Text style={styles.navUsername}>{CURRENT_USER.username}</Text>
            <Ionicons name="chevron-down" size={16} color="#262626" />
          </View>
          <View style={styles.topNavRight}>
            <TouchableOpacity style={styles.navIcon}>
              <Ionicons name="add-circle-outline" size={26} color="#262626" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.navIcon}>
              <Ionicons name="menu-outline" size={26} color="#262626" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Profile header */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarWrapper}>
            <Image source={{ uri: CURRENT_USER.avatar }} style={styles.avatar} />
          </View>
          <View style={styles.statsRow}>
            <StatItem count={CURRENT_USER.postsCount} label="publicaciones" />
            <StatItem count={CURRENT_USER.followers} label="seguidores" />
            <StatItem count={CURRENT_USER.following} label="seguidos" />
          </View>
        </View>

        {/* Bio */}
        <View style={styles.bioSection}>
          <Text style={styles.fullName}>{CURRENT_USER.fullName}</Text>
          <Text style={styles.bio}>{CURRENT_USER.bio}</Text>
        </View>

        {/* Action buttons */}
        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.editBtn}>
            <Text style={styles.editBtnText}>Editar perfil</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.editBtn}>
            <Text style={styles.editBtnText}>Compartir perfil</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.discoverBtn}>
            <Ionicons name="person-add-outline" size={16} color="#262626" />
          </TouchableOpacity>
        </View>

        {/* Highlights */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.highlights}
          contentContainerStyle={styles.highlightsContent}
        >
          <TouchableOpacity style={styles.highlightItem}>
            <View style={styles.highlightRingNew}>
              <Ionicons name="add" size={28} color="#262626" />
            </View>
            <Text style={styles.highlightLabel}>Nuevo</Text>
          </TouchableOpacity>
          {HIGHLIGHTS.map((h) => (
            <TouchableOpacity key={h.id} style={styles.highlightItem}>
              <View style={styles.highlightRing}>
                <Image source={{ uri: h.cover }} style={styles.highlightCover} />
              </View>
              <Text style={styles.highlightLabel}>{h.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Posts/Reels/Tagged tabs */}
        <View style={styles.tabBar}>
          {TABS.map((icon, i) => (
            <TouchableOpacity
              key={icon}
              style={[styles.tabItem, activeTab === i && styles.tabItemActive]}
              onPress={() => setActiveTab(i)}
            >
              <Ionicons
                name={i === 0 ? 'grid' : i === 1 ? 'film-outline' : 'person-outline'}
                size={22}
                color={activeTab === i ? '#262626' : '#8E8E8E'}
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* Tab content */}
        {activeTab === 0 && renderGrid()}
        {activeTab === 1 && renderEmpty('Sin Reels aún')}
        {activeTab === 2 && renderEmpty('Sin etiquetas aún')}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  topNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  topNavLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  navUsername: {
    fontSize: 18,
    fontWeight: '700',
    color: '#262626',
  },
  topNavRight: {
    flexDirection: 'row',
  },
  navIcon: {
    marginLeft: 18,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  avatarWrapper: {
    width: 86,
    height: 86,
    borderRadius: 43,
    borderWidth: 1,
    borderColor: '#DBDBDB',
    overflow: 'hidden',
    marginRight: 24,
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  statsRow: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 17,
    fontWeight: '700',
    color: '#262626',
  },
  statLabel: {
    fontSize: 12,
    color: '#262626',
    marginTop: 2,
  },
  bioSection: {
    paddingHorizontal: 16,
    marginBottom: 14,
  },
  fullName: {
    fontWeight: '700',
    fontSize: 13.5,
    color: '#262626',
    marginBottom: 3,
  },
  bio: {
    fontSize: 13.5,
    color: '#262626',
    lineHeight: 18,
  },
  actionRow: {
    flexDirection: 'row',
    paddingHorizontal: 14,
    marginBottom: 14,
    gap: 8,
  },
  editBtn: {
    flex: 1,
    backgroundColor: '#EFEFEF',
    borderRadius: 8,
    paddingVertical: 7,
    alignItems: 'center',
  },
  editBtnText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#262626',
  },
  discoverBtn: {
    backgroundColor: '#EFEFEF',
    borderRadius: 8,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  highlights: {
    marginBottom: 4,
  },
  highlightsContent: {
    paddingHorizontal: 14,
  },
  highlightItem: {
    alignItems: 'center',
    marginRight: 16,
  },
  highlightRing: {
    width: 68,
    height: 68,
    borderRadius: 34,
    borderWidth: 1,
    borderColor: '#DBDBDB',
    overflow: 'hidden',
    marginBottom: 4,
  },
  highlightRingNew: {
    width: 68,
    height: 68,
    borderRadius: 34,
    borderWidth: 1,
    borderColor: '#DBDBDB',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  highlightCover: {
    width: '100%',
    height: '100%',
  },
  highlightLabel: {
    fontSize: 11,
    color: '#262626',
    textAlign: 'center',
  },
  tabBar: {
    flexDirection: 'row',
    borderTopWidth: 0.5,
    borderTopColor: '#DBDBDB',
    marginTop: 8,
  },
  tabItem: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: 'transparent',
  },
  tabItemActive: {
    borderTopColor: '#262626',
  },
  gridCell: {
    width: GRID_CELL,
    height: GRID_CELL,
  },
  gridImage: {
    width: '100%',
    height: '100%',
  },
  emptyTab: {
    alignItems: 'center',
    paddingTop: 60,
  },
  emptyText: {
    color: '#8E8E8E',
    fontSize: 14,
    marginTop: 12,
  },
});
