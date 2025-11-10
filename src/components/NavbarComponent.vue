<script setup>
import { ref, onMounted } from "vue";
import { useRouter, useRoute } from "vue-router";

const router = useRouter();
const route = useRoute();

// Estado reactivo de autenticación (basado en localStorage)
const isAuth = ref(!!localStorage.getItem("sbk_user"));

function syncAuth() {
  isAuth.value = !!localStorage.getItem("sbk_user");
}

function logout() {
  localStorage.removeItem("sbk_user");
  syncAuth();
  router.push("/login");
}

onMounted(() => {
  // Después de cada navegación, sincronizamos el estado por si hubo login/logout
  router.afterEach(() => {
    syncAuth();
  });
});
</script>

<template>
  <!-- IMPORTANTE: navbar-dark para texto/iconos claros -->
  <nav class="navbar navbar-expand-lg navbar-dark navbar-transp sticky-top">
    <div class="container">
      <!-- Logo -->
      <a class="navbar-brand d-flex align-items-center gap-2" href="#">
        <span class="badge bg-danger rounded-pill px-2 py-1">SBK</span>
        <strong>SuperBikes</strong>
      </a>

      <!-- Botón de colapso móvil -->
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#nav"
        aria-controls="nav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <!-- Menú -->
      <div class="collapse navbar-collapse" id="nav">
        <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
          <li class="nav-item">
            <router-link
              class="nav-link"
              to="/"
              :class="{ active: route.path === '/' }"
            >
              Inicio
            </router-link>
          </li>

          <!-- Solo si está autenticado -->
          <li v-if="isAuth" class="nav-item">
            <router-link
              class="nav-link"
              to="/dashboard/productos"
              :class="{ active: route.path.startsWith('/dashboard') }"
            >
              Productos
            </router-link>
          </li>

          <!-- Solo si NO está autenticado -->
          <li v-if="!isAuth" class="nav-item">
            <router-link
              class="nav-link"
              to="/login"
              :class="{ active: route.path === '/login' }"
            >
              Login
            </router-link>
          </li>

          <!-- Solo si está autenticado -->
          <li v-if="isAuth" class="nav-item">
            <button class="btn btn-outline-light ms-2" @click="logout">
              Salir
            </button>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<style scoped>
/* Opcional: reforzar contraste de links si cambiaste estilos globales */
.nav-link {
  color: var(--sbk-text);
  transition: 0.2s;
}
.nav-link:hover,
.nav-link.active {
  color: var(--sbk-accent-2);
}
</style>
