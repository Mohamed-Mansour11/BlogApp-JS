import { Router } from 'express';
import * as blogController from './blog.controller.js';

const router = Router();

router.get('/', blogController.getAllBlogs);
router.post('/', blogController.addBlog);
router.get('/user-blogs', blogController.getUserBlogs);

export default router;