<script setup>
import MenuAnimation from '~/utils/animations/MenuAnimation';

const menuRef = ref(null);
let animationInstance = null;

onMounted(() => {
  if (menuRef.value) {
    animationInstance = new MenuAnimation(menuRef.value);
  }
});

onUnmounted(() => {
  if (animationInstance) {
    animationInstance.destroy();
  }
});
</script>

<template>
    <div class="menu-container" ref="menuRef" data-element data-menu>
        <div class="gallery">
            <div class="gallery-col col-1" data-menu-img-col1>
                <div class="img-wrapper" id="img-home" data-menu-img>
                    <img src="~/assets/images/apx-picture7.webp" alt="Car">
                </div>
                <div class="img-wrapper" id="img-track" data-menu-img>
                    <img src="~/assets/images/apx-picture6.webp" alt="Driver">
                </div>
            </div>

            <div class="gallery-col col-2" data-menu-img-col2>
                <div class="img-wrapper" id="img-off" data-menu-img>
                    <img src="~/assets/images/apx-picture8.webp" alt="Off track">
                </div>
                <div class="img-wrapper" id="img-cal" data-menu-img>
                    <img src="~/assets/images/apx-picture10.webp" alt="Car 2">
                </div>
            </div>
        </div>

        <nav class="nav-menu">
            <NuxtLink to="/" class="menu-link" data-target="img-home" data-menu-link>
                <RollingText>HOME</RollingText>
            </NuxtLink>
            <NuxtLink to="/calendar" class="menu-link" data-target="img-cal" data-menu-link>
                <RollingText>CALENDAR</RollingText>
            </NuxtLink>
            <NuxtLink to="/" class="menu-link disabled" data-target="img-track" data-menu-link>
                <RollingText>ON TRACK</RollingText>
            </NuxtLink>
            <NuxtLink to="/" class="menu-link disabled" data-target="img-off" data-menu-link>
                <RollingText>OFF TRACK</RollingText>
            </NuxtLink>
        </nav>
    </div>
</template>

<style lang="scss" scoped>

.menu-container {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    align-items: center;
    margin: 0 auto; 
    position: fixed;
    background-color: $secondary-black;
    padding-top: vw(120);
    width: 100%;
    height: 100%;
    z-index: 10;

    .gallery {
        display: flex;
        gap: 20px;
        height: 80%;
        transform: rotate(-5deg) translateY(-10%);
    
        .gallery-col {
            display: flex;
            flex-direction: column;
            gap: 20px;
            width: 50%;
    
            .img-wrapper {
                width: 100%;
                height: 300px;
                overflow: hidden;
                position: relative;
                
                img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    filter: grayscale(100%) brightness(0.6);
                    transition: filter 0.5s ease;
                }
            
                &.active img {
                    filter: grayscale(0%) brightness(1);
                }
            }
        }
    }
    
    .nav-menu {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: flex-start;
        margin-left: vw(32);

        .menu-link {
            text-decoration: none;
            font-size: vw(80);
            line-height: 0.9;
            font-weight: 600;
            color: $light-text;
            text-transform: uppercase;
            margin-bottom: 0.5rem;
            cursor: pointer;
        }
    }
}

.disabled {
    pointer-events: none;
    opacity: 0.5;
}

</style>
