<script setup>
// Nada especial por ahora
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
</template>
