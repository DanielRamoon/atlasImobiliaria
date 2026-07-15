import { neon, NeonQueryFunction } from "@neondatabase/serverless";

let sql: NeonQueryFunction<false, false> | null = null;

export function getDb() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error(
      "DATABASE_URL não definida. Crie um projeto free no Neon e cole a connection string no .env.local (veja README).",
    );
  }

  if (!sql) {
    sql = neon(url);
  }

  return sql;
}
