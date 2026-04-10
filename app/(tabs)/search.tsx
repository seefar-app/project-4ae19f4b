import { useState, useRef, useEffect } from 'react';
import { 
  View, 
  Text, 
  ScrollView,
  TextInput,
  Pressable,
  Animated,
  FlatList,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { StreamCard } from '@/components/shared/StreamCard';
import { CategoryCard } from '@/components/shared/CategoryCard';
import { Badge } from '@/components/ui/Badge';
import type { StreamCategory } from '@/types';

const CATEGORIES: { id: StreamCategory; label: string; icon: string }[] = [
  { id: 'fps', label: 'FPS', icon: 'game-controller' },
  { id: 'rpg', label: 'RPG', icon: 'shield' },
  { id: 'moba', label: 'MOBA', icon: 'people' },
  { id: 'strategy', label: 'Strategy', icon: 'bulb' },
  { id: 'sports', label: 'Sports', icon: 'football' },
  { id: 'just_chatting', label: 'Just Chatting', icon: 'chatbubbles' },
  { id: 'music', label: 'Music', icon: 'musical-notes' },
  { id: 'indie', label: 'Indie', icon: 'sparkles' },
];

export default function SearchScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  
  const { 
    streams, 
    games, 
    searchQuery, 
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
  } = useStore();

  const [isFocused, setIsFocused] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, []);

  const filteredStreams = streams.filter((stream) => {
    const matchesQuery = searchQuery
      ? stream.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        stream.streamerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        stream.game.toLowerCase().includes(searchQuery.toLowerCase())
      : true;
    
    const matchesCategory = selectedCategory
      ? stream.category === selectedCategory
      : true;

    return matchesQuery && matchesCategory && stream.isLive;
  });

  const handleCategoryPress = (category: StreamCategory) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedCategory(selectedCategory === category ? null : category);
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      {/* Header */}
      <View
        style={{
          paddingTop: insets.top + 12,
          paddingBottom: 16,
          paddingHorizontal: 20,
          backgroundColor: theme.backgroundSecondary,
        }}
      >
        <Text style={{ color: theme.text, fontSize: 28, fontWeight: '800', marginBottom: 16 }}>
          Browse
        </Text>
        
        {/* Search bar */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: theme.backgroundTertiary,
            borderRadius: 16,
            paddingHorizontal: 16,
            borderWidth: 2,
            borderColor: isFocused ? theme.primary : 'transparent',
          }}
        >
          <Ionicons name="search" size={20} color={theme.textMuted} />
          <TextInput
            style={{
              flex: 1,
              paddingVertical: 14,
              paddingHorizontal: 12,
              fontSize: 16,
              color: theme.text,
            }}
            placeholder="Search streams, games, or streamers..."
            placeholderTextColor={theme.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
          />
          {searchQuery ? (
            <Pressable onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={20} color={theme.textMuted} />
            </Pressable>
          ) : null}
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <Animated.View style={{ opacity: fadeAnim }}>
          {/* Category filters */}
          <View style={{ marginTop: 16 }}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: 20, gap: 10 }}
            >
              {CATEGORIES.map((cat) => (
                <Pressable
                  key={cat.id}
                  onPress={() => handleCategoryPress(cat.id)}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    paddingVertical: 10,
                    paddingHorizontal: 16,
                    borderRadius: 9999,
                    backgroundColor: selectedCategory === cat.id 
                      ? theme.primary 
                      : theme.backgroundTertiary,
                    gap: 6,
                  }}
                >
                  <Ionicons
                    name={cat.icon as any}
                    size={16}
                    color={selectedCategory === cat.id ? '#fff' : theme.textSecondary}
                  />
                  <Text
                    style={{
                      color: selectedCategory === cat.id ? '#fff' : theme.textSecondary,
                      fontWeight: '600',
                      fontSize: 14,
                    }}
                  >
                    {cat.label}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>
          </View>

          {/* Top Games */}
          {!searchQuery && !selectedCategory && (
            <View style={{ marginTop: 24 }}>
              <Text style={{ color: theme.text, fontSize: 18, fontWeight: '700', paddingHorizontal: 20, marginBottom: 16 }}>
                Top Games
              </Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: 20 }}
              >
                {games.map((game) => (
                  <CategoryCard key={game.id} game={game} size="lg" />
                ))}
              </ScrollView>
            </View>
          )}

          {/* Results */}
          <View style={{ marginTop: 24, paddingHorizontal: 20 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <Text style={{ color: theme.text, fontSize: 18, fontWeight: '700' }}>
                {searchQuery || selectedCategory ? 'Results' : 'Live Channels'}
              </Text>
              <Badge 
                label={`${filteredStreams.length} live`} 
                variant="primary" 
                size="sm"
              />
            </View>
            
            {filteredStreams.length === 0 ? (
              <View style={{ alignItems: 'center', paddingVertical: 40 }}>
                <Ionicons name="search-outline" size={48} color={theme.textMuted} />
                <Text style={{ color: theme.textSecondary, fontSize: 16, marginTop: 12 }}>
                  No streams found
                </Text>
                <Text style={{ color: theme.textMuted, fontSize: 14, marginTop: 4 }}>
                  Try a different search or category
                </Text>
              </View>
            ) : (
              filteredStreams.map((stream) => (
                <StreamCard key={stream.id} stream={stream} />
              ))
            )}
          </View>
        </Animated.View>
      </ScrollView>
    </View>
  );
}