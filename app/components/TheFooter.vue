<script setup>
import theCar from '~/assets/images/apx-car-side.webp';
import FadeInAnimation from '~/utils/animations/fadeInAnimation';
import RollingTextAnimation from '~/utils/animations/rollingTextAnimation';

let AnimInstance = null;
let rollingTexts = [];
let rollingTextsInstances = [];

onMounted(() => {
    const section = document.querySelector('.footer');
    const texts = document.querySelectorAll('.footer-link');

    AnimInstance = new FadeInAnimation(section);
    rollingTexts = Array.from(texts);

    rollingTexts.forEach((text) => {
        const rollingTextInstance = new RollingTextAnimation(text);
        rollingTextsInstances.push(rollingTextInstance);
    });
});

onUnmounted(() => {
    AnimInstance.destroy();
    rollingTextsInstances.forEach((instance) => {
        instance.destroy();
    });
});


</script>

<template>
    <footer class="footer">
        <div class="footer-content">
            <img src="~/assets/logos/APXGP-logo-white.svg" alt="APXGP Logo" class="footer-logo">
            
            <nav class="footer-nav">
                <NuxtLink to="/" class="footer-link">
                <RollingText>HOME</RollingText>
            </NuxtLink>
            <NuxtLink to="/calendar" class="footer-link">
                <RollingText>CALENDAR</RollingText>
            </NuxtLink>
            <NuxtLink to="/" class="footer-link disabled">
                <RollingText>ON TRACK</RollingText>
            </NuxtLink>
            <NuxtLink to="/" class="footer-link disabled">
                <RollingText>OFF TRACK</RollingText>
            </NuxtLink>
            </nav>
        </div>

        <p class="footer-legal">2026 ApxGp. All rights reserved.</p>
        <img :src="theCar" alt="apx gp car side view" data-fade-in>
    </footer>
</template>

<style lang="scss" scoped>
.footer {
    background-color: $primary-black;
    border-top: 1px solid $primary-gold;
    padding-top: vw(32);
    height: 65vh;
    width: 100vw;
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;

    .footer-content {
        display: flex;
        justify-content: space-between;
        width: 90%;
        margin-top: vw(40);

        .footer-logo {
            height: 100%;
            width: auto;
            object-fit: contain;
        }

        .footer-nav {
            display: flex;
            flex-direction: column;

            .footer-link {
                font-size: vw(32);
                color: $light-text;
                line-height: 1;
            }
        }
    }

    .footer-legal {
        color: $light-text;
        font-size: vw(12);
        font-family: $font-main;
        margin-top: auto;
    }

    &>img {
        position: absolute;
        bottom: 48px;
        right: 15vw;
        height: 35vh;
        width: auto;
        object-fit: contain;
    }
}

.disabled {
    pointer-events: none;
    opacity: 0.5;
}

</style>