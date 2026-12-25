import bcrypt from 'bcryptjs';
import { prisma } from '../config/database.js';
import { env } from '../config/env.js';
import { logger } from '../config/logger.js';

// Sukoon counter menu, in the order it appears on the printed menu. Prices in ₹.
// Only items with a confirmed price are listed. Still waiting on prices (add them here when known):
//   Shakes: Nutella Shake · Bhel: Mexican Bhel
//   Bun Maska: Bun Maska, Masala Bun, Nutella Bun, Cheese Bun, Garlic Bun
//   Sandwiches: Bombay, Veg Grilled, Paneer, Cheese Corn, Tandoori · Wraps: Veg Wrap
//   Garlic Bread: Garlic Bread, Chilli Garlic Bread · Pasta: White Sauce, Red Sauce
//   Burgers: Double Patty Burger
// After editing, run `npm run db:seed` to apply it (or change prices from Admin → Products).
const menu: Record<string, [name: string, price: number][]> = {
  Chai: [
    ['Adrak Chai', 20],
    ['Elaichi Chai', 20],
    ['Rose Chai', 20],
    ['Adrak Elaichi Chai', 20],
    ['Chocolate Chai', 20],
    ['Lemon Tea', 25],
    ['Honey Lemon Tea', 30],
  ],
  Coffee: [
    ['Hot Coffee', 30],
    ['Kulhad Coffee', 30],
    ['Black Coffee', 20],
  ],
  'Cold Coffee': [
    ['Classic Cold Coffee', 69],
    ['Vanilla Cold Coffee', 79],
    ['Chocolate Cold Coffee', 79],
    ['Hazelnut Cold Coffee', 89],
    ['Caramel Cold Coffee', 89],
    ['Tiramisu Cold Coffee', 89],
    ['Cheesecake Cold Coffee', 89],
  ],
  Shakes: [
    ['Vanilla Shake', 79],
    ['Oreo Shake', 89],
    ['Lotus Biscoff Shake', 99],
    ['KitKat Shake', 99],
    ['Rich Chocolate Shake', 79],
  ],
  Maggi: [
    ['Plain Maggi', 39],
    ['Mexican Maggi', 79],
    ['Burnt Garlic Maggi', 59],
    ['Cheese Corn Maggi', 69],
    ['Cheese Maggi', 59],
    ['Vegetable Maggi', 49],
  ],
  Wraps: [
    ['Aloo Tikki Wrap', 79],
    ['Paneer Wrap', 89],
  ],
  Fries: [
    ['Salted Fries', 59],
    ['Peri Peri Fries', 69],
    ['Cheese Fries', 79],
    ['Fries with Tandoori Dip', 79],
  ],
  Burgers: [
    ['Aloo Tikki Burger', 49],
    ['Paneer Burger', 79], // noted as "approx." — confirm
    ['Cheese Burger', 69],
  ],
};

export const starterMenu: Record<string, { name: string; price: number; isActive?: boolean }[]> = Object.fromEntries(
  Object.entries(menu).map(([category, items]) => [category, items.map(([name, price]) => ({ name, price }))]),
);

/** First-run only: inserts starter items that are missing by name, so admin edits are never overwritten. */
export async function addMissingStarterMenu() {
  for (const [categoryName, products] of Object.entries(starterMenu)) {
    const category = await prisma.category.upsert({ where: { name: categoryName }, update: {}, create: { name: categoryName } });
    for (const product of products) {
      const exists = await prisma.product.findFirst({ where: { name: product.name } });
      if (!exists) await prisma.product.create({ data: { ...product, categoryId: category.id } });
    }
  }
}

/**
 * Makes the database match the starter menu exactly. Used by `npm run db:seed`, never on server start.
 * Adds missing items, moves items into the right category and applies starter prices. Products and
 * categories that aren't on the menu are switched off rather than deleted, because old bills still reference them.
 */
export async function syncStarterMenu() {
  const menuCategoryIds: string[] = [];
  const menuProductIds: string[] = [];
  for (const [categoryName, products] of Object.entries(starterMenu)) {
    const category = await prisma.category.upsert({ where: { name: categoryName }, update: { isActive: true }, create: { name: categoryName } });
    menuCategoryIds.push(category.id);
    for (const product of products) {
      const existing = await prisma.product.findFirst({ where: { name: product.name } });
      const saved = existing
        ? await prisma.product.update({ where: { id: existing.id }, data: { price: product.price, categoryId: category.id, isActive: true } })
        : await prisma.product.create({ data: { ...product, categoryId: category.id } });
      menuProductIds.push(saved.id);
    }
  }
  const retiredProducts = await prisma.product.updateMany({ where: { id: { notIn: menuProductIds }, isActive: true }, data: { isActive: false } });
  const retiredCategories = await prisma.category.updateMany({ where: { id: { notIn: menuCategoryIds }, isActive: true }, data: { isActive: false } });
  return { items: menuProductIds.length, retiredProducts: retiredProducts.count, retiredCategories: retiredCategories.count };
}

/** Creates the admin from ADMIN_EMAIL / ADMIN_PASSWORD, or resets its password if it already exists. */
export async function upsertAdmin() {
  if (!env.ADMIN_EMAIL || !env.ADMIN_PASSWORD) {
    logger.warn('ADMIN_EMAIL / ADMIN_PASSWORD not set — no admin account created.');
    return false;
  }
  const passwordHash = await bcrypt.hash(env.ADMIN_PASSWORD, 12);
  await prisma.user.upsert({
    where: { email: env.ADMIN_EMAIL },
    update: { passwordHash, role: 'ADMIN', isActive: true },
    create: { name: env.ADMIN_NAME, email: env.ADMIN_EMAIL, passwordHash, role: 'ADMIN' },
  });
  return true;
}

/**
 * Runs on server start. Only does work the very first time (no admin exists yet):
 * creates the admin account and fills in the starter menu.
 */
export async function runFirstTimeSetup() {
  const adminCount = await prisma.user.count({ where: { role: 'ADMIN' } });
  if (adminCount > 0) return;
  if (!(await upsertAdmin())) return;
  await addMissingStarterMenu();
  logger.info(`First-time setup done. Admin login: ${env.ADMIN_EMAIL}`);
}
