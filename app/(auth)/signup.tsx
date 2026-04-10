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

export default function SignupScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { signup, isLoading } = useAuthStore();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [agreed, setAgreed] = useState(false);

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

  const handleSignup = async () => {
    if (!username || !email || !password || !confirmPassword) {
      setError('Please fill in all fields');
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      return;
    }

    if (!agreed) {
      setError('Please agree to the terms and conditions');
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      return;
    }

    const success = await signup(email, username, password);
    if (success) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      router.replace('/(tabs)');
    } else {
      setError('Registration failed. Please try again.');
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    }
  };

  return (
    <ImageBackground
      source={{ uri: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200' }}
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
              paddingTop: insets.top + 20,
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
              {/* Back button */}
              <Pressable
                onPress={() => router.back()}
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 22,
                  backgroundColor: theme.backgroundTertiary,
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 24,
                }}
              >
                <Ionicons name="arrow-back" size={24} color={theme.text} />
              </Pressable>

              {/* Header */}
              <View style={{ marginBottom: 32 }}>
                <Text
                  style={{
                    color: '#fff',
                    fontSize: 32,
                    fontWeight: '800',
                    letterSpacing: -0.5,
                  }}
                >
                  Create Account
                </Text>
                <Text
                  style={{
                    color: theme.textSecondary,
                    fontSize: 16,
                    marginTop: 8,
                  }}
                >
                  Join the streaming community
                </Text>
              </View>

              {/* Form */}
              <View style={{ gap: 16 }}>
                <Input
                  label="Username"
                  placeholder="Choose a username"
                  value={username}
                  onChangeText={(text) => {
                    setUsername(text);
                    setError('');
                  }}
                  autoCapitalize="none"
                  leftIcon="person-outline"
                />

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
                  placeholder="Create a password"
                  value={password}
                  onChangeText={(text) => {
                    setPassword(text);
                    setError('');
                  }}
                  secureTextEntry
                  leftIcon="lock-closed-outline"
                />

                <Input
                  label="Confirm Password"
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChangeText={(text) => {
                    setConfirmPassword(text);
                    setError('');
                  }}
                  secureTextEntry
                  leftIcon="lock-closed-outline"
                />

                {/* Terms checkbox */}
                <Pressable
                  onPress={() => {
                    setAgreed(!agreed);
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  }}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 12,
                    marginTop: 8,
                  }}
                >
                  <View
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: 6,
                      borderWidth: 2,
                      borderColor: agreed ? theme.primary : theme.border,
                      backgroundColor: agreed ? theme.primary : 'transparent',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {agreed && <Ionicons name="checkmark" size={16} color="#fff" />}
                  </View>
                  <Text style={{ color: theme.textSecondary, flex: 1, fontSize: 14 }}>
                    I agree to the{' '}
                    <Text style={{ color: theme.primary }}>Terms of Service</Text>
                    {' '}and{' '}
                    <Text style={{ color: theme.primary }}>Privacy Policy</Text>
                  </Text>
                </Pressable>

                {error ? (
                  <Text style={{ color: theme.error, fontSize: 14, textAlign: 'center' }}>
                    {error}
                  </Text>
                ) : null}

                <Button
                  title="Create Account"
                  onPress={handleSignup}
                  loading={isLoading}
                  fullWidth
                  size="lg"
                  style={{ marginTop: 16 }}
                />
              </View>

              {/* Sign in link */}
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'center',
                  marginTop: 32,
                }}
              >
                <Text style={{ color: theme.textSecondary, fontSize: 15 }}>
                  Already have an account?{' '}
                </Text>
                <Pressable onPress={() => router.back()}>
                  <Text style={{ color: theme.primary, fontSize: 15, fontWeight: '600' }}>
                    Sign In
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