import { toRef, isRef } from "vue";
import { b as useNuxtApp } from "../server.mjs";
const useStateKeyPrefix = "$s";
function useState(...args) {
  const autoKey = typeof args[args.length - 1] === "string" ? args.pop() : void 0;
  if (typeof args[0] !== "string") {
    args.unshift(autoKey);
  }
  const [_key, init] = args;
  if (!_key || typeof _key !== "string") {
    throw new TypeError("[nuxt] [useState] key must be a string: " + _key);
  }
  if (init !== void 0 && typeof init !== "function") {
    throw new Error("[nuxt] [useState] init must be a function: " + init);
  }
  const key = useStateKeyPrefix + _key;
  const nuxtApp = useNuxtApp();
  const state = toRef(nuxtApp.payload.state, key);
  if (state.value === void 0 && init) {
    const initialValue = init();
    if (isRef(initialValue)) {
      nuxtApp.payload.state[key] = initialValue;
      return initialValue;
    }
    state.value = initialValue;
  }
  return state;
}
function useAuth() {
  const user = useState("auth-user", () => null);
  async function refreshUser() {
    try {
      const r = await $fetch("/api/auth/me", { credentials: "include" });
      user.value = r?.user ?? null;
    } catch {
      user.value = null;
    }
  }
  async function login(email, password) {
    const r = await $fetch("/api/auth/login", {
      method: "POST",
      body: { email, password },
      credentials: "include"
    });
    await refreshUser();
    return { ok: true, user: r?.user };
  }
  async function register(nama, email, password) {
    const r = await $fetch("/api/auth/register", {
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
export {
  useAuth as u
};
//# sourceMappingURL=useAuth-DBFhUmVb.js.map
