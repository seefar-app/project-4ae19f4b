import { useRef, useEffect } from 'react';
import { View, Text, ScrollView, Pressable, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';
import { useAuthStore } from '@/store/useAuthStore';
import { useStore } from '@/store/useStore';
import { Avatar } from '@/components/ui/Avatar';
import { Card } from '@/components/ui/Card';

export default function ProfileScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { user, logout } = useAuthStore();
  const { followedStreamers, bookmarks } = useStore();

  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleLogout = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    logout();
    router.replace('/(auth)/login');
  };

  const menuItems = [
    { icon: 'wallet-outline', label: 'Wallet', value: `$${user?.walletBalance?.toFixed(2) || '0.00'}`, route: '/wallet' },
    { icon: 'people-outline', label: 'Following', value: followedStreamers.length.toString(), route: null },
    { icon: 'bookmark-outline', label: 'Saved Streams', value: bookmarks.length.toString(), route: '/bookmarks' },
    { icon: 'notifications-outline', label: 'Notifications', value: null, route: null },
    { icon: 'shield-checkmark-outline', label: 'Privacy & Security', value: null, route: null },
    { icon: 'help-circle-outline', label: 'Help & Support', value: null, route: null },
    { icon: 'information-circle-outline', label: 'About', value: null, route: null },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      {/* Profile Header */}
      <LinearGradient
        colors={['#7c3aed', '#ec4899']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          paddingTop: insets.top + 20,
          paddingBottom: 60,
          paddingHorizontal: 20,
          borderBottomLeftRadius: 32,
          borderBottomRightRadius: 32,
        }}
      >
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Text style={{ color: '#fff', fontSize: 24, fontWeight: '800' }}>Profile</Text>
          <Pressable
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: 'rgba(255,255,255,0.2)',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Ionicons name="settings-outline" size={22} color="#fff" />
          </Pressable>
        </View>
      </LinearGradient>

      {/* Profile Card */}
      <Animated.View
        style={{
          opacity: fadeAnim,
          marginHorizontal: 20,
          marginTop: -40,
        }}
      >
        <Card variant="elevated" style={{ padding: 20 }}>
          <View style={{ alignItems: 'center' }}>
            <Avatar 
              source={user?.avatar}
              name={user?.username}
              size="xl"
            />
            <Text style={{ color: theme.text, fontSize: 22, fontWeight: '700', marginTop: 16 }}>
              {user?.username || 'Guest User'}
            </Text>
            <Text style={{ color: theme.textSecondary, fontSize: 15, marginTop: 4 }}>
              {user?.email || 'Not logged in'}
            </Text>
            
            {user?.bio && (
              <Text 
                style={{ 
                  color: theme.textSecondary, 
                  fontSize: 14, 
                  textAlign: 'center',
                  marginTop: 12,
                  lineHeight: 20,
                }}
              >
                {user.bio}
              </Text>
            )}

            {/* Stats */}
            <View style={{ flexDirection: 'row', marginTop: 20, gap: 32 }}>
              <View style={{ alignItems: 'center' }}>
                <Text style={{ color: theme.text, fontSize: 20, fontWeight: '700' }}>
                  {user?.followers || 0}
                </Text>
                <Text style={{ color: theme.textMuted, fontSize: 13 }}>Followers</Text>
              </View>
              <View style={{ alignItems: 'center' }}>
                <Text style={{ color: theme.text, fontSize: 20, fontWeight: '700' }}>
                  {followedStreamers.length}
                </Text>
                <Text style={{ color: theme.textMuted, fontSize: 13 }}>Following</Text>
              </View>
              <View style={{ alignItems: 'center' }}>
                <Text style={{ color: theme.text, fontSize: 20, fontWeight: '700' }}>
                  {bookmarks.length}
                </Text>
                <Text style={{ color: theme.textMuted, fontSize: 13 }}>Saved</Text>
              </View>
            </View>

            {/* Edit Profile Button */}
            <Pressable
              style={{
                marginTop: 20,
                paddingVertical: 10,
                paddingHorizontal: 24,
                borderRadius: 9999,
                borderWidth: 2,
                borderColor: theme.primary,
              }}
            >
              <Text style={{ color: theme.primary, fontWeight: '600' }}>Edit Profile</Text>
            </Pressable>
          </View>
        </Card>
      </Animated.View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 20, paddingBottom: 100 }}
      >
        <Animated.View style={{ opacity: fadeAnim }}>
          {/* Menu Items */}
          <View style={{ gap: 2 }}>
            {menuItems.map((item, index) => (
              <Pressable
                key={item.label}
                onPress={() => item.route && router.push(item.route as any)}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  paddingVertical: 16,
                  paddingHorizontal: 16,
                  backgroundColor: theme.card,
                  borderTopLeftRadius: index === 0 ? 16 : 0,
                  borderTopRightRadius: index === 0 ? 16 : 0,
                  borderBottomLeftRadius: index === menuItems.length - 1 ? 16 : 0,
                  borderBottomRightRadius: index === menuItems.length - 1 ? 16 : 0,
                  borderBottomWidth: index !== menuItems.length - 1 ? 1 : 0,
                  borderBottomColor: theme.border,
                }}
              >
                <View
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 12,
                    backgroundColor: theme.backgroundTertiary,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Ionicons name={item.icon as any} size={22} color={theme.primary} />
                </View>
                <Text style={{ flex: 1, color: theme.text, fontSize: 16, marginLeft: 14 }}>
                  {item.label}
                </Text>
                {item.value && (
                  <Text style={{ color: theme.textSecondary, fontSize: 15, marginRight: 8 }}>
                    {item.value}
                  </Text>
                )}
                <Ionicons name="chevron-forward" size={20} color={theme.textMuted} />
              </Pressable>
            ))}
          </View>

          {/* Logout Button */}
          <Pressable
            onPress={handleLogout}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              paddingVertical: 16,
              marginTop: 24,
              backgroundColor: theme.error + '15',
              borderRadius: 16,
              gap: 8,
            }}
          >
            <Ionicons name="log-out-outline" size={22} color={theme.error} />
            <Text style={{ color: theme.error, fontSize: 16, fontWeight: '600' }}>
              Sign Out
            </Text>
          </Pressable>
        </Animated.View>
      </ScrollView>
    </View>
  );
}