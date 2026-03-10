import Groq from 'groq-sdk';
import SolvedIssue from '../models/SolvedIssue.js';
import logger from '../utils/logger.js';

class AIService {
  private groq: Groq | null = null;

  constructor() {
    if (process.env.GROQ_API_KEY) {
      this.groq = new Groq({
        apiKey: process.env.GROQ_API_KEY
      });
    }
  }

  async getResponse(query: string, context: string[] = []) {
    try {
      // 1. Search knowledge repository first
      const similarIssues = await SolvedIssue.find(
        { $text: { $search: query } },
        { score: { $meta: 'textScore' } }
      )
      .sort({ score: { $meta: 'textScore' } })
      .limit(2);

      let systemPrompt = "You are MEKARI AI, a technical peer-support assistant. Be concise and helpful.";
      
      if (similarIssues.length > 0) {
        systemPrompt += "\nUse the following solved issues as reference:\n" + 
          similarIssues.map(i => `Summary: ${i.summary}\nSolution: ${i.solution}`).join('\n---\n');
      }

      if (!this.groq) {
        return "I'm currently in offline mode. Based on my database: " + 
          (similarIssues[0]?.solution || "I couldn't find a direct match. Please wait for an expert.");
      }

      const chatCompletion = await this.groq.chat.completions.create({
        messages: [
          { role: 'system', content: systemPrompt },
          ...context.map(c => ({ role: 'user' as const, content: c })),
          { role: 'user', content: query }
        ],
        model: process.env.GROQ_MODEL || 'llama-3.1-8b-instruct',
      });

      return chatCompletion.choices[0]?.message?.content || "I'm sorry, I couldn't process that.";
    } catch (error) {
      logger.error('AI Service Error', error);
      return "I encountered an error. Please try again or ask a human expert.";
    }
  }
}

export default new AIService();
