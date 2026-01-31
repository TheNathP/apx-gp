<script setup>
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { wipeTransition } from '~/utils/animations/pageTransition';
import SmoothScroll from '~/utils/animations/SmoothScroll';
import Cursor from '~/utils/animations/Cursor';

let scrollInstance = null;
let cursorInstance = null;

onBeforeMount(() => {
  if (typeof window !== 'undefined') {
    if (history.scrollRestoration) {
      history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }
});

onMounted(() => {
  const needBgPattern = document.querySelector('[data-bg-pattern]');
  const bgs = document.querySelectorAll('.bg');
  if (needBgPattern) {
    bgs.forEach(bg => {
      bg.style.display = 'block';
    });
  }

  scrollInstance = new SmoothScroll();

  setTimeout(() => {
    if (matchMedia('(pointer:fine)').matches) {
       cursorInstance = new Cursor();
    }
  }, 100);
});

const route = useRoute();

watch(
  () => route.path,
  () => { 
    setTimeout(() => {
      ScrollTrigger.refresh();
      
      if (cursorInstance) cursorInstance.refresh();
      
    }, 1000); 
  }
);

onBeforeUnmount(() => {
  if (scrollInstance) {
    scrollInstance.destroy();
  }
});
</script>

<template>
  <div>
    <div class="transition-overlay"></div>

    <CustomCursor />
    
    <NuxtRouteAnnouncer />
    <TheHeader />
    
    <main>
      <div class="bg frst-bg" data-black-bg></div>
      <div class="bg scnd-bg" data-white-bg></div>
      
      <NuxtPage :transition="wipeTransition" />
    </main>

    <TheFooter />
  </div>
</template>

<style lang="scss">

.transition-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 110%;
  height: 100vh;
  background-color: #1a1a1a;
  z-index: 9999; 
  pointer-events: none;
  transform: scaleX(0);
  transform-origin: left;
  will-change: transform; 
}
</style>