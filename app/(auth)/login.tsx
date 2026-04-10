import { useState, useRef, useEffect } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  KeyboardAvoidingView, 
  Platform,
  Animated,
  Pressable,
  ImageBackground,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';
import { useAuthStore } from '@/store/useAuthStore';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

export default function LoginScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { login, isLoading } = useAuthStore();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleLogin = async () => {
    if (!email || !password) {
      setError('Please fill in all fields');
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      return;
    }

    const success = await login(email, password);
    if (success) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      router.replace('/(tabs)');
    } else {
      setError('Invalid credentials');
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    }
  };

  const handleSocialLogin = (provider: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    // Simulate social login
    login('social@streamhub.com', 'password').then(() => {
      router.replace('/(tabs)');
    });
  };

  return (
    <ImageBackground
      source={{ uri: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=1200' }}
      style={{ flex: 1 }}
    >
      <LinearGradient
        colors={['rgba(2, 6, 23, 0.7)', 'rgba(2, 6, 23, 0.95)', '#020617']}
        style={{ flex: 1 }}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={{ flex: 1 }}
        >
          <ScrollView
            contentContainerStyle={{
              flexGrow: 1,
              paddingHorizontal: 24,
              paddingTop: insets.top + 40,
              paddingBottom: insets.bottom + 24,
            }}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <Animated.View
              style={{
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              }}
            >
              {/* Logo */}
              <View style={{ alignItems: 'center', marginBottom: 40 }}>
                <View
                  style={{
                    width: 80,
                    height: 80,
                    borderRadius: 24,
                    overflow: 'hidden',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <LinearGradient
                    colors={['#7c3aed', '#ec4899']}
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                    }}
                  />
                  <Ionicons name="play" size={40} color="#fff" />
                </View>
                <Text
                  style={{
                    color: '#fff',
                    fontSize: 32,
                    fontWeight: '800',
                    marginTop: 16,
                    letterSpacing: -0.5,
                  }}
                >
                  Welcome Back
                </Text>
                <Text
                  style={{
                    color: theme.textSecondary,
                    fontSize: 16,
                    marginTop: 8,
                  }}
                >
                  Sign in to continue streaming
                </Text>
              </View>

              {/* Form */}
              <View style={{ gap: 16 }}>
                <Input
                  label="Email"
                  placeholder="your@email.com"
                  value={email}
                  onChangeText={(text) => {
                    setEmail(text);
                    setError('');
                  }}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  leftIcon="mail-outline"
                />

                <Input
                  label="Password"
                  placeholder="Enter your password"
                  value={password}
                  onChangeText={(text) => {
                    setPassword(text);
                    setError('');
                  }}
                  secureTextEntry
                  leftIcon="lock-closed-outline"
                />

                {error ? (
                  <Text style={{ color: theme.error, fontSize: 14, textAlign: 'center' }}>
                    {error}
                  </Text>
                ) : null}

                <Pressable style={{ alignSelf: 'flex-end' }}>
                  <Text style={{ color: theme.primary, fontSize: 14, fontWeight: '600' }}>
                    Forgot Password?
                  </Text>
                </Pressable>

                <Button
                  title="Sign In"
                  onPress={handleLogin}
                  loading={isLoading}
                  fullWidth
                  size="lg"
                  style={{ marginTop: 8 }}
                />
              </View>

              {/* Divider */}
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginVertical: 32,
                }}
              >
                <View style={{ flex: 1, height: 1, backgroundColor: theme.border }} />
                <Text style={{ color: theme.textMuted, paddingHorizontal: 16, fontSize: 14 }}>
                  or continue with
                </Text>
                <View style={{ flex: 1, height: 1, backgroundColor: theme.border }} />
              </View>

              {/* Social login */}
              <View style={{ flexDirection: 'row', gap: 12 }}>
                <Pressable
                  onPress={() => handleSocialLogin('google')}
                  style={{
                    flex: 1,
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                    paddingVertical: 14,
                    borderRadius: 16,
                    backgroundColor: theme.backgroundTertiary,
                    gap: 8,
                  }}
                >
                  <Ionicons name="logo-google" size={20} color={theme.text} />
                  <Text style={{ color: theme.text, fontWeight: '600' }}>Google</Text>
                </Pressable>

                <Pressable
                  onPress={() => handleSocialLogin('discord')}
                  style={{
                    flex: 1,
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                    paddingVertical: 14,
                    borderRadius: 16,
                    backgroundColor: '#5865F2',
                    gap: 8,
                  }}
                >
                  <Ionicons name="logo-discord" size={20} color="#fff" />
                  <Text style={{ color: '#fff', fontWeight: '600' }}>Discord</Text>
                </Pressable>
              </View>

              {/* Sign up link */}
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'center',
                  marginTop: 32,
                }}
              >
                <Text style={{ color: theme.textSecondary, fontSize: 15 }}>
                  Don't have an account?{' '}
                </Text>
                <Pressable onPress={() => router.push('/(auth)/signup')}>
                  <Text style={{ color: theme.primary, fontSize: 15, fontWeight: '600' }}>
                    Sign Up
                  </Text>
                </Pressable>
              </View>
            </Animated.View>
          </ScrollView>
        </KeyboardAvoidingView>
      </LinearGradient>
    </ImageBackground>
  );
}