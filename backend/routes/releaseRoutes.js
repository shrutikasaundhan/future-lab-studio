import express from 'express';
import multer from 'multer';
import {
  getReleases,
  createRelease,
  deleteRelease,
} from '../controllers/releaseController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 50 * 1024 * 1024 },
});

router.get('/', protect, getReleases);
router.post(
  '/',
  protect,
  upload.fields([
    { name: 'audioFile', maxCount: 1 },
    { name: 'artworkFile', maxCount: 1 },
  ]),
  createRelease
);
router.delete('/:id', protect, deleteRelease);

export default router;
