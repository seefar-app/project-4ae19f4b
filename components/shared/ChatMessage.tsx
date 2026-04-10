import { View, Text, Pressable } from 'react-native';
import { Avatar } from '@/components/ui/Avatar';
import { useTheme } from '@/hooks/useTheme';
import type { ChatMessage as ChatMessageType } from '@/types';
import { Ionicons } from '@expo/vector-icons';

interface ChatMessageProps {
  message: ChatMessageType;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const theme = useTheme();

  return (
    <View
      style={{
        flexDirection: 'row',
        paddingHorizontal: 12,
        paddingVertical: 6,
        gap: 8,
        backgroundColor: message.isPinned ? `${theme.warning}15` : 'transparent',
      }}
    >
      <Avatar source={message.avatar} size="xs" />
      <View style={{ flex: 1 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, flexWrap: 'wrap' }}>
          {message.isMod && (
            <View
              style={{
                backgroundColor: theme.success,
                paddingHorizontal: 4,
                paddingVertical: 1,
                borderRadius: 4,
              }}
            >
              <Ionicons name="shield-checkmark" size={10} color="#fff" />
            </View>
          )}
          {message.isSubscriber && (
            <View
              style={{
                backgroundColor: theme.primary,
                paddingHorizontal: 4,
                paddingVertical: 1,
                borderRadius: 4,
              }}
            >
              <Ionicons name="star" size={10} color="#fff" />
            </View>
          )}
          <Text
            style={{
              color: message.isMod ? theme.success : theme.primary,
              fontWeight: '600',
              fontSize: 13,
            }}
          >
            {message.username}
          </Text>
          <Text style={{ color: theme.textSecondary, fontSize: 13 }}>
            {message.message}
          </Text>
        </View>
      </View>
    </View>
  );
}