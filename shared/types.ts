/**
 * Core types for MEKARI platform
 */

export enum UserStatus {
  AVAILABLE = 'AVAILABLE',
  BUSY = 'BUSY',
  DND = 'DND',
  OFFLINE = 'OFFLINE'
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  expertiseTags: string[];
  reputation: number;
  points: number;
  status: UserStatus;
  bio?: string;
  createdAt: Date;
}

export interface ExpertiseTag {
  id: string;
  name: string;
  slug: string;
  description?: string;
}

export interface Thread {
  id: string;
  title: string;
  description: string;
  authorId: string;
  tags: string[];
  isSolved: boolean;
  expertId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Message {
  id: string;
  threadId: string;
  senderId: string;
  content: string;
  type: 'text' | 'code' | 'image';
  metadata?: any;
  createdAt: Date;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'mention' | 'reply' | 'expert_match' | 'badge';
  isRead: boolean;
  link?: string;
  createdAt: Date;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  criteria: string;
}
