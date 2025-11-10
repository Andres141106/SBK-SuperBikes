<script setup>
import SidebarComponent from "@/components/SideBarComponent.vue";
</script>

<template>
  <div class="d-flex" style="min-height: 70vh">
    <SidebarComponent />
    <main class="flex-grow-1 p-3">
      <!-- Aquí se renderizan las rutas hijas del dashboard -->
      <router-view />
    </main>
  </div>
</template>
