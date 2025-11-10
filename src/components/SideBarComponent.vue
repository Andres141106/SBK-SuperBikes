<script setup>
import { useRoute } from "vue-router";
const route = useRoute();

const isActive = (path) => route.path.startsWith(path);
</script>

<template>
  <aside
    class="p-3"
    style="min-width: 240px; border-right: 1px solid var(--sbk-border)"
  >
    <nav class="nav flex-column gap-2">
      <router-link
        class="nav-link sbk-side"
        to="/dashboard/productos"
        :class="{ active: isActive('/dashboard/productos') }"
      >
        Productos
      </router-link>
      <!-- Ejemplo para futuro:
      <router-link
        class="nav-link sbk-side"
        to="/dashboard/clientes"
        :class="{ active: isActive('/dashboard/clientes') }"
      >
        Clientes
      </router-link>
      -->
    </nav>
  </aside>
</template>

<style scoped>
.nav-link.sbk-side {
  color: var(--sbk-text);
  border-radius: 12px;
  padding: 10px 12px;
  transition: 0.2s;
}
.nav-link.sbk-side:hover {
  background: rgba(255, 255, 255, 0.04);
  color: var(--sbk-accent-2);
}
.nav-link.sbk-side.active {
  background: linear-gradient(
    90deg,
    rgba(225, 6, 0, 0.18),
    rgba(0, 229, 255, 0.12)
  );
  border: 1px solid var(--sbk-border);
  color: var(--sbk-text);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.25) inset;
}
</style>
