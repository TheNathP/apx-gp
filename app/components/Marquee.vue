<script setup>
import MarqueeAnimation from '~/utils/animations/marqueeAnimation';

const props = defineProps({
  items: {
    type: Array,
    required: true
  },
  direction: {
    type: String,
    default: 'right'
  },
  duration: {
    type: Number,
    default: 15
  }
});

const marqueeList = computed(() => {
    return [...props.items, ...props.items];
});

const marquee = ref(null);
let AnimInstance = null;

onMounted(() => {
  if (marquee.value) {
    AnimInstance = new MarqueeAnimation(marquee.value, props.direction, props.duration);
  }
});

onUnmounted(() => {
  if (AnimInstance) AnimInstance.destroy();
});
</script>

<template>
  <div class="marquee-wrapper">
    <div class="marquee-row">
      <div class="track" ref="marquee">
        <div 
          v-for="(item, index) in marqueeList" 
          :key="`top-${index}`"
          class="logo-item"
        >
          <img :src="item.src" :alt="item.alt" />
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.marquee-wrapper {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: vw(32);
  overflow: hidden;
}

.marquee-row {
  width: 100%;
  display: flex;
  white-space: nowrap;
  overflow: hidden;

  .track {
    display: flex;
    align-items: center;
    gap: vw(48); 
    padding-right: vw(48);

    .logo-item {
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      height: var(--marquee-item-size, vw(48)); 
      width: auto; 

      img {
        height: 100%;
        width: auto; 
        object-fit: contain;
      }
    }
  }
}
</style>