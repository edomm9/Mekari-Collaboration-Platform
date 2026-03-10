import { Server } from 'socket.io';
import { Server as HttpServer } from 'http';
import RedisService from './RedisService.js';
import logger from '../utils/logger.js';
import { UserStatus } from '../../../shared/types.js';

class SocketService {
  private io: Server | null = null;

  init(server: HttpServer) {
    this.io = new Server(server, {
      cors: {
        origin: '*',
        methods: ['GET', 'POST']
      }
    });

    this.io.on('connection', (socket) => {
      const userId = socket.handshake.query.userId as string;
      if (!userId) return;

      logger.info(`User connected: ${userId}`);
      socket.join(`user:${userId}`);

      // Set presence to Available on connect
      RedisService.setPresence(userId, UserStatus.AVAILABLE);
      this.broadcastPresence(userId, UserStatus.AVAILABLE);

      socket.on('join_thread', (threadId: string) => {
        socket.join(`thread:${threadId}`);
        logger.info(`User ${userId} joined thread ${threadId}`);
      });

      socket.on('leave_thread', (threadId: string) => {
        socket.leave(`thread:${threadId}`);
      });

      socket.on('typing', ({ threadId, isTyping }) => {
        socket.to(`thread:${threadId}`).emit('user_typing', { userId, isTyping });
      });

      socket.on('disconnect', () => {
        logger.info(`User disconnected: ${userId}`);
        RedisService.setPresence(userId, UserStatus.OFFLINE);
        this.broadcastPresence(userId, UserStatus.OFFLINE);
      });
    });
  }

  broadcastPresence(userId: string, status: string) {
    this.io?.emit('presence_update', { userId, status });
  }

  emitToThread(threadId: string, event: string, data: any) {
    this.io?.to(`thread:${threadId}`).emit(event, data);
  }

  emitToUser(userId: string, event: string, data: any) {
    this.io?.to(`user:${userId}`).emit(event, data);
  }
}

export default new SocketService();
