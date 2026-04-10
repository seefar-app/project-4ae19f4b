import { useEffect, useRef, useCallback } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  RefreshControl,
  Animated,
  Pressable,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { useAuthStore } from '@/store/useAuthStore';
import { Avatar } from '@/components/ui/Avatar';
import { StreamCard } from '@/components/shared/StreamCard';
import { CategoryCard } from '@/components/shared/CategoryCard';
import { StreamCardSkeleton } from '@/components/ui/Skeleton';
import { LiveIndicator } from '@/components/shared/LiveIndicator';

export default function HomeScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  
  const { 
    trendingStreams, 
    streams, 
    games, 
    followedStreamers,
    streamers,
    isLoading, 
    fetchStreams,
    notifications,
    unreadCount,
  } = useStore();
  
  const { user } = useAuthStore();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [refreshing, setRefreshing] = React.useState(false);

  useEffect(() => {
    fetchStreams();
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchStreams();
    setRefreshing(false);
  }, []);

  // Get followed streamers who are live
  const liveFollowedStreams = streams.filter(
    s => followedStreamers.includes(s.streamerId) && s.isLive
  );

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      {/* Header */}
      <LinearGradient
        colors={['#7c3aed', '#6d28d9']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          paddingTop: insets.top + 12,
          paddingBottom: 20,
          paddingHorizontal: 20,
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Pressable onPress={() => router.push('/profile')}>
              <Avatar 
                source={user?.avatar} 
                name={user?.username}
                size="md" 
              />
            </Pressable>
            <View>
              <Text style={{ color: 'rgba(255,255,255,0.8)', fontSize: 14 }}>
                Welcome back
              </Text>
              <Text style={{ color: '#fff', fontSize: 20, fontWeight: '700' }}>
                {user?.username || 'Streamer'}
              </Text>
            </View>
          </View>
          
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <Pressable
              onPress={() => router.push('/wallet')}
              style={{
                width: 44,
                height: 44,
                borderRadius: 22,
                backgroundColor: 'rgba(255,255,255,0.2)',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Ionicons name="wallet-outline" size={22} color="#fff" />
            </Pressable>
            <Pressable
              style={{
                width: 44,
                height: 44,
                borderRadius: 22,
                backgroundColor: 'rgba(255,255,255,0.2)',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
              }}
            >
              <Ionicons name="notifications-outline" size={22} color="#fff" />
              {unreadCount > 0 && (
                <View
                  style={{
                    position: 'absolute',
                    top: 8,
                    right: 8,
                    width: 10,
                    height: 10,
                    borderRadius: 5,
                    backgroundColor: theme.error,
                  }}
                />
              )}
            </Pressable>
          </View>
        </View>
      </LinearGradient>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={theme.primary}
          />
        }
      >
        <Animated.View style={{ opacity: fadeAnim }}>
          {/* Live Now - Followed Streamers */}
          {liveFollowedStreams.length > 0 && (
            <View style={{ marginTop: 24 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, marginBottom: 16 }}>
                <LiveIndicator size="sm" />
                <Text style={{ color: theme.text, fontSize: 18, fontWeight: '700', marginLeft: 10 }}>
                  Following
                </Text>
              </View>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: 20 }}
              >
                {liveFollowedStreams.map((stream) => (
                  <StreamCard key={stream.id} stream={stream} variant="featured" />
                ))}
              </ScrollView>
            </View>
          )}

          {/* Categories */}
          <View style={{ marginTop: 24 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, marginBottom: 16 }}>
              <Text style={{ color: theme.text, fontSize: 18, fontWeight: '700' }}>
                Categories
              </Text>
              <Pressable onPress={() => router.push('/search')}>
                <Text style={{ color: theme.primary, fontSize: 14, fontWeight: '600' }}>
                  See All
                </Text>
              </Pressable>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: 20 }}
            >
              {games.map((game) => (
                <CategoryCard key={game.id} game={game} size="md" />
              ))}
            </ScrollView>
          </View>

          {/* Trending Streams */}
          <View style={{ marginTop: 32 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, marginBottom: 16 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Ionicons name="trending-up" size={22} color={theme.primary} />
                <Text style={{ color: theme.text, fontSize: 18, fontWeight: '700' }}>
                  Trending Now
                </Text>
              </View>
            </View>
            
            <View style={{ paddingHorizontal: 20 }}>
              {isLoading ? (
                <>
                  <StreamCardSkeleton />
                  <StreamCardSkeleton />
                </>
              ) : (
                trendingStreams.slice(0, 5).map((stream) => (
                  <StreamCard key={stream.id} stream={stream} />
                ))
              )}
            </View>
          </View>

          {/* Recommended */}
          <View style={{ marginTop: 16 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, marginBottom: 16 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Ionicons name="star" size={20} color={theme.accent} />
                <Text style={{ color: theme.text, fontSize: 18, fontWeight: '700' }}>
                  Recommended for You
                </Text>
              </View>
            </View>
            
            <View style={{ paddingHorizontal: 20 }}>
              {streams.slice(2, 5).map((stream) => (
                <StreamCard key={stream.id} stream={stream} variant="compact" />
              ))}
            </View>
          </View>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

import React from 'react';