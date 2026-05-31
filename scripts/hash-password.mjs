/**
 * Generate a bcrypt hash for the admin password.
 *
 * Usage:
 *   node scripts/hash-password.mjs "your-password"
 *
 * Copy the printed value into ADMIN_PASSWORD_HASH in .env.local (and your
 * production environment). Never store the plaintext password.
 */
import bcrypt from "bcryptjs";

const password = process.argv[2];
if (!password) {
  console.error('Usage: node scripts/hash-password.mjs "your-password"');
  process.exit(1);
}

const hash = bcrypt.hashSync(password, 10);
console.log(hash);
