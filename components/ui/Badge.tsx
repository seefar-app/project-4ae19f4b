import { View, Text, ViewStyle } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface BadgeProps {
  label: string;
  variant?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'live';
  size?: 'sm' | 'md' | 'lg';
  style?: ViewStyle;
}

export function Badge({
  label,
  variant = 'default',
  size = 'md',
  style,
}: BadgeProps) {
  const theme = useTheme();

  const getVariantStyles = () => {
    const variants = {
      default: {
        backgroundColor: theme.backgroundTertiary,
        textColor: theme.textSecondary,
      },
      primary: {
        backgroundColor: `${theme.primary}20`,
        textColor: theme.primary,
      },
      secondary: {
        backgroundColor: `${theme.secondary}20`,
        textColor: theme.secondary,
      },
      success: {
        backgroundColor: `${theme.success}20`,
        textColor: theme.success,
      },
      warning: {
        backgroundColor: `${theme.warning}20`,
        textColor: theme.warning,
      },
      error: {
        backgroundColor: `${theme.error}20`,
        textColor: theme.error,
      },
      live: {
        backgroundColor: theme.live,
        textColor: '#ffffff',
      },
    };

    return variants[variant];
  };

  const getSizeStyles = () => {
    const sizes = {
      sm: { paddingVertical: 2, paddingHorizontal: 6, fontSize: 10 },
      md: { paddingVertical: 4, paddingHorizontal: 10, fontSize: 12 },
      lg: { paddingVertical: 6, paddingHorizontal: 14, fontSize: 14 },
    };

    return sizes[size];
  };

  const variantStyles = getVariantStyles();
  const sizeStyles = getSizeStyles();

  return (
    <View
      style={[
        {
          backgroundColor: variantStyles.backgroundColor,
          borderRadius: 9999,
          paddingVertical: sizeStyles.paddingVertical,
          paddingHorizontal: sizeStyles.paddingHorizontal,
          alignSelf: 'flex-start',
        },
        style,
      ]}
    >
      <Text
        style={{
          color: variantStyles.textColor,
          fontSize: sizeStyles.fontSize,
          fontWeight: '600',
          textTransform: 'uppercase',
          letterSpacing: 0.5,
        }}
      >
        {label}
      </Text>
    </View>
  );
}