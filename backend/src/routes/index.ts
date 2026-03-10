import { Router } from 'express';
import AuthController from '../controllers/AuthController.js';
import ThreadController from '../controllers/ThreadController.js';

const router = Router();

// Auth Routes
router.post('/auth/register', AuthController.register);
router.post('/auth/login', AuthController.login);

// Thread Routes
router.post('/threads', ThreadController.create);
router.get('/threads/:threadId/messages', ThreadController.getMessages);
router.post('/threads/messages', ThreadController.sendMessage);

export default router;
