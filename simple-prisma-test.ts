import "dotenv/config";
import prisma from "./src/config/prisma.ts";

async function main() {
  try {
    const users = await prisma.users.findMany();
    console.log("Users:", users);
  } catch (error) {
    console.error("Database connection or query failed:", error);
  } finally {
    await prisma.$disconnect();
  }
}

main();
