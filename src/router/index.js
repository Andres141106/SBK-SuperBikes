import { createRouter, createWebHistory } from "vue-router";
import HomeView from "@/views/HomeView.vue";
import LoginView from "@/views/LoginView.vue";
import DashboardView from "@/views/DashboardView.vue";
import ProductView from "@/views/ProductView.vue";

const routes = [
  { path: "/", name: "home", component: HomeView },
  { path: "/login", name: "login", component: LoginView },
  {
    path: "/dashboard",
    name: "dashboard",
    component: DashboardView,
    children: [
      { path: "productos", name: "productos", component: ProductView },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// 🔒 Guard simple: bloquea /dashboard/* si no hay “sesión”
router.beforeEach((to, from, next) => {
  const isAuth = !!localStorage.getItem("sbk_user");
  const isDashboard = to.path.startsWith("/dashboard");
  if (isDashboard && !isAuth) return next("/login");
  // si ya está logueado y va a /login, mándalo al dashboard
  if (to.path === "/login" && isAuth) return next("/dashboard/productos");
  return next();
});

export default router;
