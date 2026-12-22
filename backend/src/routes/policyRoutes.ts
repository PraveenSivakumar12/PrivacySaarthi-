import { Router } from 'express';
import { analyzePolicy, chatWithPolicy, healthCheck } from '../controllers/policyController';
import { validateAnalyzeRequest, validateChatRequest } from '../middleware/validation';

const router = Router();

router.get('/health', healthCheck);
router.post('/analyze', validateAnalyzeRequest, analyzePolicy);
router.post('/chat', validateChatRequest, chatWithPolicy);

export default router;
