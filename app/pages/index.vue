<script setup lang="ts">
import PreloaderAnimation from '~/utils/animations/preloader';

onMounted(() => {
    new PreloaderAnimation();
})
</script>

<template>
  <div data-bg-pattern>
    <TheHero />
    <ThePreloader />
    <TheMainQuote />
    <HorizintalSection />
    <TheDrivers />
    <ThePartners />
  </div>
</template>
