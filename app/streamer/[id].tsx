import { useEffect, useRef, useState } from 'react';
import { View, Text, ScrollView, Pressable, Animated, ImageBackground } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { StreamCard } from '@/components/shared/StreamCard';
import { LiveIndicator } from '@/components/shared/LiveIndicator';

export default function StreamerProfileScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  
  const { 
    streamers, 
    streams,
    isFollowing,
    followStreamer,
    unfollowStreamer,
  } = useStore();

  const [activeTab, setActiveTab] = useState<'streams' | 'about'>('streams');
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const streamer = streamers.find(s => s.id === id);
  const streamerStreams = streams.filter(s => s.streamerId === id);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleFollow = () => {
    if (!streamer) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    
    if (isFollowing(streamer.id)) {
      unfollowStreamer(streamer.id);
    } else {
      followStreamer(streamer.id);
    }
  };

  const formatCount = (count: number) => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`;
    }
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`;
    }
    return count.toString();
  };

  if (!streamer) {
    return (
      <View style={{ flex: 1, backgroundColor: theme.background, alignItems: 'center', justifyContent: 'center' }}>
        <Ionicons name="person-outline" size={48} color={theme.textMuted} />
        <Text style={{ color: theme.textSecondary, marginTop: 12 }}>Streamer not found</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      {/* Header Banner */}
      <ImageBackground
        source={{ uri: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800' }}
        style={{ height: 200 }}
      >
        <LinearGradient
          colors={['rgba(2, 6, 23, 0.3)', 'rgba(2, 6, 23, 0.9)']}
          style={{ flex: 1 }}
        >
          {/* Back button */}
          <Pressable
            onPress={() => router.back()}
            style={{
              position: 'absolute',
              top: insets.top + 8,
              left: 16,
              width: 44,
              height: 44,
              borderRadius: 22,
              backgroundColor: 'rgba(0,0,0,0.5)',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </Pressable>
        </LinearGradient>
      </ImageBackground>

      {/* Profile Info */}
      <Animated.View style={{ opacity: fadeAnim, marginTop: -60 }}>
        <View style={{ paddingHorizontal: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'flex-end' }}>
            <View style={{ position: 'relative' }}>
              <Avatar 
                source={streamer.avatar} 
                size="xl"
                style={{
                  borderWidth: 4,
                  borderColor: theme.background,
                }}
              />
              {streamer.isLive && (
                <View style={{ position: 'absolute', bottom: 0, right: 0 }}>
                  <LiveIndicator size="sm" showLabel={false} />
                </View>
              )}
            </View>
            
            <View style={{ flex: 1, marginLeft: 16, paddingBottom: 8 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Text style={{ color: theme.text, fontSize: 24, fontWeight: '800' }}>
                  {streamer.username}
                </Text>
                {streamer.verified && (
                  <Ionicons name="checkmark-circle" size={22} color={theme.primary} />
                )}
              </View>
              {streamer.isLive && (
                <Badge label="LIVE NOW" variant="live" size="sm" style={{ marginTop: 4 }} />
              )}
            </View>
          </View>

          {/* Bio */}
          <Text style={{ color: theme.textSecondary, fontSize: 15, marginTop: 16, lineHeight: 22 }}>
            {streamer.bio}
          </Text>

          {/* Stats */}
          <View style={{ flexDirection: 'row', marginTop: 20, gap: 24 }}>
            <View>
              <Text style={{ color: theme.text, fontSize: 20, fontWeight: '700' }}>
                {formatCount(streamer.followers)}
              </Text>
              <Text style={{ color: theme.textMuted, fontSize: 13 }}>Followers</Text>
            </View>
            <View>
              <Text style={{ color: theme.text, fontSize: 20, fontWeight: '700' }}>
                {formatCount(streamer.totalViews)}
              </Text>
              <Text style={{ color: theme.textMuted, fontSize: 13 }}>Total Views</Text>
            </View>
            <View>
              <Text style={{ color: theme.text, fontSize: 20, fontWeight: '700' }}>
                {streamerStreams.length}
              </Text>
              <Text style={{ color: theme.textMuted, fontSize: 13 }}>Streams</Text>
            </View>
          </View>

          {/* Actions */}
          <View style={{ flexDirection: 'row', marginTop: 20, gap: 12 }}>
            <Button
              title={isFollowing(streamer.id) ? 'Following' : 'Follow'}
              onPress={handleFollow}
              variant={isFollowing(streamer.id) ? 'outline' : 'primary'}
              icon={isFollowing(streamer.id) ? 'heart' : 'heart-outline'}
              style={{ flex: 1 }}
            />
            <Pressable
              onPress={() => router.push('/wallet')}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                paddingHorizontal: 20,
                paddingVertical: 14,
                borderRadius: 9999,
                backgroundColor: theme.accent,
                gap: 6,
              }}
            >
              <Ionicons name="gift" size={20} color="#000" />
              <Text style={{ color: '#000', fontWeight: '600' }}>Tip</Text>
            </Pressable>
          </View>

          {/* Social Links */}
          {(streamer.socialLinks.twitter || streamer.socialLinks.discord || streamer.socialLinks.youtube) && (
            <View style={{ flexDirection: 'row', marginTop: 16, gap: 12 }}>
              {streamer.socialLinks.twitter && (
                <Pressable
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    backgroundColor: theme.backgroundTertiary,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Ionicons name="logo-twitter" size={22} color="#1DA1F2" />
                </Pressable>
              )}
              {streamer.socialLinks.discord && (
                <Pressable
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    backgroundColor: theme.backgroundTertiary,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Ionicons name="logo-discord" size={22} color="#5865F2" />
                </Pressable>
              )}
              {streamer.socialLinks.youtube && (
                <Pressable
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    backgroundColor: theme.backgroundTertiary,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Ionicons name="logo-youtube" size={22} color="#FF0000" />
                </Pressable>
              )}
            </View>
          )}
        </View>

        {/* Tabs */}
        <View style={{ flexDirection: 'row', marginTop: 24, borderBottomWidth: 1, borderBottomColor: theme.border }}>
          <Pressable
            onPress={() => setActiveTab('streams')}
            style={{
              flex: 1,
              paddingVertical: 14,
              borderBottomWidth: 2,
              borderBottomColor: activeTab === 'streams' ? theme.primary : 'transparent',
            }}
          >
            <Text
              style={{
                textAlign: 'center',
                color: activeTab === 'streams' ? theme.primary : theme.textSecondary,
                fontWeight: '600',
              }}
            >
              Streams
            </Text>
          </Pressable>
          <Pressable
            onPress={() => setActiveTab('about')}
            style={{
              flex: 1,
              paddingVertical: 14,
              borderBottomWidth: 2,
              borderBottomColor: activeTab === 'about' ? theme.primary : 'transparent',
            }}
          >
            <Text
              style={{
                textAlign: 'center',
                color: activeTab === 'about' ? theme.primary : theme.textSecondary,
                fontWeight: '600',
              }}
            >
              About
            </Text>
          </Pressable>
        </View>
      </Animated.View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 20, paddingBottom: 100 }}
      >
        {activeTab === 'streams' ? (
          <>
            {/* Current/Recent Stream */}
            {streamer.isLive && streamer.currentStreamId && (
              <View style={{ marginBottom: 20 }}>
                <Text style={{ color: theme.text, fontSize: 16, fontWeight: '700', marginBottom: 12 }}>
                  Currently Live
                </Text>
                {streamerStreams
                  .filter(s => s.id === streamer.currentStreamId)
                  .map(stream => (
                    <StreamCard key={stream.id} stream={stream} />
                  ))}
              </View>
            )}

            {/* Past Streams */}
            <Text style={{ color: theme.text, fontSize: 16, fontWeight: '700', marginBottom: 12 }}>
              Past Streams
            </Text>
            {streamerStreams.length === 0 ? (
              <View style={{ alignItems: 'center', paddingVertical: 40 }}>
                <Ionicons name="videocam-off-outline" size={40} color={theme.textMuted} />
                <Text style={{ color: theme.textSecondary, marginTop: 12 }}>No streams yet</Text>
              </View>
            ) : (
              streamerStreams
                .filter(s => !s.isLive)
                .map(stream => (
                  <StreamCard key={stream.id} stream={stream} variant="compact" />
                ))
            )}
          </>
        ) : (
          <View>
            <Text style={{ color: theme.text, fontSize: 16, fontWeight: '700', marginBottom: 12 }}>
              Games Played
            </Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {streamer.games.map(game => (
                <Badge key={game} label={game} variant="primary" />
              ))}
            </View>

            <Text style={{ color: theme.text, fontSize: 16, fontWeight: '700', marginTop: 24, marginBottom: 12 }}>
              Schedule
            </Text>
            <View style={{ backgroundColor: theme.card, borderRadius: 16, padding: 16 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                <Ionicons name="calendar-outline" size={20} color={theme.primary} />
                <Text style={{ color: theme.text, fontSize: 15 }}>Mon, Wed, Fri</Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <Ionicons name="time-outline" size={20} color={theme.primary} />
                <Text style={{ color: theme.text, fontSize: 15 }}>7:00 PM - 11:00 PM EST</Text>
              </View>
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}