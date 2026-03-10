import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import logger from '../utils/logger.js';

class AuthController {
  async register(req: Request, res: Response) {
    try {
      const { email, password, name, expertiseTags } = req.body;

      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({ message: 'User already exists' });
      }

      const passwordHash = await bcrypt.hash(password, 12);
      const user = new User({
        email,
        passwordHash,
        name,
        expertiseTags,
        reputation: 0,
        points: 0
      });

      await user.save();

      const token = jwt.sign(
        { userId: user._id, email: user.email },
        process.env.NEXTAUTH_SECRET || 'secret',
        { expiresIn: '1h' }
      );

      res.status(201).json({ token, userId: user._id, name: user.name });
    } catch (error) {
      logger.error('Registration error', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;

      const user = await User.findOne({ email });
      if (!user) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const isMatch = await bcrypt.compare(password, user.passwordHash);
      if (!isMatch) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const token = jwt.sign(
        { userId: user._id, email: user.email },
        process.env.NEXTAUTH_SECRET || 'secret',
        { expiresIn: '1h' }
      );

      res.json({ token, userId: user._id, name: user.name });
    } catch (error) {
      logger.error('Login error', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
}

export default new AuthController();
