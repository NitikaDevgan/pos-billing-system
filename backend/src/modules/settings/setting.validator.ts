import { z } from 'zod';
const settingBody = z.object({
  gstRate: z.number().min(0).max(28),
  gstin: z.string().trim().toUpperCase().regex(/^$|^[0-9A-Z]{15}$/, 'GSTIN must be 15 letters/digits, or left blank'),
});
export const settingGetSchema = z.object({ body: z.unknown().optional(), params: z.object({}), query: z.object({}) });
export const settingUpdateSchema = z.object({ body: settingBody, params: z.object({}), query: z.object({}) });
export type SettingInput = z.infer<typeof settingBody>;
