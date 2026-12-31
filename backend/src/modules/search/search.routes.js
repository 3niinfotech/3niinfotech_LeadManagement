import { Router } from 'express';
import { authenticate } from '../../middleware/auth.middleware.js';
import { requirePortal } from '../../middleware/portal.middleware.js';
import { PORTALS } from '../../config/portal.config.js';
import * as searchController from './search.controller.js';

const router = Router();

router.use(authenticate);
router.use(requirePortal(PORTALS.ADMIN));
router.get('/suggestions', searchController.searchSuggestions);
router.get('/history', searchController.getSearchHistory);
router.post('/history', searchController.recordSearchHistory);
router.delete('/history/:id', searchController.removeSearchHistoryItem);
router.delete('/history', searchController.clearSearchHistory);
router.get('/', searchController.globalSearch);

export default router;
