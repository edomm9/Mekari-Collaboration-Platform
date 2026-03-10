import User, { IUser } from '../models/User.js';
import RedisService from './RedisService.js';
import { UserStatus } from '../../../shared/types.js';

class ExpertMatchingService {
  /**
   * Weighted Expert Matching Algorithm
   * Tag match: 50%
   * Reputation: 30%
   * Response rate: 15%
   * Online bonus: 5%
   */
  async findExperts(tags: string[], limit: number = 5) {
    // 1. Find users with matching tags
    const potentialExperts = await User.find({
      expertiseTags: { $in: tags },
      status: { $ne: UserStatus.OFFLINE }
    }).populate('expertiseTags');

    const scoredExperts = await Promise.all(potentialExperts.map(async (user) => {
      let score = 0;

      // Tag Match (50%)
      const userTagSlugs = user.expertiseTags.map((t: any) => t.slug);
      const matchingTags = tags.filter(t => userTagSlugs.includes(t));
      const tagScore = (matchingTags.length / tags.length) * 50;
      score += tagScore;

      // Reputation (30%)
      // Normalize reputation (assume 1000 is max for scoring purposes)
      const reputationScore = Math.min((user.reputation / 1000) * 30, 30);
      score += reputationScore;

      // Response Rate / Time (15%)
      // Lower response time is better. Assume 300s (5min) is baseline.
      const responseScore = user.totalResponses > 0 
        ? Math.max(15 - (user.responseTime / 300) * 15, 0)
        : 5; // Default for new experts
      score += responseScore;

      // Online Bonus (5%)
      const presence = await RedisService.getPresence(user._id.toString());
      if (presence === UserStatus.AVAILABLE) {
        score += 5;
      } else if (presence === UserStatus.BUSY) {
        score += 2;
      }

      return { user, score };
    }));

    // Sort by score descending
    return scoredExperts
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map(item => item.user);
  }
}

export default new ExpertMatchingService();
