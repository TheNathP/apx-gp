<script setup>
import HorizontalGallery from '~/utils/animations/horizontalGallery';
import img1 from '~/assets/images/apx-picture1.webp';
import img2 from '~/assets/images/apx-picture2.webp';
import img3 from '~/assets/images/apx-picture3.webp';
import img4 from '~/assets/images/apx-picture4.webp';
import img5 from '~/assets/images/apx-picture5.webp';
import img7 from '~/assets/images/apx-picture7.webp';
import img8 from '~/assets/images/apx-picture8.webp';
import img9 from '~/assets/images/apx-picture9.webp';
import img10 from '~/assets/images/apx-picture10.webp';


const items = [
    { id: 1, src: img8, title: 'Australia - 2025' },
    { id: 2, src: img2, title: 'Quatar - 2024' },
    { id: 3, src: img5, title: 'Singapore - 2024' },
    { id: 4, src: img3, title: 'Mexico - 2024' },
    { id: 5, src: img9, title: 'Bahrain - 2025' },
    { id: 6, src: img7, title: 'Belgium - 2024' },
    { id: 7, src: img1, title: 'Japan - 2025' },
    { id: 8, src: img4, title: 'Abu Dhabi - 2024' },
    { id: 9, src: img10, title: 'Italy - 2025' },
];

let AnimInstance = null;

onMounted(() => {
    AnimInstance = new HorizontalGallery();
});

onUnmounted(() => {
    if (AnimInstance) {
        AnimInstance.destroy();
        AnimInstance = null;
    }
});
</script>

<template>
  <section ref="galleryWrapper" class="gallery" data-horizontal-gallery>
    <div class="gallery-wrapper" data-horizontal-wrapper>
        <div ref="galleryTrack" class="gallery-track" data-horizontal-track>
          <div 
            v-for="item in items" 
            :key="item.id" 
            class="gallery-item"
            data-horizontal-track-item
          >
            <div class="gallery-img-wrapper">
              <img :src="item.src" :alt="item.title" class="gallery-img" data-gallery-img/>
            </div>
            <p class="gallery-caption" data-gallery-caption>{{ item.title }}</p>
          </div>
        </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>

.gallery {
    position: relative;
    width: 100%;
    height: 100vh;
    overflow: hidden;

    .gallery-wrapper {
        width: 100%;
        height: 100%;

        .gallery-track {
            display: flex;
            height: 100%;
            padding: 0 10vw;
            width: max-content;
        }
    
        .gallery-item {
            position: relative;
            display: flex;
            flex-direction: column;
    
            &:first-child {
                align-self: self-start;
                margin-top: 22vh;
    
                .gallery-img-wrapper {
                    width: 20vw;
                    height: 35vh;
                }
            }
    
            &:nth-child(2) {
                align-self: self-end;
                margin-bottom: 10vh;
                left: 1vw;
    
                .gallery-img-wrapper {
                    width: 25vw;
                    height: 20vh;
                }
            }
    
            &:nth-child(3) {
                align-self: self-start;
                margin-top: 10vh;
                left: -5vw;
    
                .gallery-img-wrapper {
                    width: 45vw;
                    height: 40vh;
                }
            }
    
            &:nth-child(4) {
                align-self: self-end;
                margin-bottom: 4vh;
                left: -15vw;
    
                .gallery-img-wrapper {
                    width: 40vw;
                    height: 22vh;
    
                    .gallery-img {
                        object-position: right center;
                    }
                }
            }
    
            &:nth-child(5) {
                align-self: self-start;
                margin-top: 15vh;
                left: -25vw;
    
                .gallery-img-wrapper {
                    width: 20vw;
                    height: 30vh;
                }
            }
    
            &:nth-child(6) {
                align-self: self-end;
                margin-bottom: 15vh;
                left: -20vw;
    
                .gallery-img-wrapper {
                    width: 26vw;
                    height: 28vh;
    
                    .gallery-img {
                        object-position: right center;
                    }
                }
            }
    
            &:nth-child(7) {
                align-self: self-start;
                margin-top: 7vh;
                left: -25vw;
    
                .gallery-img-wrapper {
                    width: 32vw;
                    height: 24vh;
                }
            }
    
            &:nth-child(8) {
                align-self: self-end;
                margin-bottom: 7vh;
                left: -30vw;
    
                .gallery-img-wrapper {
                    width: 42vw;
                    height: 48vh;
                }
            }
    
            &:last-child {
                align-self: self-start;
                margin-top: 20vh;
                left: -23vw;
    
                .gallery-img-wrapper {
                    width: 30vw;
                    height: 46vh;
    
                    .gallery-img {
                        object-position: -28vh center;
                    }
                }
            }
    
            .gallery-img-wrapper {
                position: relative;
                width: 35vw;
                height: 50vh;
                overflow: hidden;
                border-radius: 4px;
    
                .gallery-img {
                    width: 120%;
                    height: 100%;
                    object-fit: cover;
                    margin-left: -10%;
                    transform: scale(1.1); 
                    will-change: transform;
                }
            }
      
            .gallery-caption {
                margin-top: 1rem;
                font-size: 0.8rem;
                text-transform: uppercase;
                letter-spacing: 1px;
                font-weight: bold;
                font-family: $font-italic;
            }
        }
    }
}
</style>