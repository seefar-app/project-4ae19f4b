import { useState, useRef, useEffect } from 'react';
import { View, Text, ScrollView, Pressable, Animated, TextInput } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';
import { useAuthStore } from '@/store/useAuthStore';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { format } from 'date-fns';

const QUICK_AMOUNTS = [5, 10, 25, 50, 100];

export default function WalletScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { user, walletTransactions, addFunds, isLoading } = useAuthStore();

  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState('');
  const [showAddFunds, setShowAddFunds] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleAddFunds = async () => {
    const amount = selectedAmount || parseFloat(customAmount);
    if (!amount || amount <= 0) return;

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    const success = await addFunds(amount);
    if (success) {
      setShowAddFunds(false);
      setSelectedAmount(null);
      setCustomAmount('');
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  };

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'deposit':
        return { icon: 'add-circle', color: theme.success };
      case 'tip_sent':
        return { icon: 'gift', color: theme.secondary };
      case 'tip_received':
        return { icon: 'gift', color: theme.success };
      case 'withdrawal':
        return { icon: 'arrow-up-circle', color: theme.error };
      default:
        return { icon: 'ellipse', color: theme.textMuted };
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      {/* Header */}
      <LinearGradient
        colors={['#7c3aed', '#ec4899']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          paddingTop: insets.top + 12,
          paddingBottom: 80,
          paddingHorizontal: 20,
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
          <Pressable
            onPress={() => router.back()}
            style={{
              width: 44,
              height: 44,
              borderRadius: 22,
              backgroundColor: 'rgba(255,255,255,0.2)',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Ionicons name="close" size={24} color="#fff" />
          </Pressable>
          <Text style={{ color: '#fff', fontSize: 18, fontWeight: '700' }}>Wallet</Text>
          <View style={{ width: 44 }} />
        </View>

        <View style={{ alignItems: 'center' }}>
          <Text style={{ color: 'rgba(255,255,255,0.8)', fontSize: 14 }}>Available Balance</Text>
          <Text style={{ color: '#fff', fontSize: 44, fontWeight: '800', marginTop: 4 }}>
            ${user?.walletBalance?.toFixed(2) || '0.00'}
          </Text>
        </View>
      </LinearGradient>

      {/* Balance Card */}
      <Animated.View
        style={{
          opacity: fadeAnim,
          marginHorizontal: 20,
          marginTop: -50,
        }}
      >
        <Card variant="elevated" style={{ padding: 20 }}>
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <Pressable
              onPress={() => setShowAddFunds(true)}
              style={{
                flex: 1,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: theme.primary,
                paddingVertical: 14,
                borderRadius: 14,
                gap: 8,
              }}
            >
              <Ionicons name="add-circle" size={22} color="#fff" />
              <Text style={{ color: '#fff', fontWeight: '600', fontSize: 15 }}>Add Funds</Text>
            </Pressable>
            <Pressable
              style={{
                flex: 1,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: theme.backgroundTertiary,
                paddingVertical: 14,
                borderRadius: 14,
                gap: 8,
              }}
            >
              <Ionicons name="gift" size={22} color={theme.text} />
              <Text style={{ color: theme.text, fontWeight: '600', fontSize: 15 }}>Send Tip</Text>
            </Pressable>
          </View>
        </Card>
      </Animated.View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 24, paddingBottom: 40 }}
      >
        <Animated.View style={{ opacity: fadeAnim }}>
          {/* Add Funds Section */}
          {showAddFunds && (
            <Card style={{ padding: 20, marginBottom: 24 }}>
              <Text style={{ color: theme.text, fontSize: 18, fontWeight: '700', marginBottom: 16 }}>
                Add Funds
              </Text>
              
              {/* Quick amounts */}
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}>
                {QUICK_AMOUNTS.map((amount) => (
                  <Pressable
                    key={amount}
                    onPress={() => {
                      setSelectedAmount(amount);
                      setCustomAmount('');
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    }}
                    style={{
                      paddingVertical: 12,
                      paddingHorizontal: 20,
                      borderRadius: 12,
                      backgroundColor: selectedAmount === amount 
                        ? theme.primary 
                        : theme.backgroundTertiary,
                    }}
                  >
                    <Text
                      style={{
                        color: selectedAmount === amount ? '#fff' : theme.text,
                        fontWeight: '600',
                        fontSize: 16,
                      }}
                    >
                      ${amount}
                    </Text>
                  </Pressable>
                ))}
              </View>

              {/* Custom amount */}
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  backgroundColor: theme.backgroundTertiary,
                  borderRadius: 12,
                  paddingHorizontal: 16,
                  marginBottom: 16,
                }}
              >
                <Text style={{ color: theme.textMuted, fontSize: 18 }}>$</Text>
                <TextInput
                  style={{
                    flex: 1,
                    paddingVertical: 14,
                    paddingHorizontal: 8,
                    fontSize: 18,
                    color: theme.text,
                  }}
                  placeholder="Custom amount"
                  placeholderTextColor={theme.textMuted}
                  keyboardType="numeric"
                  value={customAmount}
                  onChangeText={(text) => {
                    setCustomAmount(text);
                    setSelectedAmount(null);
                  }}
                />
              </View>

              <View style={{ flexDirection: 'row', gap: 12 }}>
                <Button
                  title="Cancel"
                  onPress={() => {
                    setShowAddFunds(false);
                    setSelectedAmount(null);
                    setCustomAmount('');
                  }}
                  variant="ghost"
                  style={{ flex: 1 }}
                />
                <Button
                  title="Add Funds"
                  onPress={handleAddFunds}
                  loading={isLoading}
                  disabled={!selectedAmount && !customAmount}
                  style={{ flex: 1 }}
                />
              </View>
            </Card>
          )}

          {/* Transaction History */}
          <Text style={{ color: theme.text, fontSize: 18, fontWeight: '700', marginBottom: 16 }}>
            Transaction History
          </Text>

          {walletTransactions.length === 0 ? (
            <View style={{ alignItems: 'center', paddingVertical: 40 }}>
              <Ionicons name="receipt-outline" size={48} color={theme.textMuted} />
              <Text style={{ color: theme.textSecondary, marginTop: 12 }}>
                No transactions yet
              </Text>
            </View>
          ) : (
            <View style={{ gap: 2 }}>
              {walletTransactions.map((transaction, index) => {
                const { icon, color } = getTransactionIcon(transaction.type);
                return (
                  <View
                    key={transaction.id}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      padding: 16,
                      backgroundColor: theme.card,
                      borderTopLeftRadius: index === 0 ? 16 : 0,
                      borderTopRightRadius: index === 0 ? 16 : 0,
                      borderBottomLeftRadius: index === walletTransactions.length - 1 ? 16 : 0,
                      borderBottomRightRadius: index === walletTransactions.length - 1 ? 16 : 0,
                    }}
                  >
                    <View
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: 12,
                        backgroundColor: `${color}20`,
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Ionicons name={icon as any} size={22} color={color} />
                    </View>
                    <View style={{ flex: 1, marginLeft: 14 }}>
                      <Text style={{ color: theme.text, fontSize: 15, fontWeight: '600' }}>
                        {transaction.description}
                      </Text>
                      <Text style={{ color: theme.textMuted, fontSize: 13, marginTop: 2 }}>
                        {format(transaction.timestamp, 'MMM d, yyyy • h:mm a')}
                      </Text>
                    </View>
                    <Text
                      style={{
                        color: transaction.amount >= 0 ? theme.success : theme.error,
                        fontSize: 16,
                        fontWeight: '700',
                      }}
                    >
                      {transaction.amount >= 0 ? '+' : ''}${Math.abs(transaction.amount).toFixed(2)}
                    </Text>
                  </View>
                );
              })}
            </View>
          )}
        </Animated.View>
      </ScrollView>
    </View>
  );
}