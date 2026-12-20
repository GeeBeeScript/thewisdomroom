import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync } from "node:fs";
import { join } from "node:path";

const name = (process.argv[2] ?? "update")
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, "_")
  .replace(/^_|_$/g, "") || "update";

const stamp = new Date().toISOString().replace(/\D/g, "").slice(0, 14);
const dir = join("prisma", "migrations", `${stamp}_${name}`);
const file = join(dir, "migration.sql");
const prisma = join("node_modules", "prisma", "build", "index.js");

if (!existsSync(prisma)) {
  console.error("Prisma CLI not found. Run npm install first.");
  process.exit(1);
}

mkdirSync(dir, { recursive: true });

const result = spawnSync(
  process.execPath,
  [prisma, "migrate", "diff", "--from-config-datasource", "--to-schema", "prisma/schema.prisma", "--script", "--exit-code", "-o", file],
  { stdio: "inherit" },
);

if (result.status === 0) {
  rmSync(dir, { recursive: true, force: true });
  console.log("\nNo schema changes found. Nothing was created.");
  process.exit(0);
}

if (result.status !== 2 || !existsSync(file)) {
  rmSync(dir, { recursive: true, force: true });
  console.error("\nCould not create the migration. Nothing was created.");
  process.exit(1);
}

const sql = readFileSync(file, "utf8");
const risky = sql
  .split(/\r?\n/)
  .filter((line) => /\b(DROP|TRUNCATE|DELETE)\b/i.test(line) || /ALTER COLUMN .* TYPE/i.test(line));

console.log(`\nCreated ${file}\n`);
console.log(sql);

if (risky.length) {
  console.warn("WARNING: this migration can delete data:");
  for (const line of risky) console.warn(`  ${line.trim()}`);
  console.warn("\nIf that is not intended, delete the folder above and fix the schema.");
}

console.log("\nReview the SQL above, then run: npm run db:deploy");
