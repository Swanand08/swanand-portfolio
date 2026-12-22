import { randomBytes, scryptSync } from "node:crypto";
import { writeFileSync } from "node:fs";
const password = randomBytes(24).toString("base64url"),
  salt = randomBytes(24).toString("hex");
const env =
  "OWNER_HASH=" +
  salt +
  ":" +
  scryptSync(password, salt, 64).toString("hex") +
  "\nSESSION_KEY=" +
  randomBytes(48).toString("hex") +
  "\n";
writeFileSync(
  ".env.local",
  "LOCAL_DB=1\nSITE_URL=http://localhost:3000\n" + env,
  { flag: "wx", mode: 0o600 },
);
console.log(
  "Store the owner password securely. It is shown once.\n" + password,
);
