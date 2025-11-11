<script setup>
import { onMounted, ref } from "vue";
import { getProducts } from "@/services/apiService";

const currencyFormatter = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  maximumFractionDigits: 0,
});

const USD_TO_COP_RATE = 4200;

const formatPrice = (value) => currencyFormatter.format(value);
const convertUsdToCop = (value) =>
  formatPrice(Math.round(value * USD_TO_COP_RATE));
const truncateText = (value = "", limit = 120) =>
  value.length > limit ? `${value.slice(0, limit - 1)}…` : value;

const categoryDictionary = {
  "men's clothing": "Ropa masculina",
  "women's clothing": "Ropa femenina",
  electronics: "Electrónica",
  jewelery: "Accesorios",
};

const translateCategory = (category) =>
  categoryDictionary[category] ?? category;

const loadingProducts = ref(true);
const productsError = ref("");
const featuredProducts = ref([]);

onMounted(async () => {
  try {
    const data = await getProducts();

    const safetyKeywords = [
      "helmet",
      "glove",
      "jacket",
      "boot",
      "armor",
      "motorcycle",
    ];
    const normalizedProducts = data.map((item) => ({
      ...item,
      title: (item.title ?? "").trim(),
      description: (item.description ?? "").trim(),
    }));

    const curated = normalizedProducts.filter((item) => {
      const blob = `${item.title} ${item.description}`.toLowerCase();
      return safetyKeywords.some((keyword) => blob.includes(keyword));
    });

    const fallback = normalizedProducts.filter((item) =>
      item.category?.toLowerCase().includes("clothing")
    );

    const selection = (curated.length ? curated : fallback).slice(0, 8);
    featuredProducts.value = selection;
  } catch (error) {
    console.error("Error cargando productos destacados", error);
    productsError.value =
      "No fue posible cargar el catálogo en este momento. Intenta nuevamente más tarde.";
  } finally {
    loadingProducts.value = false;
  }
});

const gearCategories = [
  {
    id: "helmets",
    title: "Cascos integrales y modulares",
    description:
      "Protección certificada con materiales ligeros y sistemas de ventilación optimizados para jornadas largas.",
    tagline: "Certificaciones ECE 22.06 & DOT",
    items: [
      {
        name: "AGV K6 S Carbon",
        description:
          "Calota en fibra de carbono y aramida con visor óptico clase 1 para máxima claridad en pista y calle.",
        price: 1850000,
        image:
          "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=960&q=80",
        features: [
          "Peso promedio 1250 g",
          "Interior desmontable hipoalergénico",
          "Mecanismo de visor con liberación rápida",
        ],
      },
      {
        name: "Shoei Neotec 2",
        description:
          "Casco modular premium con doble certificación y preparación para intercomunicador Sena SRL2.",
        price: 2120000,
        image:
          "https://images.unsplash.com/photo-1611784211227-1914c58180f6?auto=format&fit=crop&w=960&q=80",
        features: [
          "Sistema de cierre micrométrico en acero",
          "Visera solar interna con tratamiento antiempañante",
          "Calota en AIM+ de múltiples compuestos",
        ],
      },
      {
        name: "HJC RPHA 11 Pro",
        description:
          "Diseño aerodinámico para altas velocidades con spoiler trasero y canalizaciones de aire ampliadas.",
        price: 1480000,
        image:
          "https://images.unsplash.com/photo-1529429617124-aee8189c87e2?auto=format&fit=crop&w=960&q=80",
        features: [
          "Incluye visor claro y ahumado oscuro",
          "Interior Multicool con secado rápido",
          "Certificación FIM para uso competitivo",
        ],
      },
    ],
  },
  {
    id: "gloves",
    title: "Guantes de alto rendimiento",
    description:
      "Control y sensibilidad sin sacrificar protección gracias a refuerzos en nudillos y palma.",
    tagline: "Piel premium y refuerzos en TPU",
    items: [
      {
        name: "Dainese Full Metal 6",
        description:
          "Guante racing fabricado en piel de canguro con refuerzos de fibra de carbono y titanio.",
        price: 890000,
        image:
          "https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=960&q=80",
        features: [
          "Protectores compuestos en nudillos y dorso",
          "Tecnología Quadruple elastication para movilidad",
          "Palma con inserciones en Kevlar®",
        ],
      },
      {
        name: "Alpinestars GP Pro R3",
        description:
          "Guante sport homologado para pista con puente digital y costuras externas para reducir puntos de presión.",
        price: 720000,
        image:
          "https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=crop&w=960&q=80",
        features: [
          "Refuerzos en aramida sobre la palma",
          "Compuesto de doble densidad en nudillos",
          "Paneles elásticos ergonómicos",
        ],
      },
      {
        name: "Five RFX2 Airflow",
        description:
          "Modelo ventilado ideal para climas cálidos con múltiples perforaciones y protecciones rígidas.",
        price: 465000,
        image:
          "https://images.unsplash.com/photo-1526746322824-6d5290a8a67b?auto=format&fit=crop&w=960&q=80",
        features: [
          "Protector ERGO PROTECH en nudillos",
          "Refuerzos en TPR para deslizamiento controlado",
          "Doble cierre con velcro y hebilla",
        ],
      },
    ],
  },
  {
    id: "jackets",
    title: "Chaquetas técnicas",
    description:
      "Capas protectoras con bolsillos para protecciones certificadas y membranas transpirables.",
    tagline: "Protecciones CE nivel 2 incluidas",
    items: [
      {
        name: "Rev'It! Hyperspeed 2",
        description:
          "Chaqueta deportiva en piel bovina con paneles elásticos estratégicos y joroba aerodinámica.",
        price: 1650000,
        image:
          "https://images.unsplash.com/photo-1516116216624-53e697fedbe2?auto=format&fit=crop&w=960&q=80",
        features: [
          "Deslizaderas externas en hombros",
          "Forro térmico desmontable",
          "Preparada para protector de espalda Seesoft",
        ],
      },
      {
        name: "Dainese Carve Master 3 Gore-Tex",
        description:
          "Chaqueta touring con membrana Gore-Tex® laminada y múltiples ventilaciones de entrada y salida.",
        price: 1980000,
        image:
          "https://images.unsplash.com/photo-1600600423621-70c9f4d69f91?auto=format&fit=crop&w=960&q=80",
        features: [
          "Protecciones Pro-Armor nivel 2",
          "Paneles reflectivos 3M Scotchlite",
          "Forro térmico independiente estilo casual",
        ],
      },
      {
        name: "Alpinestars T-GP Plus R V4 Air",
        description:
          "Chaqueta textil ventilada con refuerzos en hombros y codos certificados CE.",
        price: 585000,
        image:
          "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=960&q=80",
        features: [
          "Inserciones elásticas en acordeón",
          "Compartimentos para protecciones de pecho",
          "Ajustes en mangas y cintura",
        ],
      },
    ],
  },
  {
    id: "boots",
    title: "Botas y calzado especializado",
    description:
      "Refuerzos en tobillo, espinilla y puntera que estabilizan la pisada y mejoran el control.",
    tagline: "Suelas antideslizantes & sliders reemplazables",
    items: [
      {
        name: "Sidi Mag-1",
        description:
          "Bota racing con sistema de cierre micrométrico Tecno-3 y chasis interior de carbono.",
        price: 1190000,
        image:
          "https://images.unsplash.com/photo-1533077168519-4db451828107?auto=format&fit=crop&w=960&q=80",
        features: [
          "Placa de espinilla en TPU reemplazable",
          "Sistema de flexión articulado",
          "Talón ventilado con absorción de impactos",
        ],
      },
      {
        name: "Alpinestars Supertech R Vented",
        description:
          "Bota premium con botín interior independiente y paneles de ventilación perforados.",
        price: 1350000,
        image:
          "https://images.unsplash.com/photo-1462396881884-de2c07cb95ed?auto=format&fit=crop&w=960&q=80",
        features: [
          "Protector de pantorrilla en TPU biomecánico",
          "Botín interior con Kevlar®",
          "Sliders de aluminio intercambiables",
        ],
      },
      {
        name: "TCX X-Blend WP",
        description:
          "Estilo urbano vintage con membrana impermeable y refuerzos en puntera y talón.",
        price: 495000,
        image:
          "https://images.unsplash.com/photo-1495701074669-08299fbd97d3?auto=format&fit=crop&w=960&q=80",
        features: [
          "Membrana waterproof y transpirable",
          "Suela en compuesto antideslizante",
          "Cordones reforzados con ojales metálicos",
        ],
      },
    ],
  },
];
</script>

<template>
  <!-- HERO -->
  <section class="hero">
    <div class="hero-content container">
      <h1 class="display-4">SBK–SuperBikes</h1>
      <p class="lead">
        Rendimiento extremo, ingeniería de pista y estilo puro. Descubre
        motocicletas, equipos y accesorios de alto desempeño.
      </p>
      <div class="d-flex gap-2 justify-content-center mt-3">
        <router-link to="/dashboard/productos" class="btn btn-sbk btn-lg">
          Ver productos
        </router-link>
        <a href="#coleccion" class="btn btn-outline-sbk btn-lg"
          >Colección 2025</a
        >
      </div>
    </div>

    <!-- Ornamentación sutil tipo spotlight -->
    <div class="hero-light hero-light--red"></div>
    <div class="hero-light hero-light--cyan"></div>
  </section>

  <!-- SPONSORS / MARCAS (marquee accesible y responsive) -->
  <section
    aria-label="Marcas y patrocinadores"
    class="section section-sponsors"
  >
    <div class="container">
      <div class="sponsors-track" role="list" aria-live="polite">
        <!-- Repite logos para efecto continuo -->
        <div class="sponsor" role="listitem" aria-label="Akrapovič">
          <svg viewBox="0 0 120 32" class="sponsor-svg">
            <rect width="120" height="32" rx="6" />
          </svg>
          <span class="sponsor-label">AKRAPOVIČ</span>
        </div>
        <div class="sponsor" role="listitem" aria-label="Brembo">
          <svg viewBox="0 0 120 32" class="sponsor-svg">
            <rect width="120" height="32" rx="6" />
          </svg>
          <span class="sponsor-label">BREMBO</span>
        </div>
        <div class="sponsor" role="listitem" aria-label="Pirelli">
          <svg viewBox="0 0 120 32" class="sponsor-svg">
            <rect width="120" height="32" rx="6" />
          </svg>
          <span class="sponsor-label">PIRELLI</span>
        </div>
        <div class="sponsor" role="listitem" aria-label="Öhlins">
          <svg viewBox="0 0 120 32" class="sponsor-svg">
            <rect width="120" height="32" rx="6" />
          </svg>
          <span class="sponsor-label">ÖHLINS</span>
        </div>
        <div class="sponsor" role="listitem" aria-label="Dainese">
          <svg viewBox="0 0 120 32" class="sponsor-svg">
            <rect width="120" height="32" rx="6" />
          </svg>
          <span class="sponsor-label">DAINESE</span>
        </div>
        <!-- Duplicados para loop visual suave -->
        <div class="sponsor" role="listitem" aria-label="Akrapovič">
          <svg viewBox="0 0 120 32" class="sponsor-svg">
            <rect width="120" height="32" rx="6" />
          </svg>
          <span class="sponsor-label">AKRAPOVIČ</span>
        </div>
        <div class="sponsor" role="listitem" aria-label="Brembo">
          <svg viewBox="0 0 120 32" class="sponsor-svg">
            <rect width="120" height="32" rx="6" />
          </svg>
          <span class="sponsor-label">BREMBO</span>
        </div>
      </div>
    </div>
  </section>

  <!-- COLECCIONES / SHOWROOM -->
  <section id="coleccion" class="section">
    <div class="container">
      <div class="d-flex justify-content-between align-items-end mb-3">
        <h2 class="m-0">Colecciones destacadas</h2>
        <a class="text-secondary" href="#">Ver todo</a>
      </div>

      <div class="grid-products">
        <article class="sbk-card p-4 reveal">
          <span class="badge badge-sbk">NUEVO</span>
          <h5 class="mt-3">Racing Pro</h5>
          <p class="text-secondary m-0">
            Carrocería aerodinámica, carbono y frenado de élite.
          </p>
        </article>

        <article class="sbk-card p-4 reveal delay-1">
          <h5>Street Performance</h5>
          <p class="text-secondary m-0">
            Agilidad urbana con actitud de pista.
          </p>
        </article>

        <article class="sbk-card p-4 reveal delay-2">
          <h5>Touring &amp; Adventure</h5>
          <p class="text-secondary m-0">
            Confort, autonomía y tecnología para largas rutas.
          </p>
        </article>

        <article class="sbk-card p-0 overflow-hidden reveal span-2">
          <div class="showroom-img"></div>
          <div class="p-4">
            <h5>SBK X-Series</h5>
            <p class="text-secondary m-0">
              Plataforma modular para personalizaciones extremas.
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>

  <!-- EQUIPO DE SEGURIDAD -->
  <section id="seguridad" class="section section-gear">
    <div class="container">
      <div class="section-intro text-center mx-auto mb-5 reveal">
        <span class="badge badge-sbk">Protección</span>
        <h2 class="mt-3">Equipo de seguridad para el motociclista</h2>
        <p class="text-secondary m-0">
          Seleccionamos cascos, guantes, chaquetas y botas certificados para que
          puedas rodar con confianza y estilo en cada ruta.
        </p>
      </div>

      <div
        v-for="category in gearCategories"
        :key="category.id"
        class="gear-category"
      >
        <div
          class="gear-category-header d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 reveal"
        >
          <div>
            <h3 class="mb-1">{{ category.title }}</h3>
            <p class="text-secondary mb-0">{{ category.description }}</p>
          </div>
          <span class="gear-category-tag">{{ category.tagline }}</span>
        </div>

        <div class="gear-grid">
          <article
            v-for="item in category.items"
            :key="item.name"
            class="gear-card sbk-card reveal"
          >
            <div
              class="gear-card-media"
              :style="{
                backgroundImage: `linear-gradient(180deg, rgba(11, 13, 16, 0) 45%, rgba(11, 13, 16, 0.88)), url(${item.image})`,
              }"
              role="img"
              :aria-label="`Imagen de ${item.name}`"
            ></div>

            <div class="gear-card-body">
              <h5 class="gear-card-title">{{ item.name }}</h5>
              <p class="gear-card-description text-secondary">
                {{ item.description }}
              </p>
              <ul class="gear-card-features">
                <li v-for="feature in item.features" :key="feature">
                  {{ feature }}
                </li>
              </ul>
            </div>

            <div
              class="gear-card-footer d-flex justify-content-between align-items-center"
            >
              <span class="gear-card-price">{{ formatPrice(item.price) }}</span>
              <button class="btn btn-outline-sbk btn-sm">Ver detalles</button>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>

  <!-- PRODUCTOS DESTACADOS EN TIEMPO REAL -->
  <section class="section section-store" aria-live="polite">
    <div class="container">
      <div class="section-intro text-center mx-auto mb-5">
        <span class="badge badge-sbk">Catálogo</span>
        <h2 class="mt-3">Productos destacados en inventario</h2>
        <p class="text-secondary m-0">
          Consulta artículos del inventario en tiempo real y dirígete al panel
          para gestionarlos.
        </p>
      </div>

      <div v-if="loadingProducts" class="text-center text-secondary py-5">
        Cargando catálogo…
      </div>

      <div
        v-else-if="productsError"
        class="alert alert-danger bg-opacity-10 border-danger-subtle text-danger text-center mx-auto catalog-feedback"
        role="status"
      >
        {{ productsError }}
      </div>

      <div
        v-else-if="!featuredProducts.length"
        class="text-center text-secondary py-5"
      >
        No hay productos disponibles para mostrar en este momento.
      </div>

      <div v-else class="product-grid">
        <article
          v-for="product in featuredProducts"
          :key="product.id"
          class="product-card sbk-card"
        >
          <div class="product-card-media">
            <img :src="product.image" :alt="product.title" loading="lazy" />
          </div>
          <div class="product-card-body">
            <span class="product-card-category">{{
              translateCategory(product.category)
            }}</span>
            <h5 class="product-card-title">{{ product.title }}</h5>
            <p class="product-card-description text-secondary">
              {{ truncateText(product.description) }}
            </p>
          </div>
          <div
            class="product-card-footer d-flex justify-content-between align-items-center"
          >
            <span class="product-card-price">{{
              convertUsdToCop(product.price)
            }}</span>
            <router-link
              :to="{ name: 'productos' }"
              class="btn btn-outline-sbk btn-sm"
            >
              Gestionar
            </router-link>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
