import { 
  Pressable, 
  Text, 
  ActivityIndicator, 
  ViewStyle, 
  TextStyle,
  Animated,
  View,
} from 'react-native';
import { useRef } from 'react';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  icon?: keyof typeof Ionicons.glyphMap;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
  style?: ViewStyle;
}

export function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  icon,
  iconPosition = 'left',
  fullWidth = false,
  style,
}: ButtonProps) {
  const theme = useTheme();
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.96,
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
    if (!disabled && !loading) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      onPress();
    }
  };

  const getVariantStyles = (): { container: ViewStyle; text: TextStyle } => {
    const baseStyles = {
      primary: {
        container: { backgroundColor: theme.primary },
        text: { color: '#ffffff' },
      },
      secondary: {
        container: { backgroundColor: theme.secondary },
        text: { color: '#ffffff' },
      },
      outline: {
        container: { 
          backgroundColor: 'transparent', 
          borderWidth: 2,
          borderColor: theme.primary,
        },
        text: { color: theme.primary },
      },
      ghost: {
        container: { backgroundColor: 'transparent' },
        text: { color: theme.primary },
      },
      destructive: {
        container: { backgroundColor: theme.error },
        text: { color: '#ffffff' },
      },
    };

    return baseStyles[variant];
  };

  const getSizeStyles = (): { container: ViewStyle; text: TextStyle; icon: number } => {
    const sizes = {
      sm: {
        container: { paddingVertical: 8, paddingHorizontal: 16 },
        text: { fontSize: 14 },
        icon: 16,
      },
      md: {
        container: { paddingVertical: 14, paddingHorizontal: 24 },
        text: { fontSize: 16 },
        icon: 20,
      },
      lg: {
        container: { paddingVertical: 18, paddingHorizontal: 32 },
        text: { fontSize: 18 },
        icon: 24,
      },
    };

    return sizes[size];
  };

  const variantStyles = getVariantStyles();
  const sizeStyles = getSizeStyles();

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <Pressable
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled || loading}
        style={[
          {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 9999,
            opacity: disabled ? 0.5 : 1,
            gap: 8,
          },
          variantStyles.container,
          sizeStyles.container,
          fullWidth && { width: '100%' },
          style,
        ]}
      >
        {loading ? (
          <ActivityIndicator 
            color={variantStyles.text.color} 
            size="small" 
          />
        ) : (
          <>
            {icon && iconPosition === 'left' && (
              <Ionicons 
                name={icon} 
                size={sizeStyles.icon} 
                color={variantStyles.text.color as string} 
              />
            )}
            <Text
              style={[
                {
                  fontWeight: '600',
                },
                variantStyles.text,
                sizeStyles.text,
              ]}
            >
              {title}
            </Text>
            {icon && iconPosition === 'right' && (
              <Ionicons 
                name={icon} 
                size={sizeStyles.icon} 
                color={variantStyles.text.color as string} 
              />
            )}
          </>
        )}
      </Pressable>
    </Animated.View>
  );
}