import "dotenv/config";
import { PrismaClient } from "../generated/client.ts";

const prisma = new PrismaClient();

export default prisma;
