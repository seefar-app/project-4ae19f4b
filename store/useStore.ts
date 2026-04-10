import { create } from 'zustand';
import type { 
  Stream, 
  ChatMessage, 
  Bookmark, 
  Game, 
  Streamer,
  Notification 
} from '@/types';

interface StoreState {
  // Streams
  streams: Stream[];
  trendingStreams: Stream[];
  followedStreams: Stream[];
  currentStream: Stream | null;
  
  // Chat
  chatMessages: ChatMessage[];
  
  // Bookmarks
  bookmarks: Bookmark[];
  
  // Games & Categories
  games: Game[];
  
  // Streamers
  streamers: Streamer[];
  followedStreamers: string[];
  
  // Notifications
  notifications: Notification[];
  unreadCount: number;
  
  // UI State
  isLoading: boolean;
  searchQuery: string;
  selectedCategory: string | null;
  selectedQuality: string;
  
  // Actions
  setStreams: (streams: Stream[]) => void;
  setCurrentStream: (stream: Stream | null) => void;
  addChatMessage: (message: ChatMessage) => void;
  clearChat: () => void;
  addBookmark: (bookmark: Bookmark) => void;
  removeBookmark: (streamId: string) => void;
  isBookmarked: (streamId: string) => boolean;
  followStreamer: (streamerId: string) => void;
  unfollowStreamer: (streamerId: string) => void;
  isFollowing: (streamerId: string) => boolean;
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: string | null) => void;
  setSelectedQuality: (quality: string) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  fetchStreams: () => Promise<void>;
  fetchStreamById: (id: string) => Promise<Stream | null>;
}

// Mock data
const mockGames: Game[] = [
  { id: '1', name: 'Valorant', image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400', viewers: 245000, streamCount: 3200 },
  { id: '2', name: 'League of Legends', image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400', viewers: 189000, streamCount: 2800 },
  { id: '3', name: 'Fortnite', image: 'https://images.unsplash.com/photo-1589241062272-c0a000072dfa?w=400', viewers: 156000, streamCount: 2100 },
  { id: '4', name: 'Minecraft', image: 'https://images.unsplash.com/photo-1587573089734-599d584d71a7?w=400', viewers: 134000, streamCount: 1900 },
  { id: '5', name: 'Call of Duty', image: 'https://images.unsplash.com/photo-1552820728-8b83bb6b2b0a?w=400', viewers: 98000, streamCount: 1400 },
  { id: '6', name: 'Just Chatting', image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400', viewers: 312000, streamCount: 4500 },
];

const mockStreamers: Streamer[] = [
  {
    id: 's1',
    username: 'NightOwlGamer',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    bio: 'Pro FPS player | 10+ years gaming | Daily streams',
    followers: 1245000,
    totalViews: 45000000,
    verified: true,
    isLive: true,
    currentStreamId: '1',
    games: ['Valorant', 'CS2', 'Apex Legends'],
    socialLinks: { twitter: '@nightowl', discord: 'nightowl' },
  },
  {
    id: 's2',
    username: 'PixelQueen',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    bio: 'Variety streamer | Cozy vibes | Community first 💜',
    followers: 890000,
    totalViews: 32000000,
    verified: true,
    isLive: true,
    currentStreamId: '2',
    games: ['Minecraft', 'Stardew Valley', 'Animal Crossing'],
    socialLinks: { twitter: '@pixelqueen', youtube: 'PixelQueen' },
  },
  {
    id: 's3',
    username: 'SpeedRunner_X',
    avatar: 'https://randomuser.me/api/portraits/men/67.jpg',
    bio: 'World record holder | Speedruns daily | !records',
    followers: 567000,
    totalViews: 18000000,
    verified: true,
    isLive: false,
    games: ['Dark Souls', 'Elden Ring', 'Hollow Knight'],
    socialLinks: { youtube: 'SpeedRunnerX' },
  },
  {
    id: 's4',
    username: 'ChillStreams',
    avatar: 'https://randomuser.me/api/portraits/women/28.jpg',
    bio: 'Music & gaming | Lo-fi beats | Positive vibes only',
    followers: 432000,
    totalViews: 12000000,
    verified: false,
    isLive: true,
    currentStreamId: '4',
    games: ['Just Chatting', 'Music'],
    socialLinks: { instagram: '@chillstreams' },
  },
];

const mockStreams: Stream[] = [
  {
    id: '1',
    streamerId: 's1',
    streamerName: 'NightOwlGamer',
    streamerAvatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    title: '🔴 RANKED GRIND TO IMMORTAL | !discord !socials',
    description: 'Climbing the ranked ladder in Valorant. Come hang out!',
    game: 'Valorant',
    category: 'fps',
    thumbnail: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800',
    viewerCount: 12450,
    duration: 14400,
    startTime: new Date(Date.now() - 14400000),
    status: 'live',
    quality: ['1080p60', '720p60', '720p30', '480p30', 'auto'],
    isLive: true,
    tags: ['English', 'Competitive', 'FPS'],
  },
  {
    id: '2',
    streamerId: 's2',
    streamerName: 'PixelQueen',
    streamerAvatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    title: '✨ Cozy Minecraft Building | New World Day 7',
    description: 'Building a magical forest village. Chill vibes only!',
    game: 'Minecraft',
    category: 'indie',
    thumbnail: 'https://images.unsplash.com/photo-1587573089734-599d584d71a7?w=800',
    viewerCount: 8920,
    duration: 10800,
    startTime: new Date(Date.now() - 10800000),
    status: 'live',
    quality: ['1080p60', '720p60', '720p30', '480p30', 'auto'],
    isLive: true,
    tags: ['English', 'Cozy', 'Creative'],
  },
  {
    id: '3',
    streamerId: 's3',
    streamerName: 'SpeedRunner_X',
    streamerAvatar: 'https://randomuser.me/api/portraits/men/67.jpg',
    title: 'WR ATTEMPTS - Elden Ring Any% | Day 45',
    description: 'Going for the world record. Current PB: 23:45',
    game: 'Elden Ring',
    category: 'rpg',
    thumbnail: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800',
    viewerCount: 5670,
    duration: 0,
    startTime: new Date(),
    status: 'offline',
    quality: ['1080p60', '720p60', '720p30', '480p30', 'auto'],
    isLive: false,
    tags: ['English', 'Speedrun', 'RPG'],
  },
  {
    id: '4',
    streamerId: 's4',
    streamerName: 'ChillStreams',
    streamerAvatar: 'https://randomuser.me/api/portraits/women/28.jpg',
    title: '🎵 Lo-fi & Chat | Late Night Vibes',
    description: 'Playing some chill music and chatting with you all!',
    game: 'Just Chatting',
    category: 'just_chatting',
    thumbnail: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800',
    viewerCount: 3420,
    duration: 7200,
    startTime: new Date(Date.now() - 7200000),
    status: 'live',
    quality: ['1080p60', '720p60', '720p30', '480p30', 'auto'],
    isLive: true,
    tags: ['English', 'Music', 'Chill'],
  },
  {
    id: '5',
    streamerId: 's5',
    streamerName: 'ProLeague_Official',
    streamerAvatar: 'https://randomuser.me/api/portraits/men/45.jpg',
    title: '🏆 GRAND FINALS - Team Alpha vs Team Omega',
    description: 'The championship match is HERE!',
    game: 'League of Legends',
    category: 'moba',
    thumbnail: 'https://images.unsplash.com/photo-1493711662062-fa541f7f3d24?w=800',
    viewerCount: 89500,
    duration: 5400,
    startTime: new Date(Date.now() - 5400000),
    status: 'live',
    quality: ['1080p60', '720p60', '720p30', '480p30', 'auto'],
    isLive: true,
    tags: ['English', 'Esports', 'Tournament'],
  },
  {
    id: '6',
    streamerId: 's6',
    streamerName: 'RetroGamer99',
    streamerAvatar: 'https://randomuser.me/api/portraits/men/22.jpg',
    title: 'Classic N64 Games Marathon | Nostalgia Trip',
    description: 'Playing through the best N64 games ever made!',
    game: 'Retro',
    category: 'indie',
    thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800',
    viewerCount: 2150,
    duration: 18000,
    startTime: new Date(Date.now() - 18000000),
    status: 'live',
    quality: ['720p60', '720p30', '480p30', 'auto'],
    isLive: true,
    tags: ['English', 'Retro', 'Nostalgia'],
  },
];

const mockChatMessages: ChatMessage[] = [
  {
    id: 'c1',
    streamId: '1',
    userId: 'u1',
    username: 'GamerDude42',
    avatar: 'https://randomuser.me/api/portraits/men/15.jpg',
    message: 'Let\'s gooo! 🔥',
    timestamp: new Date(Date.now() - 5000),
    isMod: false,
    isPinned: false,
    isSubscriber: true,
  },
  {
    id: 'c2',
    streamId: '1',
    userId: 'u2',
    username: 'NightBot',
    avatar: 'https://ui-avatars.com/api/?name=NightBot&background=7c3aed&color=fff',
    message: 'Welcome to the stream! Remember to follow for notifications.',
    timestamp: new Date(Date.now() - 4000),
    isMod: true,
    isPinned: true,
    isSubscriber: false,
  },
  {
    id: 'c3',
    streamId: '1',
    userId: 'u3',
    username: 'ShadowKnight',
    avatar: 'https://randomuser.me/api/portraits/men/33.jpg',
    message: 'That play was insane!',
    timestamp: new Date(Date.now() - 3000),
    isMod: false,
    isPinned: false,
    isSubscriber: true,
  },
  {
    id: 'c4',
    streamId: '1',
    userId: 'u4',
    username: 'StreamFan_123',
    avatar: 'https://randomuser.me/api/portraits/women/22.jpg',
    message: 'Hey everyone! First time here 👋',
    timestamp: new Date(Date.now() - 2000),
    isMod: false,
    isPinned: false,
    isSubscriber: false,
  },
  {
    id: 'c5',
    streamId: '1',
    userId: 'u5',
    username: 'ProTipper',
    avatar: 'https://randomuser.me/api/portraits/men/55.jpg',
    message: '💎 Donated $10 - Keep up the great content!',
    timestamp: new Date(Date.now() - 1000),
    isMod: false,
    isPinned: false,
    isSubscriber: true,
  },
];

const mockNotifications: Notification[] = [
  {
    id: 'n1',
    type: 'stream_live',
    title: 'NightOwlGamer is live!',
    message: 'RANKED GRIND TO IMMORTAL',
    timestamp: new Date(Date.now() - 3600000),
    read: false,
    data: { streamId: '1' },
  },
  {
    id: 'n2',
    type: 'new_follower',
    title: 'New follower!',
    message: 'GamerDude42 started following you',
    timestamp: new Date(Date.now() - 7200000),
    read: false,
  },
  {
    id: 'n3',
    type: 'tip_received',
    title: 'You received a tip!',
    message: 'ProTipper sent you $10',
    timestamp: new Date(Date.now() - 86400000),
    read: true,
  },
];

export const useStore = create<StoreState>((set, get) => ({
  // Initial State
  streams: mockStreams,
  trendingStreams: mockStreams.filter(s => s.isLive).sort((a, b) => b.viewerCount - a.viewerCount),
  followedStreams: [],
  currentStream: null,
  chatMessages: mockChatMessages,
  bookmarks: [],
  games: mockGames,
  streamers: mockStreamers,
  followedStreamers: ['s1', 's2'],
  notifications: mockNotifications,
  unreadCount: mockNotifications.filter(n => !n.read).length,
  isLoading: false,
  searchQuery: '',
  selectedCategory: null,
  selectedQuality: 'auto',

  // Actions
  setStreams: (streams) => set({ streams }),
  
  setCurrentStream: (stream) => set({ currentStream: stream }),
  
  addChatMessage: (message) => set((state) => ({
    chatMessages: [...state.chatMessages, message],
  })),
  
  clearChat: () => set({ chatMessages: [] }),
  
  addBookmark: (bookmark) => set((state) => ({
    bookmarks: [...state.bookmarks, bookmark],
  })),
  
  removeBookmark: (streamId) => set((state) => ({
    bookmarks: state.bookmarks.filter(b => b.streamId !== streamId),
  })),
  
  isBookmarked: (streamId) => {
    return get().bookmarks.some(b => b.streamId === streamId);
  },
  
  followStreamer: (streamerId) => set((state) => ({
    followedStreamers: [...state.followedStreamers, streamerId],
  })),
  
  unfollowStreamer: (streamerId) => set((state) => ({
    followedStreamers: state.followedStreamers.filter(id => id !== streamerId),
  })),
  
  isFollowing: (streamerId) => {
    return get().followedStreamers.includes(streamerId);
  },
  
  setSearchQuery: (query) => set({ searchQuery: query }),
  
  setSelectedCategory: (category) => set({ selectedCategory: category }),
  
  setSelectedQuality: (quality) => set({ selectedQuality: quality }),
  
  markNotificationRead: (id) => set((state) => ({
    notifications: state.notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ),
    unreadCount: state.unreadCount - 1,
  })),
  
  markAllNotificationsRead: () => set((state) => ({
    notifications: state.notifications.map(n => ({ ...n, read: true })),
    unreadCount: 0,
  })),
  
  fetchStreams: async () => {
    set({ isLoading: true });
    await new Promise(resolve => setTimeout(resolve, 1000));
    set({ 
      streams: mockStreams,
      trendingStreams: mockStreams.filter(s => s.isLive).sort((a, b) => b.viewerCount - a.viewerCount),
      isLoading: false 
    });
  },
  
  fetchStreamById: async (id) => {
    set({ isLoading: true });
    await new Promise(resolve => setTimeout(resolve, 500));
    const stream = mockStreams.find(s => s.id === id) || null;
    set({ currentStream: stream, isLoading: false });
    return stream;
  },
}));