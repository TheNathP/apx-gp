<script setup>
import LineReveal from '~/utils/animations/lineReveal';

onMounted(() => {
    const section = document.querySelector('[data-calendar-hero]')
    new LineReveal(section);
})
</script>

<template>
    <section class="hero" data-calendar-hero>
        <div class="hero-titles">
            <TextReveal class="hero-title">
                <p>Always on top</p>
            </TextReveal>
            <TextReveal class="hero-title">
                <p class="margin-left">to perform every weekends</p>
            </TextReveal>
        </div>
        <img src="~/assets/images/apx-picture6.webp" alt="Calendar Hero" class="w-full h-auto object-cover" />
    </section>
</template>

<style lang="scss" scoped>
.hero {
    position: relative;
    height: 80vh;
    overflow: hidden;
    border-bottom: solid 4px $primary-gold;
    display: flex;
    align-items: center;


    .hero-titles {
        position: relative;
        z-index: 2;
        color: $light-text;
        font-size: vw(64);
        font-weight: bold;
        line-height: 1.1;
        display: flex;
        flex-direction: column;
        margin-left: vw(120);
        font-family: $font-bold;

        .hero-title {
            width: fit-content;

            & p {   
                margin: 4px;
            }

            .margin-left {
                margin-left: vw(48);
            }
        }
    }

    img {
        position: absolute;
        bottom: 0;
        left: 0;
        width: 100%;
        height: auto;
        object-fit: cover;
        z-index: 1;
    }
}
</style>
