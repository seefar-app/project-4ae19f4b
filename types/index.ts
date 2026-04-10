export interface User {
  id: string;
  username: string;
  email: string;
  avatar: string;
  bio: string;
  followers: number;
  following: number;
  verified: boolean;
  joinDate: Date;
  walletBalance: number;
}

export interface Stream {
  id: string;
  streamerId: string;
  streamerName: string;
  streamerAvatar: string;
  title: string;
  description: string;
  game: string;
  category: StreamCategory;
  thumbnail: string;
  viewerCount: number;
  duration: number;
  startTime: Date;
  status: StreamStatus;
  quality: StreamQuality[];
  isLive: boolean;
  tags: string[];
}

export interface StreamSession {
  id: string;
  streamId: string;
  startTime: Date;
  endTime?: Date;
  totalViewers: number;
  peakViewers: number;
  chatMessages: number;
  earnings: number;
}

export interface ChatMessage {
  id: string;
  streamId: string;
  userId: string;
  username: string;
  avatar: string;
  message: string;
  timestamp: Date;
  isMod: boolean;
  isPinned: boolean;
  isSubscriber: boolean;
}

export interface Follow {
  id: string;
  followerId: string;
  streamerId: string;
  createdAt: Date;
  notificationsEnabled: boolean;
}

export interface Tip {
  id: string;
  senderId: string;
  senderName: string;
  streamerId: string;
  amount: number;
  message: string;
  timestamp: Date;
}

export interface Clip {
  id: string;
  streamId: string;
  creatorId: string;
  title: string;
  thumbnail: string;
  duration: number;
  views: number;
  createdAt: Date;
}

export interface Bookmark {
  id: string;
  userId: string;
  streamId: string;
  savedAt: Date;
  category: string;
}

export interface Streamer {
  id: string;
  username: string;
  avatar: string;
  bio: string;
  followers: number;
  totalViews: number;
  verified: boolean;
  isLive: boolean;
  currentStreamId?: string;
  games: string[];
  socialLinks: SocialLinks;
}

export interface SocialLinks {
  twitter?: string;
  youtube?: string;
  discord?: string;
  instagram?: string;
}

export interface WalletTransaction {
  id: string;
  type: 'deposit' | 'tip_sent' | 'tip_received' | 'withdrawal';
  amount: number;
  description: string;
  timestamp: Date;
  status: 'completed' | 'pending' | 'failed';
}

export type StreamStatus = 'live' | 'offline' | 'scheduled' | 'ended' | 'archived';

export type StreamCategory = 
  | 'fps'
  | 'rpg'
  | 'strategy'
  | 'moba'
  | 'sports'
  | 'racing'
  | 'horror'
  | 'indie'
  | 'just_chatting'
  | 'music';

export type StreamQuality = '1080p60' | '720p60' | '720p30' | '480p30' | '360p30' | 'auto';

export interface Game {
  id: string;
  name: string;
  image: string;
  viewers: number;
  streamCount: number;
}

export interface Notification {
  id: string;
  type: 'stream_live' | 'new_follower' | 'tip_received' | 'mention';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  data?: Record<string, any>;
}