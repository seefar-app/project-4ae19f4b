import { useEffect, useRef } from 'react';
import { View, Text, Animated, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '@/store/useAuthStore';
import { Gradients } from '@/constants/Colors';

const { width, height } = Dimensions.get('window');

export default function SplashScreen() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  
  const logoScale = useRef(new Animated.Value(0.3)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Logo animation
    Animated.parallel([
      Animated.spring(logoScale, {
        toValue: 1,
        friction: 4,
        tension: 40,
        useNativeDriver: true,
      }),
      Animated.timing(logoOpacity, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();

    // Text fade in
    setTimeout(() => {
      Animated.timing(textOpacity, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }).start();
    }, 400);

    // Pulse animation
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );
    pulse.start();

    // Navigate after splash
    const timer = setTimeout(() => {
      if (isAuthenticated) {
        router.replace('/(tabs)');
      } else {
        router.replace('/(auth)/login');
      }
    }, 2500);

    return () => {
      clearTimeout(timer);
      pulse.stop();
    };
  }, [isAuthenticated]);

  return (
    <LinearGradient
      colors={['#020617', '#0f172a', '#1e293b']}
      style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}
    >
      {/* Background decorations */}
      <View
        style={{
          position: 'absolute',
          top: -100,
          right: -100,
          width: 300,
          height: 300,
          borderRadius: 150,
          backgroundColor: 'rgba(124, 58, 237, 0.15)',
        }}
      />
      <View
        style={{
          position: 'absolute',
          bottom: -150,
          left: -100,
          width: 400,
          height: 400,
          borderRadius: 200,
          backgroundColor: 'rgba(236, 72, 153, 0.1)',
        }}
      />

      {/* Logo */}
      <Animated.View
        style={{
          alignItems: 'center',
          transform: [{ scale: logoScale }],
          opacity: logoOpacity,
        }}
      >
        <Animated.View
          style={{
            width: 120,
            height: 120,
            borderRadius: 32,
            alignItems: 'center',
            justifyContent: 'center',
            transform: [{ scale: pulseAnim }],
            overflow: 'hidden',
          }}
        >
          <LinearGradient
            colors={['#7c3aed', '#ec4899']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
            }}
          />
          <Ionicons name="play" size={56} color="#fff" />
        </Animated.View>
        
        <Animated.View style={{ opacity: textOpacity, marginTop: 24 }}>
          <Text
            style={{
              color: '#fff',
              fontSize: 40,
              fontWeight: '800',
              letterSpacing: -1,
            }}
          >
            StreamHub
          </Text>
          <Text
            style={{
              color: 'rgba(255,255,255,0.6)',
              fontSize: 16,
              textAlign: 'center',
              marginTop: 8,
            }}
          >
            Watch. Chat. Connect.
          </Text>
        </Animated.View>
      </Animated.View>

      {/* Loading indicator */}
      <Animated.View
        style={{
          position: 'absolute',
          bottom: 80,
          opacity: textOpacity,
        }}
      >
        <View
          style={{
            width: 40,
            height: 4,
            backgroundColor: 'rgba(255,255,255,0.2)',
            borderRadius: 2,
            overflow: 'hidden',
          }}
        >
          <Animated.View
            style={{
              width: '60%',
              height: '100%',
              backgroundColor: '#7c3aed',
              borderRadius: 2,
            }}
          />
        </View>
      </Animated.View>
    </LinearGradient>
  );
}