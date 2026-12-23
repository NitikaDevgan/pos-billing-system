import { prisma } from '../../config/database.js';
import type { SettingInput } from './setting.validator.js';
// Settings live in a single row (id = 1); upsert creates it with the schema defaults on first use.
const SETTINGS_ID = 1;
export const settingRepository = {
  get: () => prisma.setting.upsert({ where: { id: SETTINGS_ID }, update: {}, create: { id: SETTINGS_ID } }),
  update: (data: SettingInput) => prisma.setting.upsert({ where: { id: SETTINGS_ID }, update: data, create: { id: SETTINGS_ID, ...data } }),
};
