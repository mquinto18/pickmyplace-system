import "dotenv/config";
import prisma from "./src/config/prisma.ts";

async function main() {
  const users = await prisma.users.findMany();
  console.log(users);
}

main()
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
