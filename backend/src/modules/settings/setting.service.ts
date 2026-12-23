import { settingRepository } from './setting.repository.js';
import type { SettingInput } from './setting.validator.js';
export const settingService = {
  get: () => settingRepository.get(),
  update: (input: SettingInput) => settingRepository.update(input),
};
