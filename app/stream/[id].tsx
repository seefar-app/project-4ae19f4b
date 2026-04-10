import { useState, useEffect, useRef } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  Pressable, 
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Animated,
  Dimensions,
  ImageBackground,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { useAuthStore } from '@/store/useAuthStore';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { LiveIndicator } from '@/components/shared/LiveIndicator';
import { ChatMessage } from '@/components/shared/ChatMessage';

const { width, height } = Dimensions.get('window');

export default function StreamScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  
  const { 
    fetchStreamById, 
    currentStream, 
    chatMessages,
    addChatMessage,
    isBookmarked,
    addBookmark,
    removeBookmark,
    isFollowing,
    followStreamer,
    unfollowStreamer,
    selectedQuality,
    setSelectedQuality,
  } = useStore();
  
  const { user } = useAuthStore();

  const [message, setMessage] = useState('');
  const [showQualityPicker, setShowQualityPicker] = useState(false);
  const [showTipModal, setShowTipModal] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const chatScrollRef = useRef<ScrollView>(null);

  useEffect(() => {
    if (id) {
      fetchStreamById(id);
    }
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, [id]);

  const handleSendMessage = () => {
    if (!message.trim() || !user || !currentStream) return;

    const newMessage = {
      id: `msg_${Date.now()}`,
      streamId: currentStream.id,
      userId: user.id,
      username: user.username,
      avatar: user.avatar,
      message: message.trim(),
      timestamp: new Date(),
      isMod: false,
      isPinned: false,
      isSubscriber: true,
    };

    addChatMessage(newMessage);
    setMessage('');
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    
    setTimeout(() => {
      chatScrollRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  const handleBookmark = () => {
    if (!currentStream) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    
    if (isBookmarked(currentStream.id)) {
      removeBookmark(currentStream.id);
    } else {
      addBookmark({
        id: `bm_${Date.now()}`,
        userId: user?.id || '',
        streamId: currentStream.id,
        savedAt: new Date(),
        category: currentStream.category,
      });
    }
  };

  const handleFollow = () => {
    if (!currentStream) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    
    if (isFollowing(currentStream.streamerId)) {
      unfollowStreamer(currentStream.streamerId);
    } else {
      followStreamer(currentStream.streamerId);
    }
  };

  const formatViewerCount = (count: number) => {
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`;
    }
    return count.toString();
  };

  if (!currentStream) {
    return (
      <View style={{ flex: 1, backgroundColor: theme.background, alignItems: 'center', justifyContent: 'center' }}>
        <Ionicons name="videocam-off-outline" size={48} color={theme.textMuted} />
        <Text style={{ color: theme.textSecondary, marginTop: 12 }}>Loading stream...</Text>
      </View>
    );
  }

  const streamChatMessages = chatMessages.filter(m => m.streamId === currentStream.id);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1, backgroundColor: '#000' }}
    >
      <View style={{ flex: 1 }}>
        {/* Video Player */}
        <ImageBackground
          source={{ uri: currentStream.thumbnail }}
          style={{
            width: '100%',
            height: isFullscreen ? height : 220,
          }}
        >
          <LinearGradient
            colors={['rgba(0,0,0,0.5)', 'transparent', 'rgba(0,0,0,0.7)']}
            style={{ flex: 1 }}
          >
            {/* Top controls */}
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingTop: insets.top + 8,
                paddingHorizontal: 16,
              }}
            >
              <Pressable
                onPress={() => router.back()}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  backgroundColor: 'rgba(0,0,0,0.5)',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Ionicons name="close" size={24} color="#fff" />
              </Pressable>
              
              <View style={{ flexDirection: 'row', gap: 8 }}>
                {currentStream.isLive && <LiveIndicator size="sm" />}
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    backgroundColor: 'rgba(0,0,0,0.5)',
                    paddingHorizontal: 10,
                    paddingVertical: 6,
                    borderRadius: 9999,
                    gap: 4,
                  }}
                >
                  <Ionicons name="eye" size={14} color="#fff" />
                  <Text style={{ color: '#fff', fontSize: 12, fontWeight: '600' }}>
                    {formatViewerCount(currentStream.viewerCount)}
                  </Text>
                </View>
              </View>
            </View>

            {/* Center play button */}
            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
              <Pressable
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: 36,
                  backgroundColor: 'rgba(124, 58, 237, 0.9)',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Ionicons name="play" size={32} color="#fff" style={{ marginLeft: 4 }} />
              </Pressable>
            </View>

            {/* Bottom controls */}
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingHorizontal: 16,
                paddingBottom: 12,
              }}
            >
              <View style={{ flexDirection: 'row', gap: 12 }}>
                <Pressable
                  onPress={() => setShowQualityPicker(!showQualityPicker)}
                  style={{
                    backgroundColor: 'rgba(0,0,0,0.5)',
                    paddingHorizontal: 10,
                    paddingVertical: 6,
                    borderRadius: 8,
                  }}
                >
                  <Text style={{ color: '#fff', fontSize: 12, fontWeight: '600' }}>
                    {selectedQuality === 'auto' ? 'Auto' : selectedQuality}
                  </Text>
                </Pressable>
              </View>
              
              <Pressable
                onPress={() => setIsFullscreen(!isFullscreen)}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 8,
                  backgroundColor: 'rgba(0,0,0,0.5)',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Ionicons name={isFullscreen ? 'contract' : 'expand'} size={20} color="#fff" />
              </Pressable>
            </View>
          </LinearGradient>
        </ImageBackground>

        {!isFullscreen && (
          <View style={{ flex: 1, backgroundColor: theme.background }}>
            <Animated.View style={{ flex: 1, opacity: fadeAnim }}>
              {/* Stream Info */}
              <View style={{ padding: 16, borderBottomWidth: 1, borderBottomColor: theme.border }}>
                <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
                  <Pressable onPress={() => router.push(`/streamer/${currentStream.streamerId}`)}>
                    <Avatar 
                      source={currentStream.streamerAvatar} 
                      size="lg"
                      showStatus
                      isLive={currentStream.isLive}
                    />
                  </Pressable>
                  
                  <View style={{ flex: 1, marginLeft: 12 }}>
                    <Text 
                      style={{ color: theme.text, fontSize: 16, fontWeight: '700' }}
                      numberOfLines={2}
                    >
                      {currentStream.title}
                    </Text>
                    <Pressable onPress={() => router.push(`/streamer/${currentStream.streamerId}`)}>
                      <Text style={{ color: theme.primary, fontSize: 14, marginTop: 2 }}>
                        {currentStream.streamerName}
                      </Text>
                    </Pressable>
                    <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 6, gap: 8 }}>
                      <Badge label={currentStream.game} variant="primary" size="sm" />
                      {currentStream.tags.slice(0, 2).map((tag) => (
                        <Badge key={tag} label={tag} size="sm" />
                      ))}
                    </View>
                  </View>
                </View>

                {/* Action buttons */}
                <View style={{ flexDirection: 'row', marginTop: 16, gap: 12 }}>
                  <Button
                    title={isFollowing(currentStream.streamerId) ? 'Following' : 'Follow'}
                    onPress={handleFollow}
                    variant={isFollowing(currentStream.streamerId) ? 'outline' : 'primary'}
                    size="sm"
                    icon={isFollowing(currentStream.streamerId) ? 'heart' : 'heart-outline'}
                    style={{ flex: 1 }}
                  />
                  <Pressable
                    onPress={handleBookmark}
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      backgroundColor: theme.backgroundTertiary,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Ionicons 
                      name={isBookmarked(currentStream.id) ? 'bookmark' : 'bookmark-outline'} 
                      size={22} 
                      color={isBookmarked(currentStream.id) ? theme.primary : theme.text} 
                    />
                  </Pressable>
                  <Pressable
                    onPress={() => router.push('/wallet')}
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      backgroundColor: theme.accent,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Ionicons name="gift" size={22} color="#000" />
                  </Pressable>
                </View>
              </View>

              {/* Chat */}
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 12, borderBottomWidth: 1, borderBottomColor: theme.border }}>
                  <Text style={{ color: theme.text, fontSize: 15, fontWeight: '600' }}>
                    Live Chat
                  </Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                    <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: theme.success }} />
                    <Text style={{ color: theme.textMuted, fontSize: 13 }}>
                      {streamChatMessages.length} messages
                    </Text>
                  </View>
                </View>
                
                <ScrollView
                  ref={chatScrollRef}
                  style={{ flex: 1 }}
                  contentContainerStyle={{ paddingVertical: 8 }}
                >
                  {streamChatMessages.map((msg) => (
                    <ChatMessage key={msg.id} message={msg} />
                  ))}
                </ScrollView>

                {/* Chat input */}
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    padding: 12,
                    borderTopWidth: 1,
                    borderTopColor: theme.border,
                    backgroundColor: theme.backgroundSecondary,
                    paddingBottom: insets.bottom || 12,
                    gap: 12,
                  }}
                >
                  <TextInput
                    style={{
                      flex: 1,
                      backgroundColor: theme.backgroundTertiary,
                      borderRadius: 20,
                      paddingHorizontal: 16,
                      paddingVertical: 10,
                      fontSize: 14,
                      color: theme.text,
                    }}
                    placeholder="Send a message..."
                    placeholderTextColor={theme.textMuted}
                    value={message}
                    onChangeText={setMessage}
                    returnKeyType="send"
                    onSubmitEditing={handleSendMessage}
                  />
                  <Pressable
                    onPress={handleSendMessage}
                    disabled={!message.trim()}
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 22,
                      backgroundColor: message.trim() ? theme.primary : theme.backgroundTertiary,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Ionicons 
                      name="send" 
                      size={20} 
                      color={message.trim() ? '#fff' : theme.textMuted} 
                    />
                  </Pressable>
                </View>
              </View>
            </Animated.View>
          </View>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}