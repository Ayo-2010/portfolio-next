<template>
  <div class="site">
    <nav aria-label="Skip links">
      <a href="#main" class="skip-link">Skip to content</a>
    </nav>
    <AppHeader />
    <main id="main" class="site-main" tabindex="-1">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>

<style scoped>
.site {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.site-main {
  flex: 1;
}

.site-main:focus {
  outline: none;
}
</style>
