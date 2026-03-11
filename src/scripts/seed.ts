import getDb from "../lib/db";
import bcrypt from "bcryptjs";

// Seed script — run once: npx tsx src/scripts/seed.ts
const db = getDb();

const username = "Axiomadmin2026";
const password = "axiom2006";

// Remove any old users and ensure only this admin exists
db.prepare("DELETE FROM users").run();

const hash = bcrypt.hashSync(password, 12);
db.prepare("INSERT INTO users (username, password_hash, role) VALUES (?, ?, ?)").run(
  username,
  hash,
  "admin"
);
console.log(`Admin user set — username: ${username}`);
