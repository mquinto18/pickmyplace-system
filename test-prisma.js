import prisma from "./src/config/prisma.js";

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
