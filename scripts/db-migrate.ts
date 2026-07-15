import { config } from "dotenv";
import { readFileSync } from "fs";
import path from "path";
import { neon } from "@neondatabase/serverless";

config({ path: ".env.local" });
config();

async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("Defina DATABASE_URL no .env.local");
  }

  const sql = neon(url);
  const schemaPath = path.join(process.cwd(), "data", "schema.sql");
  const schema = readFileSync(schemaPath, "utf-8");

  const statements = schema
    .split(";")
    .map((s) => s.trim())
    .filter(Boolean);

  for (const statement of statements) {
    await sql.query(statement);
  }

  console.log("Schema aplicado com sucesso.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
