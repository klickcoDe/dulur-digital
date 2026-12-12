import nodemailer from "nodemailer";
import { getRedis } from "./redis";
import { logger } from "./logger";

const host = process.env.SMTP_HOST;
const port = Number(process.env.SMTP_PORT ?? 587);
const user = process.env.SMTP_USER;
const pass = process.env.SMTP_PASS;
const from = process.env.SMTP_FROM ?? "Dulur Digital <no-reply@dulur.digital>";
const baseUrl = process.env.PUBLIC_BASE_URL ?? "http://localhost:3000";
const isMailConfigured = Boolean(host);

type EmailJob = { to: string; nama: string; url: string };

function makeTransport() {
  if (!host) return null;
  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: user && pass ? { user, pass } : undefined
  });
}

const transport = makeTransport();

export function isEmailConfigured(): boolean {
  return Boolean(host);
}

export async function sendVerificationEmail(email: string, nama: string, verificationUrl: string) {
  if (!transport) {
    return { ok: false, fallback: true, link: `${baseUrl}${verificationUrl}` };
  }
  try {
    await transport.sendMail({
      from,
      to: email,
      subject: "Verifikasi Email Akun Dulur Digital",
      text: `Halo ${nama},\n\nKlik link berikut untuk memverifikasi email Anda:\n${baseUrl}${verificationUrl}\n\nJika bukan Anda, abaikan email ini.`,
      html: `<div style="font-family:sans-serif;max-width:480px;margin:auto">
      <h2>Halo ${nama},</h2>
      <p>Terima kasih telah mendaftar. Silakan verifikasi email Anda:</p>
      <p><a href="${baseUrl}${verificationUrl}" style="display:inline-block;padding:12px 20px;background:#1A2D49;color:#fff;border-radius:10px;text-decoration:none">Verifikasi Email</a></p>
      <p style="color:#666;font-size:12px">Jika bukan Anda, abaikan email ini.</p>
    </div>`
    });
    return { ok: true, fallback: false };
  } catch (e) {
    logger.warn("email_send_failed", { error: (e as Error).message });
    return { ok: false, fallback: true, link: `${baseUrl}${verificationUrl}` };
  }
}

// --- Lightweight Redis list queue with retry + exponential backoff ---
const QUEUE_KEY = "email:queue";
const MAX_RETRIES = 5;
const BASE_DELAY_MS = 1000;

export async function enqueueVerificationEmail(job: EmailJob) {
  try {
    await getRedis().rpush(QUEUE_KEY, JSON.stringify({ ...job, attempts: 0 }));
  } catch (e) {
    logger.warn("email_queue_push_failed", { error: (e as Error).message });
    // Fallback: kirim langsung
    await sendVerificationEmail(job.to, job.nama, job.url).catch(() => {});
  }
}

export async function startEmailWorker() {
  let running = true;
  (async () => {
    while (running) {
      try {
        const result = await getRedis().blpop(QUEUE_KEY, 5);
        if (result) {
          const job = JSON.parse(result[1]) as EmailJob & { attempts: number };
          const send = await sendVerificationEmail(job.to, job.nama, job.url);
          if (!send.ok && !send.fallback) {
            const next = (job.attempts ?? 0) + 1;
            if (next >= MAX_RETRIES) {
              logger.error("email_failed_max_retries", { to: job.to });
              continue;
            }
            const delay = BASE_DELAY_MS * 2 ** next;
            await new Promise((r) => setTimeout(r, delay));
            await getRedis().rpush(QUEUE_KEY, JSON.stringify({ ...job, attempts: next }));
            logger.warn("email_retry", { to: job.to, attempt: next });
          }
        }
      } catch {
        await new Promise((r) => setTimeout(r, 2000));
      }
    }
  })();
  return () => { running = false; };
}