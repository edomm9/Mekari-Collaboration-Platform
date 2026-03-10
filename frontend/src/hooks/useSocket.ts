'use client';

import { useEffect, useRef } from 'react';
import { io, Socket } from 'socket.io-client';
import { useAppStore } from '../store/useAppStore';
import { UserStatus } from '../../../shared/types';

export const useSocket = (userId?: string) => {
  const socketRef = useRef<Socket | null>(null);
  const { addNotification, setStatus } = useAppStore();

  useEffect(() => {
    if (!userId) return;

    const socket = io(process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3000', {
      query: { userId },
    });

    socketRef.current = socket;

    socket.on('connect', () => {
      console.log('Connected to socket server');
      setStatus(UserStatus.AVAILABLE);
    });

    socket.on('new_thread_match', (data) => {
      addNotification({
        id: Math.random().toString(),
        userId,
        title: 'Expert Match Found!',
        message: `You've been matched for: ${data.title}`,
        type: 'expert_match',
        isRead: false,
        link: `/threads/${data.threadId}`,
        createdAt: new Date(),
      });
    });

    socket.on('new_message', (message) => {
      // Handle new message globally if needed (e.g., sound or toast)
      console.log('New message received:', message);
    });

    socket.on('presence_update', ({ userId: updatedUserId, status }) => {
      // Handle presence updates for other users if needed
    });

    return () => {
      socket.disconnect();
    };
  }, [userId, addNotification, setStatus]);

  return socketRef.current;
};
