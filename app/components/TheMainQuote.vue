<script setup>
import LineReveal from '~/utils/animations/lineReveal';

onMounted(() => {
    const section = document.querySelector('[data-main-quote-section]')
    new LineReveal(section);
})
</script>

<template>
    <section class="main-quote screen-section" data-main-quote-section>
        <div class="main-quote-container">
            <TextReveal>
                <span class="highlight-word" data-reveal-highlight>Redefining</span> grit, 
            </TextReveal>
            <TextReveal>mastering the chaos,</TextReveal>
            <TextReveal>built for combat.</TextReveal>
            <TextReveal>Writing a <span class="highlight-word" data-reveal-highlight>new chapter</span></TextReveal>
            <TextReveal>in Formula 1 where</TextReveal>
            <TextReveal><span class="highlight-word" data-reveal-highlight>speed</span> is nothing</TextReveal>
            <TextReveal>without <span class="highlight-word" data-reveal-highlight>courage.</span></TextReveal>
        </div>
    </section>
</template>

<style lang="scss" scoped> 
.main-quote {
    display: flex;
    justify-content: center;
    align-items: center;

    .main-quote-container {
        display: flex;
        flex-direction: column;
        align-items: center;
        color: $light-text;
        font-size: vw(72);
        text-transform: uppercase;
        font-family: $font-italic;
        font-weight: 900;
        line-height: 1.2;

        .highlight-word {
            color: $primary-gold;
            font-family: $font-bold;
            
        }
    }
}
</style>