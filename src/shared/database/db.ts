import { Pool } from "pg";
import { ConnectionPool } from "mssql";

export type DbType = "postgres" | "mssql";
export const DB_TYPE: DbType = "mssql"; // أو postgres

let pool: Pool | ConnectionPool | null = null;

export async function getDbPool(): Promise<Pool | ConnectionPool> {
  if (pool) return pool;

  if (DB_TYPE === "postgres") {
    const { Pool } = await import("pg");
    pool = new Pool({
      host: process.env.DB_HOST || "localhost",
      user: process.env.DB_USER || "postgres",
      password: process.env.DB_PASSWORD || "postgres",
      database: process.env.DB_NAME || "clean_arch",
      port: Number(process.env.DB_PORT) || 5432,
    });
  } else {
    const { ConnectionPool } = await import("mssql");
    pool = new ConnectionPool({
      user: process.env.DB_USER || "NoteApp",
      password: process.env.DB_PASSWORD || "Test@123",
      server: process.env.DB_HOST || "localhost",
      database: process.env.DB_NAME || "clean_arch",
      options: {
        encrypt: false,
        trustServerCertificate: true,
      },
    });
    await (pool as ConnectionPool).connect();
  }

  return pool;
}
