<template>
    <div class="loader" data-loader> 
        <div class="loader-top">
          <div class="squares">
            <div v-for="row in 2" :key="`top-row-${row}`" class="squares-row">
              <div 
                v-for="n in 10" 
                :key="n" 
                class="square" 
                data-loader-squares
              ></div>
            </div>
          </div>
          <div class="loader-line" data-loader-line></div>
        </div>

        <div class="loader-center">
          <img src="~/assets/logos/APXGP-logo-black.svg" alt="logo apx-gp noir" class="loader-logo">
          <img src="~/assets/logos/APXGP-logo-white.svg" alt="logo apx-gp blanc" class="loader-logo" data-loader-logo>
        </div>

        <div class="loader-bottom">
          <div class="loader-line" data-loader-line></div>
          <div class="squares">
            <div v-for="row in 2" :key="`bottom-row-${row}`" class="squares-row">
              <div 
                v-for="n in 10" 
                :key="n" 
                class="square" 
                data-loader-squares
              ></div>
            </div>
          </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.loader {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: $secondary-black;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  z-index: 5;

  .loader-top, 
  .loader-bottom {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;

    .loader-line {
      width: 101%;
      height: 4px;
      background-color: $primary-gold;
      transform: skew(20deg);
    }

    .squares {
      display: flex;
      flex-direction: column;
      width: 100%;
      height: 240px;
  
      .squares-row {
        display: flex;
        width: 100%;
        height: 50%;
  
        &:first-child {
          .square:nth-child(2n) {
            background-color: $primary-black;
          }
        }
  
        &:last-child {
          transform: translateX(calculate-skew-offset(240px, 20) * -1);
          .square:nth-child(2n+1) {
            background-color: $primary-black;
          }
        }
  
        .square {
          width: 10%;
          height: 100%;
          transform: skew(-20deg);
        }
      }
    }
  }

  .loader-top {
    .square, 
    .loader-line {
      transform-origin: left center;
    }
  }

  .loader-bottom {
    .square, 
    .loader-line{
      transform-origin: right center;
    }
  }

  .loader-center {
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;

    .loader-logo {
      position: absolute;
    }
  }
}
</style>