<template>
  <div class="cursor-wrapper">
    <div class="cursor-dot" data-cursor-dot></div>
    <div class="cursor-outline" data-cursor-outline></div>
  </div>
</template>

<style lang="scss" scoped>
.cursor-wrapper {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  pointer-events: none;
  z-index: 9999;
  overflow: hidden;
}

.cursor-dot,
.cursor-outline {
  position: absolute;
  top: 0;
  left: 0;
  border-radius: 50%;
  transform: translate(-50%, -50%);
  pointer-events: none;
}

.cursor-dot {
  width: 8px;
  height: 8px;
  background-color: white; 
  z-index: 2;
}

.cursor-outline {
  width: 40px;
  height: 40px;
  border: 1px solid rgba(255, 255, 255, 0.5);
  z-index: 1;
  transition: width 0.3s ease, height 0.3s ease, background-color 0.3s ease;
  
  &.is-hovering {
    width: 60px;
    height: 60px;
    background-color: rgba(255, 255, 255, 0.1);
    border-color: transparent;
  }
}

</style>