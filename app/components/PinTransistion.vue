<script setup>
import PinText from '~/utils/animations/pinTransitionAnimation';

let AnimInstance = null;

onMounted(() => {
  AnimInstance = new PinText(document.querySelector('[data-pin-transition]'));
});
onUnmounted(() => {
  if (AnimInstance) {
    AnimInstance.destroy();
  }
});

</script>

<template>
<div class="pin-transition" data-pin-transition>
        <div class="pin-text">
          <div data-appear-row class="pin-text-row">
            <span><img src="~/assets/logos/APXGP-logo-black.svg" alt="" /></span>
            <span><img class="car" src="~/assets/images/apx-car-side.webp" alt="" /></span>
            <span><img src="~/assets/logos/APXGP-logo-gold.svg" alt="" /></span>
            <span><img src="~/assets/logos/APXGP-logo-white.svg" alt="" /></span>
          </div>
          <div data-appear-row class="pin-text-row">
            <span><img src="~/assets/logos/APXGP-logo-black.svg" alt="" /></span>
            <span><img src="~/assets/logos/APXGP-logo-white.svg" alt="" /></span>
            <span><img class="car" src="~/assets/images/apx-car-side.webp" alt="" /></span>
            <span><img src="~/assets/logos/APXGP-logo-gold.svg" alt="" /></span>
          </div>
          <div class="pin-text-row">
            <span data-appear-text data-appear-fourth><img class="car" src="~/assets/images/apx-car-side.webp" alt="" /></span>
            <span data-appear-text data-appear-third><img src="~/assets/logos/APXGP-logo-gold.svg" alt="" /></span>
            <span data-appear-text data-appear-first><img src="~/assets/logos/APXGP-logo-white.svg" alt="" /></span>
            <span data-appear-text data-appear-fourth><img class="car" src="~/assets/images/apx-car-side.webp" alt="" /></span>
          </div>
          <div class="pin-text-row">
            <span data-appear-text data-appear-fourth><img src="~/assets/logos/APXGP-logo-black.svg" alt="" /></span>
            <span data-appear-text data-appear-third><img src="~/assets/logos/APXGP-logo-white.svg" alt="" /></span>
            <span data-appear-text data-appear-first><img class="car" src="~/assets/images/apx-car-side.webp" alt="" /></span>
            <span data-appear-text data-appear-second><img src="~/assets/logos/APXGP-logo-gold.svg" alt="" /></span>
          </div>
          <div class="pin-text-row">
            <span data-appear-text><img class="car" src="~/assets/images/apx-car-side.webp" alt="" /></span>
            <span data-appear-text data-appear-second><img class="car" src="~/assets/images/apx-car-side.webp" alt="" /></span>
            <span data-appear-text data-appear-first><img src="~/assets/logos/APXGP-logo-gold.svg" alt="" /></span>
            <span data-appear-text data-appear-third><img src="~/assets/logos/APXGP-logo-white.svg" alt="" /></span>
          </div>
          <div data-appear-row class="pin-text-row">
            <span><img src="~/assets/logos/APXGP-logo-black.svg" alt="" /></span>
            <span><img src="~/assets/logos/APXGP-logo-white.svg" alt="" /></span>
            <span><img class="car" src="~/assets/images/apx-car-side.webp" alt="" /></span>
            <span><img src="~/assets/logos/APXGP-logo-gold.svg" alt="" /></span>
          </div>
          <div data-appear-row class="pin-text-row">
            <span><img src="~/assets/logos/APXGP-logo-black.svg" alt="" /></span>
            <span><img class="car" src="~/assets/images/apx-car-side.webp" alt="" /></span>
            <span><img src="~/assets/logos/APXGP-logo-gold.svg" alt="" /></span>
            <span><img src="~/assets/logos/APXGP-logo-white.svg" alt="" /></span>
          </div>
        </div>

        <h2 data-animated-title>
           Searching for speed <br>
           Built for combat
        </h2>
      </div>

</template>

<style scoped lang="scss">
.pin-transition {
    width: 100vw;
    height: 100vh;
    background-color: $secondary-black;
    display: flex;
    justify-content: center;
    align-items: center;
    overflow: hidden;
    position: relative;

    &> h2 {
        color: white;
        font-size: vw(48);
        font-family: $font-italic;
        font-weight: bold;
    }

    .pin-text {
        position: absolute;
        background-color: $secondary-black;
        width: 160vw;
        height: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        overflow: hidden;

        .pin-text-row {
            display: flex;
            gap: 32px;
            transform: translateX(-12.5%);
            
            &> span {
                font-size: vw(92);
                white-space: nowrap;
                line-height: 1;
            }

            .car {
                width: 445px;
            }
        }
    }
}

</style>