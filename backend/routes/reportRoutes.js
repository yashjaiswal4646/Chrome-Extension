import express from 'express';
import { saveReport, getReports } from '../controllers/reportController.js';

const router = express.Router();

router.post('/', saveReport);
router.get('/', getReports);

export default router;