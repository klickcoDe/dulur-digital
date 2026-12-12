export default defineNuxtRouteMiddleware((to) => {
  if (to.fullPath === "/auth/login") return;
  const token = useCookie("access_token");
  if (!token.value) {
    return navigateTo("/auth/login");
  }
});
