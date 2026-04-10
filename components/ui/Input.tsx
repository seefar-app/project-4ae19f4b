import { 
  View, 
  TextInput, 
  Text, 
  ViewStyle,
  TextInputProps,
  Pressable,
  Animated,
} from 'react-native';
import { useState, useRef } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: keyof typeof Ionicons.glyphMap;
  rightIcon?: keyof typeof Ionicons.glyphMap;
  onRightIconPress?: () => void;
  containerStyle?: ViewStyle;
}

export function Input({
  label,
  error,
  leftIcon,
  rightIcon,
  onRightIconPress,
  containerStyle,
  secureTextEntry,
  ...props
}: InputProps) {
  const theme = useTheme();
  const [isFocused, setIsFocused] = useState(false);
  const [isSecure, setIsSecure] = useState(secureTextEntry);
  const focusAnim = useRef(new Animated.Value(0)).current;

  const handleFocus = () => {
    setIsFocused(true);
    Animated.timing(focusAnim, {
      toValue: 1,
      duration: 200,
      useNativeDriver: false,
    }).start();
  };

  const handleBlur = () => {
    setIsFocused(false);
    Animated.timing(focusAnim, {
      toValue: 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  };

  const borderColor = focusAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [error ? theme.error : theme.border, theme.primary],
  });

  return (
    <View style={containerStyle}>
      {label && (
        <Text
          style={{
            fontSize: 14,
            fontWeight: '600',
            color: theme.text,
            marginBottom: 8,
          }}
        >
          {label}
        </Text>
      )}
      
      <Animated.View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: theme.backgroundTertiary,
          borderRadius: 16,
          borderWidth: 2,
          borderColor: borderColor,
          paddingHorizontal: 16,
        }}
      >
        {leftIcon && (
          <Ionicons
            name={leftIcon}
            size={20}
            color={isFocused ? theme.primary : theme.textMuted}
            style={{ marginRight: 12 }}
          />
        )}
        
        <TextInput
          style={{
            flex: 1,
            paddingVertical: 16,
            fontSize: 16,
            color: theme.text,
          }}
          placeholderTextColor={theme.textMuted}
          onFocus={handleFocus}
          onBlur={handleBlur}
          secureTextEntry={isSecure}
          {...props}
        />
        
        {secureTextEntry && (
          <Pressable onPress={() => setIsSecure(!isSecure)}>
            <Ionicons
              name={isSecure ? 'eye-off-outline' : 'eye-outline'}
              size={20}
              color={theme.textMuted}
            />
          </Pressable>
        )}
        
        {rightIcon && !secureTextEntry && (
          <Pressable onPress={onRightIconPress}>
            <Ionicons
              name={rightIcon}
              size={20}
              color={theme.textMuted}
            />
          </Pressable>
        )}
      </Animated.View>
      
      {error && (
        <Text
          style={{
            fontSize: 12,
            color: theme.error,
            marginTop: 6,
            marginLeft: 4,
          }}
        >
          {error}
        </Text>
      )}
    </View>
  );
}