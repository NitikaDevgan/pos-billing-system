export interface Settings {
  /** Prisma Decimal is serialised as a string, e.g. "5.00". */
  gstRate: string;
  gstin: string;
  updatedAt: string;
}

export interface SettingsInput {
  gstRate: number;
  gstin: string;
}
