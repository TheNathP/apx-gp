<script setup>
import LineReveal from '~/utils/animations/lineReveal';
import DriverOffsetAnimation from '~/utils/animations/driverOffsetAnimation';

let AnimInstance = null;

onMounted(() => {
    const section = document.querySelector('[data-drivers-section]');
    new LineReveal(section);
    AnimInstance = new DriverOffsetAnimation(section);
})

onUnmounted(() => {
    if (AnimInstance) {
        AnimInstance.destroy();
        AnimInstance = null;
    }
});

</script>

<template>
    <section class="drivers-section" data-drivers-section>
        <div class="drivers-image-container">
            <img src="~/assets/images/sonny-hayes.webp" alt="Sonny Hayes" data-driver-left>
        </div>
        <div class="drivers-text-container">
            <TextReveal><h2>The Drivers</h2></TextReveal>
            <div class="drivers-text">
                <TextReveal>Two generations, one instinct.</TextReveal>
                <TextReveal>The veteran and the prodigy,</TextReveal>
                <TextReveal>pushing the limits to victory.</TextReveal>
            </div>
            <div class="drivers-names">
                <div class="driver-name">
                    <TextReveal>Sonny</TextReveal>
                    <TextReveal>Hayce</TextReveal>
                    <TextReveal><span class="driver-number">7</span></TextReveal>
                </div>
                <div class="driver-name">
                    <TextReveal>Joshua</TextReveal>
                    <TextReveal>Pearce</TextReveal>
                    <TextReveal><span class="driver-number">9</span></TextReveal>
                </div>
            </div>
        </div>
        <div class="drivers-image-container">
            <img src="~/assets/images/joshua-pearce.webp" alt="Joshua Pearce" data-driver-right>
        </div>
    </section>
</template>

<style lang="scss" scoped>

.drivers-section {
    position: relative;
    width: 100vw;
    height: 100vh;
    color: $primary-black !important;
    display: flex;
    justify-content: space-between;
    overflow: hidden;

    .drivers-image-container {
        width: 33%;
        position: relative;

        &>img {
            height: 90%;
            position: absolute;
            bottom: -2vh;
        }
    }

    &>:first-child {
        &>img {
            left: -15vw;
        }
    }

    &>:last-child {
        &>img {
            right: -15vw;
        }
    }

    .drivers-text-container {
        width: 33%;
        display: flex;
        flex-direction: column;
        align-items: center;
        padding-top: 64px;

        h2 {
            font-size: vw(64);
            width: fit-content;
            text-align: center;
            margin: 0;
            font-family: $font-bold;
        }

        .drivers-text {
            font-size: vw(24);
            text-align: center;
            display: flex;
            flex-direction: column;
            margin-top: 4vh;
            gap: 4px;
            font-family: $font-italic;
        }

        .drivers-names {
            display: flex;
            justify-content: space-between;
            width: 100%;
            margin-top: 15vh;
            
            .driver-name {
                display: flex;
                flex-direction: column;
                font-family: $font-bold;
                font-size: vw(32);

                &>:last-child {
                    font-family: $font-wide;
                    font-size: vw(56);
                    color: $primary-gold;
                    margin-top: 2vh;
                }
            }

            &>:first-child {
                align-items: end;
            }

            &>:last-child {
                align-items: start;
            }
        }
    }
}

</style>