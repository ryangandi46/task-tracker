import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  const email = process.env.ADMIN_EMAIL || "pm@example.com";
  const raw = process.env.ADMIN_PASSWORD || "changeme123";
  const hash = await bcrypt.hash(raw, 10);

  await prisma.user.upsert({
    where: { email },
    create: { email, passwordHash: hash },
    update: {},
  });

  console.log(`Seeded admin user: ${email}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
