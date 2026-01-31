<script setup>
import HeroAnimation from '~/utils/animations/heroAnimation';

import logoGold from '~/assets/logos/APXGP-logo-gold.svg';
import logoGrey from '~/assets/logos/APXGP-logo-white.svg';

const logos = [
    { src: logoGold, alt: 'llogo apx-gp or'},
    { src: logoGrey, alt: 'logo apx-gp gris'},
    { src: logoGold, alt: 'llogo apx-gp or'},
    { src: logoGrey, alt: 'logo apx-gp gris'},
    { src: logoGold, alt: 'logo apx-gp or'},
    { src: logoGrey, alt: 'logo apx-gp gris'},
];

let AnimInstance = null;
let heroContainer = ref(null);

onMounted(() => {
  AnimInstance = new HeroAnimation(heroContainer.value);
});

onUnmounted(() => {
  if (AnimInstance) {
    AnimInstance.destroy();
  }
});

</script>

<template>
    <section class="hero">
      <div class="heroContainer" ref="heroContainer" data-hero-container>
        <div class="videoContainer" data-hero-video-container>
          <video playsinline loop muted data-hero-video>
              <source src="/video/hero-video-2.mp4" type="video/mp4">
          </video>
          <div class="videoFilter" data-hero-video-filter></div>
        </div>
        
        <div class="hero-marquee-position">
           <Marquee :items="logos" :direction="'right'"/>
           <Marquee :items="logos" :direction="'left'"/>
        </div>

      </div>
    </section>
</template>

<style lang="scss" scoped>
.hero {
  width: 100%;
  height: 200vh;
  
  .heroContainer {
    width: 100%;
    height: 100vh;
    overflow: hidden;
    position: relative; 

    .videoContainer {
      width: 100%;
      height: 100%;
      overflow: hidden;
      position: absolute;
      top: 0;
      left: 0;
      z-index: 2;

      video {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .videoFilter {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: $primary-gold;
        z-index: 1;
      }
    }
  
    .hero-marquee-position {
      position: absolute; 
      top: 50%;
      left: 0;
      width: 104%;
      transform: translateX(-2%) translateY(-50%) skewX(-20deg);
      z-index: 1;
      display: flex;
      flex-direction: column;
      gap: 24px;
    }
  }
}
</style>