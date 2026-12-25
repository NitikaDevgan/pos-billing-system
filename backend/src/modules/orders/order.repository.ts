import type { Prisma } from '@prisma/client';
import { prisma } from '../../config/database.js';
const withItems = { items: { orderBy: { name: 'asc' } } } satisfies Prisma.OrderInclude;
export const orderRepository = {
  findProducts: (ids: string[]) => prisma.product.findMany({ where: { id: { in: ids } }, include: { category: true } }),
  create: (data: Prisma.OrderCreateInput) => prisma.order.create({ data, include: withItems }),
  findById: (id: string) => prisma.order.findUnique({ where: { id }, include: withItems }),
  /** Newest first. `before` is a bill number: pass the last one you have to get the next (older) page. */
  findRecent: (limit: number, before?: number) =>
    prisma.order.findMany({ where: before ? { billNumber: { lt: before } } : undefined, include: withItems, orderBy: { billNumber: 'desc' }, take: limit }),
};
