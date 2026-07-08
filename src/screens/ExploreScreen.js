import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { EXPLORE_POSTS } from '../data/mockData';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CELL_SIZE = SCREEN_WIDTH / 3 - 1;

function GridItem({ item }) {
  return (
    <TouchableOpacity style={styles.gridItem} activeOpacity={0.8}>
      <Image source={{ uri: item.image }} style={styles.gridImage} />
      {item.isReel && (
        <View style={styles.reelBadge}>
          <Ionicons name="film" size={14} color="#fff" />
        </View>
      )}
    </TouchableOpacity>
  );
}

const CATEGORIES = ['Para ti', 'Videos', 'Música', 'Moda', 'Viajes', 'Comida', 'Deportes'];

export default function ExploreScreen() {
  const [searchText, setSearchText] = useState('');
  const [activeCategory, setActiveCategory] = useState('Para ti');

  const filtered = searchText
    ? EXPLORE_POSTS.filter((_, i) => i % 2 === 0)
    : EXPLORE_POSTS;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={16} color="#8E8E8E" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar"
            placeholderTextColor="#8E8E8E"
            value={searchText}
            onChangeText={setSearchText}
            returnKeyType="search"
          />
          {searchText.length > 0 && (
            <TouchableOpacity onPress={() => setSearchText('')}>
              <Ionicons name="close-circle" size={16} color="#8E8E8E" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Categories */}
      {searchText === '' && (
        <View>
          <FlatList
            horizontal
            data={CATEGORIES}
            keyExtractor={(item) => item}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesList}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[
                  styles.categoryChip,
                  activeCategory === item && styles.categoryChipActive,
                ]}
                onPress={() => setActiveCategory(item)}
              >
                <Text
                  style={[
                    styles.categoryText,
                    activeCategory === item && styles.categoryTextActive,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            )}
          />
        </View>
      )}

      {/* Grid */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        numColumns={3}
        renderItem={({ item }) => <GridItem item={item} />}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{ height: 1.5 }} />}
        columnWrapperStyle={styles.row}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  searchContainer: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#fff',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EFEFEF',
    borderRadius: 10,
    paddingHorizontal: 10,
    height: 36,
  },
  searchIcon: {
    marginRight: 6,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#262626',
    paddingVertical: 0,
  },
  categoriesList: {
    paddingHorizontal: 12,
    paddingBottom: 10,
  },
  categoryChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#EFEFEF',
    marginRight: 8,
  },
  categoryChipActive: {
    backgroundColor: '#262626',
  },
  categoryText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#262626',
  },
  categoryTextActive: {
    color: '#fff',
  },
  row: {
    gap: 1.5,
  },
  gridItem: {
    width: CELL_SIZE,
    height: CELL_SIZE,
    position: 'relative',
  },
  gridImage: {
    width: '100%',
    height: '100%',
  },
  reelBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
  },
});
