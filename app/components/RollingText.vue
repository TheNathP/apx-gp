<template>
    <div class="text-wrapper" data-rolling-text>
        <span class="primary" data-rolling-text-primary>
            <slot />
        </span>
        <span class="clone" data-rolling-text-clone>
            <slot />
        </span>
    </div>
</template>

<style scoped lang="scss">
    .text-wrapper {
        position: relative;
        overflow: hidden; 
        display: inline-block;
        font-family: $font-bold;
        
        .primary {
            position: relative;
            z-index: 1;
        }
    
        .clone {
            position: absolute;
            top: 0; 
            left: 0;
            color: $primary-gold;
            transform: translateY(100%);
            z-index: 2;
            pointer-events: none;
        }
    }
</style>

