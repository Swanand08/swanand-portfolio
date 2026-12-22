import "server-only";
import { cookies } from "next/headers";
import { createHmac, randomBytes, timingSafeEqual, scrypt } from "node:crypto";
import { promisify } from "node:util";
const secret = process.env.SESSION_KEY || "";
const [salt, hash] = (process.env.OWNER_HASH || "").split(":");
export const configured = secret.length >= 48 && !!salt && hash?.length === 128;
const sign = (v: string) =>
  createHmac("sha256", secret).update(v).digest("hex");
const equal = (a: string, b: string) =>
  Buffer.byteLength(a) === Buffer.byteLength(b) &&
  timingSafeEqual(Buffer.from(a), Buffer.from(b));
export async function owner() {
  const token = (await cookies()).get("sn_session")?.value || "";
  const [end, nonce, sig] = token.split(".");
  return !!(
    configured &&
    sig &&
    Number(end) > Date.now() &&
    equal(sig, sign(end + "." + nonce))
  );
}
export async function login(password: string) {
  if (!configured || password.length > 200) return false;
  const key = (await promisify(scrypt)(password, salt, 64)) as Buffer;
  if (!equal(key.toString("hex"), hash)) return false;
  const token = Date.now() + 3600000 + "." + randomBytes(24).toString("hex");
  (await cookies()).set("sn_session", token + "." + sign(token), {
    httpOnly: true,
    secure: !!process.env.VERCEL || process.env.SITE_URL?.startsWith("https:"),
    sameSite: "strict",
    path: "/",
    maxAge: 3600,
  });
  return true;
}
