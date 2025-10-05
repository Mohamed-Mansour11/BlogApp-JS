import { Router } from 'express';
import * as userController from './user.controller.js';

const router = Router();

router.get('/profile/:id', userController.getUserProfile);
router.get('/search', userController.searchUsers);
router.patch('/:id', userController.updateUser);
router.delete('/:id', userController.deleteUser);

export default router;