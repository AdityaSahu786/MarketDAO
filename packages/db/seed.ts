import { PrismaClient } from "./generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";
import "dotenv/config";

const connectionString = process.env.DATABASE_URL!;
const pool = new pg.Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Seeding database...");
  
  // Clear existing records to ensure clean state
  await prisma.position.deleteMany();
  await prisma.orderHistory.deleteMany();
  await prisma.market.deleteMany();
  
  const market1 = await prisma.market.create({
    data: {
      title: "Will Solana flip Ethereum in market cap in 2026?",
      description: "This market resolves to YES if Solana (SOL) achieves a higher market capitalization than Ethereum (ETH) at any point in 2026, according to CoinGecko. Otherwise, it resolves to NO.",
      resolutionDescription: "Resolves based on daily close market cap ranking data from CoinGecko in 2026.",
      yesOrderbook: {},
      noOrderbook: {},
      totalQty: 0
    }
  });

  const market2 = await prisma.market.create({
    data: {
      title: "Will the US FED cut interest rates in their next meeting?",
      description: "This market resolves to YES if the Federal Reserve announces a cut of 25 basis points or more in the target federal funds rate at their next FOMC meeting.",
      resolutionDescription: "Resolves based on the official Federal Reserve press release following the next FOMC meeting.",
      yesOrderbook: {},
      noOrderbook: {},
      totalQty: 0
    }
  });

  const market3 = await prisma.market.create({
    data: {
      title: "Will OpenAI release GPT-5 by December 31, 2026?",
      description: "This market resolves to YES if OpenAI officially launches and makes publicly available a model named 'GPT-5' or its primary successor on or before Dec 31, 2026.",
      resolutionDescription: "Resolves based on official announcements from OpenAI.",
      yesOrderbook: {},
      noOrderbook: {},
      totalQty: 0
    }
  });

  console.log("Database seeded successfully!");
  console.log("Created markets:");
  console.log("- " + market1.title);
  console.log("- " + market2.title);
  console.log("- " + market3.title);

  await prisma.$disconnect();
  await pool.end();
}

main().catch(err => {
  console.error("Error seeding database:", err);
  process.exit(1);
});
