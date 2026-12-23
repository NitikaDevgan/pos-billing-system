import { Router } from 'express';
import { adminOnly } from '../../middleware/auth.middleware.js';
import { validateRequest } from '../../middleware/validation.middleware.js';
import { getSettings, updateSettings } from './setting.controller.js';
import { settingGetSchema, settingUpdateSchema } from './setting.validator.js';
export const settingRouter = Router();
// The POS reads the GST rate to show the bill total; only the admin can change it.
settingRouter.get('/', validateRequest(settingGetSchema), getSettings);
settingRouter.put('/', ...adminOnly, validateRequest(settingUpdateSchema), updateSettings);
