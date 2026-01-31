<script setup>
import MenuAnimation from '~/utils/animations/offsetMenu';

onMounted(() => {
    new MenuAnimation();
})
</script>

<template>
  <header>
    <nav>
      <NuxtLink to="/" class="logo">
        <img src="~/assets/logos/APXGP-logo-white.svg" alt="logo apx-gp" class="logo-white" data-nav-white-logo></img>
        <img src="~/assets/logos/APXGP-logo-black.svg" alt="logo apx-gp" class="logo-black" data-nav-black-logo></img>
      </NuxtLink>
      <button data-open-menu>
        <span class="close"></span>
        <span class="open"></span>
        <span class="open"></span>
        <span class="close"></span>
      </button>
    </nav>
  </header>
  <TheMenu />
</template>

<style lang="scss" scoped>
header {
    position: fixed;
    top: 0;
    left: 0;
    max-width: 100vw;
    width: 100%;
    z-index: 11;
    
    nav {
        padding: 1.5vw;
        display: flex;
        align-items: center;
        justify-content: space-between;

        .logo {
          position: relative;

          img {
              width: vw(160);
          }

          .logo-black {
            position: absolute;
            top: 0;
            left: 0;
          }

        }


        button {
            background-color: transparent;
            width: vw(48);
            height: vw(48);
            border: solid 4px white;
            border-radius: 8px;
            display: flex;
            flex-direction: column;
            justify-content: space-evenly;
            align-items: center;
            overflow: hidden;
            position: relative;

            span {
                display: block;
                width: vw(24);
                height: 6px;
                border-radius: 4px;

                &:nth-child(2) {
                    margin-top: vw(3);
                }

                &:nth-child(3) {
                    margin-bottom: vw(3);
                }

                &.close {
                    position: absolute;
                }
            }
        }
    }
}
</style>