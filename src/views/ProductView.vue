<script setup>
import { onMounted, ref } from "vue";
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "@/services/apiService";

const products = ref([]);
const loading = ref(true);

const form = ref({ title: "", price: 0, image: "", category: "" });
const editId = ref(null);

onMounted(load);

async function load() {
  loading.value = true;
  try {
    products.value = await getProducts();
  } finally {
    loading.value = false;
  }
}

async function save() {
  if (editId.value) {
    await updateProduct(editId.value, form.value);
  } else {
    await createProduct(form.value);
  }
  form.value = { title: "", price: 0, image: "", category: "" };
  editId.value = null;
  await load();
}

function edit(p) {
  editId.value = p.id;
  form.value = {
    title: p.title,
    price: p.price,
    image: p.image,
    category: p.category,
  };
}

async function removeItem(id) {
  await deleteProduct(id);
  await load();
}
</script>

<template>
  <div class="container">
    <div class="d-flex justify-content-between align-items-end mb-3">
      <h3 class="m-0">Productos</h3>
      <button
        class="btn btn-sbk"
        data-bs-toggle="modal"
        data-bs-target="#modal"
      >
        Nuevo
      </button>
    </div>

    <div v-if="loading" class="text-secondary">Cargando…</div>

    <div v-else class="table-responsive sbk-card p-3">
      <table class="table table-dark table-hover align-middle m-0">
        <thead>
          <tr>
            <th>Imagen</th>
            <th>Nombre</th>
            <th>Categoría</th>
            <th>Precio</th>
            <th class="text-end">Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="p in products" :key="p.id">
            <td style="width: 88px">
              <img
                :src="p.image"
                alt=""
                class="rounded"
                style="width: 72px; height: 72px; object-fit: cover"
              />
            </td>
            <td>{{ p.title }}</td>
            <td class="text-secondary">{{ p.category }}</td>
            <td>
              <strong>
                {{
                  Intl.NumberFormat("es-CO", {
                    style: "currency",
                    currency: "COP",
                  }).format(p.price * 4200)
                }}
              </strong>
            </td>
            <td class="text-end">
              <div class="btn-group">
                <button
                  class="btn btn-sm btn-outline-light"
                  @click="edit(p)"
                  data-bs-toggle="modal"
                  data-bs-target="#modal"
                >
                  Editar
                </button>
                <button
                  class="btn btn-sm btn-outline-danger"
                  @click="removeItem(p.id)"
                >
                  Eliminar
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Modal CRUD -->
    <div class="modal fade" id="modal" tabindex="-1">
      <div class="modal-dialog">
        <div class="modal-content bg-dark text-light">
          <div class="modal-header">
            <h5 class="modal-title">
              {{ editId ? "Editar" : "Nuevo" }} producto
            </h5>
            <button
              type="button"
              class="btn-close"
              data-bs-dismiss="modal"
            ></button>
          </div>

          <div class="modal-body">
            <div class="mb-3">
              <label class="form-label">Nombre</label>
              <input v-model="form.title" class="form-control" required />
            </div>
            <div class="mb-3">
              <label class="form-label">Precio (USD)</label>
              <input
                v-model.number="form.price"
                type="number"
                class="form-control"
                required
              />
            </div>
            <div class="mb-3">
              <label class="form-label">Imagen URL</label>
              <input v-model="form.image" class="form-control" />
            </div>
            <div class="mb-3">
              <label class="form-label">Categoría</label>
              <input v-model="form.category" class="form-control" />
            </div>
          </div>

          <div class="modal-footer">
            <button class="btn btn-outline-light" data-bs-dismiss="modal">
              Cancelar
            </button>
            <button class="btn btn-sbk" @click="save" data-bs-dismiss="modal">
              Guardar
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
