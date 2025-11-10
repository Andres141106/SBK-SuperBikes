<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";

const usuario = ref("");
const clave = ref("");
const error = ref("");
const router = useRouter();

async function login() {
  error.value = "";
  try {
    const res = await fetch("/usuarios.json");
    const data = await res.json();
    const valido = data.find(
      (u) => u.usuario === usuario.value && u.clave === clave.value
    );
    if (valido) {
      // ✅ guarda “sesión” educativa
      localStorage.setItem(
        "sbk_user",
        JSON.stringify({ usuario: usuario.value, ts: Date.now() })
      );
      router.push("/dashboard/productos");
    } else {
      error.value = "Credenciales incorrectas";
    }
  } catch (e) {
    error.value = "No se pudo validar (demo educativa).";
  }
}
</script>

<template>
  <div class="container section" style="max-width: 480px">
    <h2 class="mb-3">Iniciar sesión</h2>
    <div v-if="error" class="alert alert-danger">{{ error }}</div>

    <form @submit.prevent="login" class="sbk-card p-4">
      <div class="mb-3">
        <label class="form-label">Usuario</label>
        <input v-model="usuario" class="form-control" required />
      </div>

      <div class="mb-3">
        <label class="form-label">Clave</label>
        <input v-model="clave" type="password" class="form-control" required />
      </div>

      <button class="btn btn-sbk w-100">Entrar</button>
      <p class="text-secondary small mt-3">
        * Validación educativa con JSON local (no es autenticación real).
      </p>
    </form>
  </div>
</template>
