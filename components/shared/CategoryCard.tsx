import { View, Text, Pressable, Animated } from 'react-native';
import { Image } from 'expo-image';
import { useRef } from 'react';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';
import type { Game } from '@/types';

interface CategoryCardProps {
  game: Game;
  size?: 'sm' | 'md' | 'lg';
}

export function CategoryCard({ game, size = 'md' }: CategoryCardProps) {
  const theme = useTheme();
  const router = useRouter();
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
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
    router.push(`/search?category=${game.name}`);
  };

  const formatViewerCount = (count: number) => {
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K viewers`;
    }
    return `${count} viewers`;
  };

  const dimensions = {
    sm: { width: 100, height: 140, imageHeight: 90 },
    md: { width: 130, height: 180, imageHeight: 120 },
    lg: { width: 160, height: 220, imageHeight: 150 },
  };

  const dim = dimensions[size];

  return (
    <Pressable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
    >
      <Animated.View
        style={{
          width: dim.width,
          marginRight: 12,
          transform: [{ scale: scaleAnim }],
        }}
      >
        <Image
          source={{ uri: game.image }}
          style={{
            width: dim.width,
            height: dim.imageHeight,
            borderRadius: 16,
          }}
          contentFit="cover"
        />
        <Text
          style={{
            color: theme.text,
            fontWeight: '600',
            fontSize: size === 'lg' ? 15 : 13,
            marginTop: 8,
          }}
          numberOfLines={1}
        >
          {game.name}
        </Text>
        <Text
          style={{
            color: theme.textMuted,
            fontSize: size === 'lg' ? 13 : 11,
            marginTop: 2,
          }}
        >
          {formatViewerCount(game.viewers)}
        </Text>
      </Animated.View>
    </Pressable>
  );
}