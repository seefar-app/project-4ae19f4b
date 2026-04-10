import { View, Text, ViewStyle } from 'react-native';
import { Image } from 'expo-image';
import { useTheme } from '@/hooks/useTheme';

interface AvatarProps {
  source?: string;
  name?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showStatus?: boolean;
  isLive?: boolean;
  style?: ViewStyle;
}

export function Avatar({
  source,
  name,
  size = 'md',
  showStatus = false,
  isLive = false,
  style,
}: AvatarProps) {
  const theme = useTheme();

  const sizes = {
    xs: 24,
    sm: 32,
    md: 48,
    lg: 64,
    xl: 96,
  };

  const statusSizes = {
    xs: 8,
    sm: 10,
    md: 14,
    lg: 18,
    xl: 24,
  };

  const fontSize = {
    xs: 10,
    sm: 12,
    md: 18,
    lg: 24,
    xl: 36,
  };

  const dimension = sizes[size];

  const getInitials = () => {
    if (!name) return '?';
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <View
      style={[
        {
          width: dimension,
          height: dimension,
          borderRadius: dimension / 2,
          overflow: 'hidden',
          position: 'relative',
        },
        style,
      ]}
    >
      {source ? (
        <Image
          source={{ uri: source }}
          style={{ width: '100%', height: '100%' }}
          contentFit="cover"
          transition={200}
        />
      ) : (
        <View
          style={{
            width: '100%',
            height: '100%',
            backgroundColor: theme.primary,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text
            style={{
              color: '#ffffff',
              fontSize: fontSize[size],
              fontWeight: '600',
            }}
          >
            {getInitials()}
          </Text>
        </View>
      )}
      
      {showStatus && (
        <View
          style={{
            position: 'absolute',
            bottom: 0,
            right: 0,
            width: statusSizes[size],
            height: statusSizes[size],
            borderRadius: statusSizes[size] / 2,
            backgroundColor: isLive ? theme.live : theme.textMuted,
            borderWidth: 2,
            borderColor: theme.background,
          }}
        />
      )}
    </View>
  );
}