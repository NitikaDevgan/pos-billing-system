import type { RequestHandler } from 'express';
import { settingService } from './setting.service.js';
export const getSettings: RequestHandler = async (_request, response, next) => { try { response.json({ success: true, data: await settingService.get() }); } catch (error) { next(error); } };
export const updateSettings: RequestHandler = async (request, response, next) => { try { response.json({ success: true, data: await settingService.update(request.body) }); } catch (error) { next(error); } };
