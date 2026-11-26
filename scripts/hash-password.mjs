// Generează hash-ul bcrypt pentru ADMIN_PASSWORD_HASH și o cheie AUTH_SECRET.
// Folosire: npm run hash-password -- "parola-ta"
import bcrypt from "bcryptjs";
import crypto from "node:crypto";
const pass = process.argv[2];
if (!pass || pass.length < 10) { console.error('Folosire: npm run hash-password -- "parola-ta" (minim 10 caractere)'); process.exit(1); }
console.log(`ADMIN_PASSWORD_HASH='${await bcrypt.hash(pass, 12)}'`);
console.log(`AUTH_SECRET=${crypto.randomBytes(32).toString("hex")}`);
