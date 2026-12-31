import { Router } from 'express';
import { authenticate, authorize } from '../../middleware/auth.middleware.js';
import { requirePortal } from '../../middleware/portal.middleware.js';
import { PORTALS } from '../../config/portal.config.js';
import { PERMISSIONS } from '../../config/permissions.js';
import * as ctrl from './email.controller.js';

const router = Router();

router.use(authenticate);
router.use(requirePortal(PORTALS.ADMIN));

const settingsView = authorize(PERMISSIONS.SETTINGS_VIEW, PERMISSIONS.SETTINGS_UPDATE);
const settingsManage = authorize(PERMISSIONS.SETTINGS_UPDATE);
const composeAccess = authorize(
  PERMISSIONS.SETTINGS_VIEW,
  PERMISSIONS.SETTINGS_UPDATE,
  PERMISSIONS.STUDENTS_VIEW,
  PERMISSIONS.ENQUIRIES_VIEW,
  PERMISSIONS.LEADS_VIEW,
);

router.get('/status', settingsView, ctrl.getStatus);
router.put('/settings', settingsManage, ctrl.updateSettings);
router.get('/recipients', composeAccess, ctrl.getRecipients);
router.get('/history', composeAccess, ctrl.getEmailHistory);
router.delete('/history/:id', composeAccess, ctrl.deleteEmailHistory);
router.post('/preview-custom', composeAccess, ctrl.previewCustomEmail);
router.post('/dispatch-custom', composeAccess, ctrl.dispatchCustomEmail);
router.get('/templates', settingsView, ctrl.getTemplates);
router.get('/templates/:code', settingsView, ctrl.getTemplateByCode);
router.put('/templates/:code', settingsManage, ctrl.updateTemplate);
router.post('/templates/:code/test-send', settingsManage, ctrl.sendTestTemplate);
router.post('/test-send', settingsManage, ctrl.sendTest);
router.get('/preview/:templateKey', settingsView, ctrl.getTemplatePreview);

export default router;
