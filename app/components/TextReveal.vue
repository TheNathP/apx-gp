<template>
  <span class="line-reveal" data-line-reveal>
    <slot />
    
    <div class="reveal-bloc reveal-gold" data-reveal-gold-block></div>
  </span>
</template>

<style lang="scss" scoped>
.line-reveal {
    position: relative;
    //overflow: hidden;

    .reveal-bloc {
        position: absolute;
        top: 0;
        left: 0;
        width: 102%;
        height: 100%;
        transform: skewX(-15deg) translateX(-1%);

        &.reveal-gold {
            background-color: $primary-gold;
            z-index: 3;
        }

        &.reveal-white {
            background-color: $light-text;
            z-index: 2;
        }
    }
}
</style>