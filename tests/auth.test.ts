// Secure & modern test file — full pipeline CI/CD
import { strict as assert } from "node:assert";

// Set env sebelum import TS (tsx akan transpile on‑the‑fly)
process.env.JWT_SECRET = "test-secret";

// --- Test validation utils ---
// @ts-ignore — tsx akan handle
import { validateRegister, validateLogin, validateProfile, validateLead, clientIp } from "../server/utils/validation";

// --- register ---
{
  const ok = validateRegister({ nama: "Budi", email: "budi@test.com", password: "Rahasia123" });
  assert.strictEqual(ok.nama, "Budi");
  assert.strictEqual(ok.email, "budi@test.com");
  assert.strictEqual(ok.password, "Rahasia123");
  console.log("PASS: validateRegister OK");
}

// register — email invalid
try {
  validateRegister({ nama: "Budi", email: "bad-email", password: "123" });
  assert.fail("should have thrown");
} catch (e: any) {
  assert.strictEqual(e.statusMessage, "Format email tidak valid");
  console.log("PASS: validateRegister email-invalid throws");
}

// register — nama too short
try {
  validateRegister({ nama: "A", email: "a@b.com", password: "123" });
  assert.fail("should have thrown");
} catch (e: any) {
  assert.strictEqual(e.statusMessage, "Nama harus 2-100 karakter");
  console.log("PASS: validateRegister nama-too-short throws");
}

// --- login ---
{
  const ok = validateLogin({ email: "budi@test.com", password: "Rahasia123" });
  assert.strictEqual(ok.email, "budi@test.com");
  assert.strictEqual(ok.password, "Rahasia123");
  console.log("PASS: validateLogin OK");
}

// login — invalid email format
try {
  validateLogin({ email: "no-at-sign", password: "123" });
  assert.fail("should have thrown");
} catch (e: any) {
  assert.strictEqual(e.statusMessage, "Format email tidak valid");
  console.log("PASS: validateLogin email-invalid throws");
}

// login — short password
try {
  validateLogin({ email: "b@b.com", password: "12" });
  assert.fail("should have thrown");
} catch (e: any) {
  assert.strictEqual(e.statusMessage, "Password harus 8-128 karakter");
  console.log("PASS: validateLogin password-short throws");
}

// --- profile ---
{
  const ok = validateProfile({ nama: "Udin" });
  assert.strictEqual(ok.nama, "Udin");
  assert.strictEqual(ok.password, undefined);
  console.log("PASS: validateProfile nama-only OK");
}

// profile — with password change
{
  const ok = validateProfile({ nama: "Udin", password_lama: "x", password_baru: "Rahasia123" });
  assert.strictEqual(ok.password, "Rahasia123");
  console.log("PASS: validateProfile with password-change OK");
}

// profile — password too short
try {
  validateProfile({ password_baru: "12" });
  assert.fail("should have thrown");
} catch (e: any) {
  assert.strictEqual(e.statusMessage, "Password harus 8-128 karakter");
  console.log("PASS: validateProfile password-too-short throws");
}

// profile — nothing to change
try {
  validateProfile({});
  assert.fail("should have thrown");
} catch (e: any) {
  assert.strictEqual(e.statusMessage, "Tidak ada data yang diubah");
  console.log("PASS: validateProfile nothing-to-change throws");
}

// --- lead ---
{
  const ok = validateLead({ nama: "Acme", email: "acme@co.com", perusahaan: "Acme Corp", paket: "Company Profile", estimasi_harga: 1000000, estimasi_minggu: 2, skala: "SaaS", pesan: "Hi" });
  assert.strictEqual(ok.nama, "Acme");
  assert.strictEqual(ok.email, "acme@co.com");
  assert.strictEqual(ok.perusahaan, "Acme Corp");
  assert.strictEqual(ok.paket, "Company Profile");
  assert.strictEqual(ok.estimasi_harga, 1000000);
  assert.strictEqual(ok.estimasi_minggu, 2);
  assert.strictEqual(ok.skala, "SaaS");
  assert.strictEqual(ok.pesan, "Hi");
  console.log("PASS: validateLead OK");
}

// --- clientIp ---
{
  const ip = clientIp({ node: { req: { headers: { "x-real-ip": "203.0.113.1" }, socket: { remoteAddress: "1.2.3.4" } } } } as any);
  assert.strictEqual(ip, "203.0.113.1");
  console.log("PASS: clientIp prioritaskan X-Real-IP");
}

// --- jose token roundtrip ---
// @ts-ignore
import { signAccessToken, signRefreshToken, verifyToken } from "../server/utils/auth";

// sign + verify access
{
  const payload = { typ: "access", sub: "user-123" };
  const token = await signAccessToken("user-123");
  const verified = await verifyToken(token, "access");
  assert.strictEqual(verified.sub, "user-123");
  assert.strictEqual(verified.typ, "access");
  console.log("PASS: jose token sign/verify access OK");
}

// sign + verify refresh
{
  const token = await signRefreshToken("user-123");
  const verified = await verifyToken(token, "refresh");
  assert.strictEqual(verified.sub, "user-123");
  assert.strictEqual(verified.typ, "refresh");
  console.log("PASS: jose token sign/verify refresh OK");
}

// verify wrong type throws
{
  const token = await signRefreshToken("user-123");
  try {
    await verifyToken(token, "access");
    assert.fail("should throw");
  } catch (e: any) {
    assert.strictEqual(e.message, "wrong token type");
    console.log("PASS: jose token type mismatch throws");
  }
}

console.log("\n✅ All tests passed. Ready for CI/CD pipeline.");