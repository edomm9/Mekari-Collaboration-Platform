import { createClient } from 'redis';
import logger from '../utils/logger.js';

class RedisService {
  private client;
  private isConnected: boolean = false;

  constructor() {
    this.client = createClient({
      url: process.env.REDIS_URL || 'redis://localhost:6379'
    });

    this.client.on('error', (err) => logger.error('Redis Client Error', err));
    this.client.on('connect', () => {
      this.isConnected = true;
      logger.info('Redis connected');
    });
  }

  async connect() {
    if (!this.isConnected) {
      await this.client.connect();
    }
  }

  async setPresence(userId: string, status: string) {
    await this.client.hSet('user:presence', userId, status);
  }

  async getPresence(userId: string) {
    return await this.client.hGet('user:presence', userId);
  }

  async updateLeaderboard(userId: string, points: number) {
    await this.client.zAdd('leaderboard:global', {
      score: points,
      value: userId
    });
  }

  async getTopUsers(limit: number = 10) {
    return await this.client.zRangeWithScores('leaderboard:global', 0, limit - 1, {
      REV: true
    });
  }

  getClient() {
    return this.client;
  }
}

export default new RedisService();
