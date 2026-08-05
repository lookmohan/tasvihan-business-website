import bcrypt from "bcrypt";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const adminExists = await prisma.admin.findUnique({
    where: {
      email: "admin@tasvihan.com",
    },
  });

  if (adminExists) {
    console.log("Admin already exists.");
    return;
  }

  const hashedPassword = await bcrypt.hash("Admin@123", 10);

  await prisma.admin.create({
    data: {
      name: "Administrator",
      email: "admin@tasvihan.com",
      password: hashedPassword,
    },
  });

  console.log("Admin account created.");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });