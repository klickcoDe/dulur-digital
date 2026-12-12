export function useAuth() {
  const user = useState<any>("auth-user", () => null);

  async function refreshUser() {
    try {
      const r = await $fetch<{ user: any }>("/api/auth/me", { credentials: "include" });
      user.value = r?.user ?? null;
    } catch {
      user.value = null;
    }
  }

  async function login(email: string, password: string) {
    const r = await $fetch("/api/auth/login", {
      method: "POST",
      body: { email, password },
      credentials: "include"
    });
    await refreshUser();
    return { ok: true, user: r?.user };
  }

  async function register(nama: string, email: string, password: string) {
    const r = await $fetch<{ user: any; verification_url?: string; email_sent?: boolean }>("/api/auth/register", {
      method: "POST",
      body: { nama, email, password },
      credentials: "include"
    });
    await refreshUser();
    return { ok: true, user: r.user, verification_url: r.verification_url, email_sent: r.email_sent };
  }

  async function logout() {
    await $fetch("/api/auth/logout", { method: "POST", credentials: "include" });
    user.value = null;
  }

  return { user, refreshUser, login, register, logout };
}