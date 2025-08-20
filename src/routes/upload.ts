// src/routes/upload.ts
import express from 'express';
import { upload } from '../middleware/uploadMiddleware';
import { handleUpload } from '../controllers/incidentController';
import { ensureAuth, requireRole } from '../middleware/authMiddleware';
import '../config/passport'; // Import passport config only for this route

const router = express.Router();

router.post('/upload', ensureAuth, requireRole('officer'), upload.single('file'), handleUpload);

export default router;
