import { useRef, useEffect } from 'react';
import { View, Text, ScrollView, Animated, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { StreamCard } from '@/components/shared/StreamCard';

export default function BookmarksScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { bookmarks, streams } = useStore();

  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, []);

  // Get bookmarked streams
  const bookmarkedStreams = streams.filter(
    stream => bookmarks.some(b => b.streamId === stream.id)
  );

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      {/* Header */}
      <View
        style={{
          paddingTop: insets.top + 12,
          paddingBottom: 20,
          paddingHorizontal: 20,
          backgroundColor: theme.backgroundSecondary,
        }}
      >
        <Text style={{ color: theme.text, fontSize: 28, fontWeight: '800' }}>
          Saved Streams
        </Text>
        <Text style={{ color: theme.textSecondary, fontSize: 15, marginTop: 4 }}>
          {bookmarkedStreams.length} streams saved
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <Animated.View style={{ opacity: fadeAnim, paddingHorizontal: 20, paddingTop: 20 }}>
          {bookmarkedStreams.length === 0 ? (
            <View style={{ alignItems: 'center', paddingVertical: 60 }}>
              <View
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: 40,
                  backgroundColor: theme.backgroundTertiary,
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 20,
                }}
              >
                <Ionicons name="bookmark-outline" size={36} color={theme.textMuted} />
              </View>
              <Text style={{ color: theme.text, fontSize: 20, fontWeight: '700', marginBottom: 8 }}>
                No saved streams yet
              </Text>
              <Text style={{ color: theme.textSecondary, fontSize: 15, textAlign: 'center', marginBottom: 24 }}>
                Save streams to watch later by tapping the bookmark icon
              </Text>
              <Pressable
                onPress={() => router.push('/search')}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  backgroundColor: theme.primary,
                  paddingVertical: 12,
                  paddingHorizontal: 20,
                  borderRadius: 9999,
                  gap: 8,
                }}
              >
                <Ionicons name="compass-outline" size={20} color="#fff" />
                <Text style={{ color: '#fff', fontWeight: '600' }}>Browse Streams</Text>
              </Pressable>
            </View>
          ) : (
            <>
              {/* Quick filters */}
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={{ marginBottom: 20 }}
              >
                <Pressable
                  style={{
                    paddingVertical: 10,
                    paddingHorizontal: 16,
                    borderRadius: 9999,
                    backgroundColor: theme.primary,
                    marginRight: 10,
                  }}
                >
                  <Text style={{ color: '#fff', fontWeight: '600' }}>All</Text>
                </Pressable>
                <Pressable
                  style={{
                    paddingVertical: 10,
                    paddingHorizontal: 16,
                    borderRadius: 9999,
                    backgroundColor: theme.backgroundTertiary,
                    marginRight: 10,
                  }}
                >
                  <Text style={{ color: theme.textSecondary, fontWeight: '600' }}>Live Now</Text>
                </Pressable>
                <Pressable
                  style={{
                    paddingVertical: 10,
                    paddingHorizontal: 16,
                    borderRadius: 9999,
                    backgroundColor: theme.backgroundTertiary,
                    marginRight: 10,
                  }}
                >
                  <Text style={{ color: theme.textSecondary, fontWeight: '600' }}>Recent</Text>
                </Pressable>
              </ScrollView>

              {bookmarkedStreams.map((stream) => (
                <StreamCard key={stream.id} stream={stream} />
              ))}
            </>
          )}
        </Animated.View>
      </ScrollView>
    </View>
  );
}