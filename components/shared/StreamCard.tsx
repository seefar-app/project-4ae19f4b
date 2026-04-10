import { View, Text, Pressable, Animated } from 'react-native';
import { Image } from 'expo-image';
import { useRef } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import type { Stream } from '@/types';

interface StreamCardProps {
  stream: Stream;
  variant?: 'default' | 'compact' | 'featured';
}

export function StreamCard({ stream, variant = 'default' }: StreamCardProps) {
  const theme = useTheme();
  const router = useRouter();
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.97,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 3,
      useNativeDriver: true,
    }).start();
  };

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push(`/stream/${stream.id}`);
  };

  const formatViewerCount = (count: number) => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`;
    }
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`;
    }
    return count.toString();
  };

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
  };

  if (variant === 'compact') {
    return (
      <Pressable
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
      >
        <Animated.View
          style={{
            flexDirection: 'row',
            padding: 12,
            backgroundColor: theme.card,
            borderRadius: 16,
            gap: 12,
            transform: [{ scale: scaleAnim }],
          }}
        >
          <View style={{ position: 'relative' }}>
            <Image
              source={{ uri: stream.thumbnail }}
              style={{ width: 120, height: 68, borderRadius: 12 }}
              contentFit="cover"
            />
            {stream.isLive && (
              <Badge 
                label="LIVE" 
                variant="live" 
                size="sm"
                style={{ position: 'absolute', top: 6, left: 6 }}
              />
            )}
          </View>
          
          <View style={{ flex: 1, justifyContent: 'center' }}>
            <Text
              style={{ color: theme.text, fontWeight: '600', fontSize: 14 }}
              numberOfLines={1}
            >
              {stream.title}
            </Text>
            <Text
              style={{ color: theme.textSecondary, fontSize: 13, marginTop: 2 }}
              numberOfLines={1}
            >
              {stream.streamerName}
            </Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4, gap: 8 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                <Ionicons name="eye-outline" size={14} color={theme.textMuted} />
                <Text style={{ color: theme.textMuted, fontSize: 12 }}>
                  {formatViewerCount(stream.viewerCount)}
                </Text>
              </View>
              <Text style={{ color: theme.textMuted, fontSize: 12 }}>{stream.game}</Text>
            </View>
          </View>
        </Animated.View>
      </Pressable>
    );
  }

  if (variant === 'featured') {
    return (
      <Pressable
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
      >
        <Animated.View
          style={{
            width: 300,
            marginRight: 16,
            transform: [{ scale: scaleAnim }],
          }}
        >
          <View style={{ position: 'relative' }}>
            <Image
              source={{ uri: stream.thumbnail }}
              style={{ width: '100%', height: 170, borderRadius: 20 }}
              contentFit="cover"
            />
            <View
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                padding: 12,
                borderBottomLeftRadius: 20,
                borderBottomRightRadius: 20,
                backgroundColor: 'rgba(0,0,0,0.7)',
              }}
            >
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                {stream.isLive && <Badge label="LIVE" variant="live" size="sm" />}
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                  <Ionicons name="eye" size={14} color="#fff" />
                  <Text style={{ color: '#fff', fontSize: 12, fontWeight: '600' }}>
                    {formatViewerCount(stream.viewerCount)}
                  </Text>
                </View>
              </View>
            </View>
          </View>
          
          <View style={{ flexDirection: 'row', marginTop: 12, gap: 10 }}>
            <Avatar source={stream.streamerAvatar} size="md" showStatus isLive={stream.isLive} />
            <View style={{ flex: 1 }}>
              <Text
                style={{ color: theme.text, fontWeight: '600', fontSize: 15 }}
                numberOfLines={1}
              >
                {stream.title}
              </Text>
              <Text style={{ color: theme.textSecondary, fontSize: 13, marginTop: 2 }}>
                {stream.streamerName}
              </Text>
              <Text style={{ color: theme.textMuted, fontSize: 12, marginTop: 2 }}>
                {stream.game}
              </Text>
            </View>
          </View>
        </Animated.View>
      </Pressable>
    );
  }

  return (
    <Pressable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
    >
      <Animated.View
        style={{
          marginBottom: 20,
          transform: [{ scale: scaleAnim }],
        }}
      >
        <View style={{ position: 'relative' }}>
          <Image
            source={{ uri: stream.thumbnail }}
            style={{ width: '100%', height: 200, borderRadius: 20 }}
            contentFit="cover"
          />
          
          {/* Overlay badges */}
          <View
            style={{
              position: 'absolute',
              top: 12,
              left: 12,
              right: 12,
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}
          >
            {stream.isLive && <Badge label="LIVE" variant="live" />}
            <View style={{ flexDirection: 'row', gap: 8, marginLeft: 'auto' }}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  backgroundColor: 'rgba(0,0,0,0.7)',
                  paddingHorizontal: 8,
                  paddingVertical: 4,
                  borderRadius: 8,
                  gap: 4,
                }}
              >
                <Ionicons name="eye" size={14} color="#fff" />
                <Text style={{ color: '#fff', fontSize: 12, fontWeight: '600' }}>
                  {formatViewerCount(stream.viewerCount)}
                </Text>
              </View>
            </View>
          </View>
          
          {/* Duration badge */}
          {stream.duration > 0 && (
            <View
              style={{
                position: 'absolute',
                bottom: 12,
                right: 12,
                backgroundColor: 'rgba(0,0,0,0.7)',
                paddingHorizontal: 8,
                paddingVertical: 4,
                borderRadius: 8,
              }}
            >
              <Text style={{ color: '#fff', fontSize: 12, fontWeight: '500' }}>
                {formatDuration(stream.duration)}
              </Text>
            </View>
          )}
        </View>
        
        {/* Stream info */}
        <View style={{ flexDirection: 'row', marginTop: 12, gap: 12 }}>
          <Avatar 
            source={stream.streamerAvatar} 
            size="md" 
            showStatus 
            isLive={stream.isLive}
          />
          <View style={{ flex: 1 }}>
            <Text
              style={{ color: theme.text, fontWeight: '600', fontSize: 15 }}
              numberOfLines={2}
            >
              {stream.title}
            </Text>
            <Text style={{ color: theme.textSecondary, fontSize: 14, marginTop: 4 }}>
              {stream.streamerName}
            </Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4, gap: 6 }}>
              <Text style={{ color: theme.textMuted, fontSize: 13 }}>{stream.game}</Text>
              <View
                style={{
                  width: 3,
                  height: 3,
                  borderRadius: 1.5,
                  backgroundColor: theme.textMuted,
                }}
              />
              <Text style={{ color: theme.textMuted, fontSize: 13 }}>
                {stream.tags[0]}
              </Text>
            </View>
          </View>
        </View>
      </Animated.View>
    </Pressable>
  );
}