<script setup>
import InfiniteDrag from '~/utils/animations/carrousel';
import img1 from '~/assets/images/apx-picture1.webp';
import img2 from '~/assets/images/apx-picture2.webp';
import img3 from '~/assets/images/apx-picture3.webp';
import img4 from '~/assets/images/apx-picture4.webp';
import img5 from '~/assets/images/apx-picture5.webp';

const carouselRef = ref(null);
let AnimInstance = null;

const items = [
    { title: "Bahrain", src: img1 },
    { title: "Monaco", src: img2 },
    { title: "Italy", src: img3 },
    { title: "Brazil", src: img4 },
    { title: "Abu Dhabi", src: img5 },
];

onMounted(() => {
    if (carouselRef.value) {
        AnimInstance = new InfiniteDrag(carouselRef.value);
    }
});

onUnmounted(() => {
    if (AnimInstance) {
        AnimInstance.destroy();
    }
});
</script>

<template>
  <section class="carousel" ref="carouselRef" data-carrousel>
    <h2>Seasons Highlights</h2>
    <div class="carousel__wrapper" data-carrousel-wrapper>
      
      <article 
        v-for="(item, index) in items" 
        :key="index" 
        class="carousel__slide" 
        data-carrousel-slide
      >
        <div class="carousel__image-container">
          <img 
            :src="item.src" 
            :alt="item.title" 
            class="carousel__image" 
            data-carrousel-img
          />
        </div>
        <div class="carousel__content">
            <span class="carousel__number">0{{ index + 1 }}</span>
            <h3 class="carousel__title">{{ item.title }}</h3>
        </div>
      </article>

    </div>
  </section>
</template>

<style lang="scss" scoped>

.carousel {
  position: relative;
  width: 100vw;
  height: 80vh;
  overflow: hidden;
  background-color: $primary-black;
  display: flex;
  align-items: center;
  cursor: grab;

  &:active {
    cursor: grabbing;
  }

  &__wrapper {
    position: relative;
    width: 100%;
    height: 60%;
    display: flex;
  }

  &__slide {
    position: absolute;
    top: 0;
    left: 0;
    width: 30vw;
    height: 100%;
    padding: 0 2rem;
    will-change: transform;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  &__image-container {
    width: 100%;
    height: 400px;
    overflow: hidden;
    position: relative;
    margin-bottom: 1.5rem;
  }

  &__image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.1);
    transition: opacity 0.3s ease;
  }

  &__content {
    opacity: 0.7;
    transition: opacity 0.3s ease;
  }

  &__number {
    font-family: $font-wide;
    font-size: 0.9rem;
    display: block;
    margin-bottom: 0.5rem;
    color: #666;
  }

  &__title {
    font-size: 1.5rem;
    font-family: $font-main;
    font-weight: 300;
    color: #fff;
    text-transform: uppercase;
    letter-spacing: 1px;
    margin: 0;
  }
  
  &__slide:hover {
    .carousel__content {
        opacity: 1;
    }
  }

  &>h2 {
    position: absolute;
    top: 2rem;
    left: 2rem;
    font-size: 2rem;
    font-family: $font-bold;
    color: $light-text;
    z-index: 10;
  }
}
</style>