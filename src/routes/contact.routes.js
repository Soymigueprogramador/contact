import express from "express";
import { handleContact } from '../controllers/contact.controller.js';
import { contactLimiter } from '../middlewares/rateLimit.js';

const router = express.Router();

router.post('/', contactLimiter, handleContact);

export default router;