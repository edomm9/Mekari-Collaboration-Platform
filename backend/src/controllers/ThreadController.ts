import { Request, Response } from 'express';
import Thread from '../models/Thread.js';
import Message from '../models/Message.js';
import ExpertMatchingService from '../services/ExpertMatchingService.js';
import SocketService from '../services/SocketService.js';
import AIService from '../services/AIService.js';
import logger from '../utils/logger.js';

class ThreadController {
  async create(req: Request, res: Response) {
    try {
      const { title, description, tags, channelId, authorId } = req.body;

      const thread = new Thread({
        title,
        description,
        tags,
        channelId,
        authorId,
        isSolved: false
      });

      await thread.save();

      // 1. Get AI First Response
      const aiResponse = await AIService.getResponse(description);
      const aiMessage = new Message({
        threadId: thread._id,
        senderId: authorId, // In real app, use a dedicated AI user ID
        content: aiResponse,
        type: 'text',
        metadata: { isAI: true }
      });
      await aiMessage.save();

      // 2. Match Experts
      const experts = await ExpertMatchingService.findExperts(tags);
      
      // 3. Notify Experts via Socket
      experts.forEach(expert => {
        SocketService.emitToUser(expert._id.toString(), 'new_thread_match', {
          threadId: thread._id,
          title: thread.title
        });
      });

      res.status(201).json({ thread, aiResponse });
    } catch (error) {
      logger.error('Thread creation error', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async getMessages(req: Request, res: Response) {
    try {
      const { threadId } = req.params;
      const messages = await Message.find({ threadId }).sort({ createdAt: 1 });
      res.json(messages);
    } catch (error) {
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async sendMessage(req: Request, res: Response) {
    try {
      const { threadId, senderId, content, type } = req.body;
      const message = new Message({ threadId, senderId, content, type });
      await message.save();

      SocketService.emitToThread(threadId, 'new_message', message);

      res.status(201).json(message);
    } catch (error) {
      res.status(500).json({ message: 'Internal server error' });
    }
  }
}

export default new ThreadController();
