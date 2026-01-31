<script setup>
import LineReveal from '~/utils/animations/lineReveal';

import logoAmg from '~/assets/partners/logo-amg.svg';
import logoEASport from '~/assets/partners/logo-ea-sport.svg';
import logoExpensify from '~/assets/partners/logo-expensify.svg';
import logoGeico from '~/assets/partners/logo-geico.svg';
import logoIwc from '~/assets/partners/logo-iwc.svg';
import logoMercedes from '~/assets/partners/logo-mercedes.svg';
import logoMsc from '~/assets/partners/logo-msc.svg';
import logoPirelli from '~/assets/partners/logo-pirelli.svg';
import logoSharkNinja from '~/assets/partners/logo-shark-ninja.svg';
import logoTommyHilfiger from '~/assets/partners/logo-tommy-hilfiger.svg';

const logos = [
    { src: logoAmg, alt: 'logo amg' },
    { src: logoEASport, alt: 'logo ea sport' },
    { src: logoExpensify, alt: 'logo expensify' },
    { src: logoGeico, alt: 'logo geico' },
    { src: logoIwc, alt: 'logo iwc' },
    { src: logoMercedes, alt: 'logo mercedes' },
    { src: logoMsc, alt: 'logo msc' },
    { src: logoPirelli, alt: 'logo pirelli' },
    { src: logoSharkNinja, alt: 'logo shark ninja' },
    { src: logoTommyHilfiger, alt: 'logo tommy hilfiger' },
];


onMounted(() => {
    const section = document.querySelector('[data-partner-section]')
    new LineReveal(section);
})

</script>

<template>
    <section class="partners-section" data-partner-section>
        <div class="partners-marquee">
            <Marquee class="marquee" :items="logos" :direction="'right'" :duration="40" />
        </div>
        <div class="partners-text-container">
            <TextReveal>
                <h3 data-reveal-highlight>Our Partners</h3>
            </TextReveal>
            <div class="partners-text">
                <TextReveal>Driven by excellence.</TextReveal>
                <TextReveal>Forged in collaboration.</TextReveal>
                <TextReveal>The power behind the project.</TextReveal>
                <TextReveal>We build the future together.</TextReveal>
            </div>
        </div>
        <div class="partners-marquee">
            <Marquee class="marquee" :items="logos" :direction="'left'" :duration="40" />
        </div>
    </section>
</template>

<style lang="scss" scoped>
.partners-section {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    width: 100vw;
    //height: 60vh;
    position: relative;
    background-color: $secondary-black;
    color: $light-text;

    .partners-marquee {
        width: 100%;
        height: 15vh;
        overflow: hidden;
        display: flex;
        align-items: center;

        .marquee {
            --marquee-item-size: 32px;
        }
    }

    .partners-text-container {
        display: flex;
        gap: vw(160);
        width: 100%;
        align-items: flex-start;
        justify-content: center;

        & h3 {
            font-size: vw(64);
            margin: 0;
            font-family: $font-bold;
            color: $primary-gold;
            font-style: italic;
        }

        .partners-text {
            font-size: vw(24);
            margin: 0;
            line-height: 1.4;
            font-family: $font-main;
            display: flex;
            flex-direction: column;

            :nth-child(2) {
                margin-left: vw(24);
            }

            :nth-child(3) {
                margin-left: vw(48);
            }

            :nth-child(4) {
                margin-left: vw(72);
            }
        }
    }
}

</style>