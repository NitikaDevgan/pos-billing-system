import { syncStarterMenu, upsertAdmin } from "../src/bootstrap/firstRun.js";
import { prisma } from "../src/config/database.js";

// Manual re-run of the first-time setup: resets the admin password from .env and makes the menu
// match the starter menu in src/bootstrap/firstRun.ts, prices included. Products and categories
// that aren't on it are switched off, not deleted, so old bills stay intact.
async function main() {
  await upsertAdmin();
  const menu = await syncStarterMenu();
  console.log(
    `Seed complete. ${menu.items} menu items in place; switched off ${menu.retiredProducts} old products and ${menu.retiredCategories} old categories.`,
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
