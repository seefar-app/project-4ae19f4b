import { View, Text, Animated } from 'react-native';
import { useEffect, useRef } from 'react';
import { useTheme } from '@/hooks/useTheme';

interface LiveIndicatorProps {
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export function LiveIndicator({ size = 'md', showLabel = true }: LiveIndicatorProps) {
  const theme = useTheme();
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 0.4,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
      ])
    );
    animation.start();

    return () => animation.stop();
  }, []);

  const sizes = {
    sm: { dot: 6, fontSize: 10, padding: 4 },
    md: { dot: 8, fontSize: 12, padding: 6 },
    lg: { dot: 10, fontSize: 14, padding: 8 },
  };

  const dim = sizes[size];

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.live,
        paddingHorizontal: dim.padding + 4,
        paddingVertical: dim.padding,
        borderRadius: 9999,
        gap: 6,
      }}
    >
      <Animated.View
        style={{
          width: dim.dot,
          height: dim.dot,
          borderRadius: dim.dot / 2,
          backgroundColor: '#ffffff',
          opacity: pulseAnim,
        }}
      />
      {showLabel && (
        <Text
          style={{
            color: '#ffffff',
            fontSize: dim.fontSize,
            fontWeight: '700',
            letterSpacing: 0.5,
          }}
        >
          LIVE
        </Text>
      )}
    </View>
  );
}