<script setup>
import CalendarAnimation from '~/utils/animations/calendarAnimation';
import img1 from '~/assets/images/apx-picture1.webp';
import img2 from '~/assets/images/apx-picture2.webp';
import img3 from '~/assets/images/apx-picture3.webp';
import img4 from '~/assets/images/apx-picture4.webp';
import img5 from '~/assets/images/apx-picture5.webp';
import img6 from '~/assets/images/apx-picture6.webp';
import img7 from '~/assets/images/apx-picture7.webp';
import img8 from '~/assets/images/apx-picture8.webp';
import img9 from '~/assets/images/apx-picture9.webp';
import img10 from '~/assets/images/apx-picture10.webp';

const races = [
    { id: 1, series: 'F1', name: 'AUSTRALIA', flag: '🇦🇺', date: '16 MAR 25', icon: 'check', position: '14TH', time: '1:34:44.221', img: img1},
    { id: 2, series: 'F1', name: 'CHINA', flag: '🇨🇳', date: '23 MAR 25', icon: 'trophy', position: '3RD', time: '1:31:02.845', img: img2 },
    { id: 3, series: 'F1', name: 'JAPAN', flag: '🇯🇵', date: '06 APR 25', icon: 'wheel', position: '9TH', time: '1:29:52.122', img: img3 },
    { id: 4, series: 'F1', name: 'BAHRAIN', flag: '🇧🇭', date: '13 APR 25', icon: 'clock', position: '1ST', time: '1:32:05.147', img: img4 },
    { id: 5, series: 'F1', name: 'SAUDI ARABIA', flag: '🇸🇦', date: '20 APR 25', icon: 'wheel', position: '18TH', time: '1:27:14.333', img: img5 },
    { id: 6, series: 'F1', name: 'MIAMI', flag: '🇺🇸', date: '04 MAY 25', icon: 'trophy', position: '12TH', time: '1:35:10.962', img: img6 },
    { id: 7, series: 'F1', name: 'EMILIA ROMAGNA', flag: '🇮🇹', date: '18 MAY 25', icon: 'check', position: '5TH', time: '1:25:21.461', img: img7 },
    { id: 8, series: 'F1', name: 'MONACO', flag: '🇲🇨', date: '25 MAY 25', icon: 'wheel', position: '2ND', time: '1:40:33.843', img: img8 },
    { id: 9, series: 'F1', name: 'SPAIN', flag: '🇪🇸', date: '01 JUN 25', icon: 'trophy', position: '11TH', time: '1:29:10.298', img: img9 },
    { id: 10, series: 'F1', name: 'CANADA', flag: '🇨🇦', date: '15 JUN 25', icon: 'clock', position: '7TH', time: '1:28:44.022', img: img10 },
    { id: 11, series: 'F1', name: 'AUSTRIA', flag: '🇦🇹', date: '29 JUN 25', icon: 'check', position: '16TH', time: '1:24:22.511', img: img1 },
    { id: 12, series: 'F1', name: 'UNITED KINGDOM', flag: '🇬🇧', date: '06 JUL 25', icon: 'trophy', position: '4TH', time: '1:37:15.735', img: img2 },
    { id: 13, series: 'F1', name: 'BELGIUM', flag: '🇧🇪', date: '27 JUL 25', icon: 'wheel', position: '10TH', time: '1:30:11.902', img: img3 },
    { id: 14, series: 'F1', name: 'HUNGARY', flag: '🇭🇺', date: '03 AUG 25', icon: 'clock', position: '8TH', time: '1:32:51.644', img: img4 },
    { id: 15, series: 'F1', name: 'NETHERLANDS', flag: '🇳🇱', date: '31 AUG 25', icon: 'trophy', position: '13TH', time: '1:31:33.201', img: img5 },
    { id: 16, series: 'F1', name: 'ITALY', flag: '🇮🇹', date: '07 SEP 25', icon: 'wheel', position: '6TH', time: '1:19:20.444', img: img6 },
    { id: 17, series: 'F1', name: 'AZERBAIJAN', flag: '🇦🇿', date: '21 SEP 25', icon: 'clock', position: '15TH', time: '1:34:55.309', img: img7 },
    { id: 18, series: 'F1', name: 'SINGAPORE', flag: '🇸🇬', date: '05 OCT 25', icon: 'check', position: '17TH', time: '1:44:06.128', img: img8 },
    { id: 19, series: 'F1', name: 'UNITED STATES', flag: '🇺🇸', date: '19 OCT 25', icon: 'trophy', position: '4TH', time: '1:35:21.362', img: img9 },
    { id: 20, series: 'F1', name: 'MEXICO', flag: '🇲🇽', date: '26 OCT 25', icon: 'wheel', position: '12TH', time: '1:33:48.810', img: img10 },
    { id: 21, series: 'F1', name: 'BRAZIL', flag: '🇧🇷', date: '09 NOV 25', icon: 'clock', position: '1ST', time: '1:32:01.596', img: img1 },
    { id: 22, series: 'F1', name: 'LAS VEGAS', flag: '🇺🇸', date: '22 NOV 25', icon: 'trophy', position: '8TH', time: '1:21:08.429', img: img2 },
    { id: 23, series: 'F1', name: 'QATAR', flag: '🇶🇦', date: '30 NOV 25', icon: 'wheel', position: '10TH', time: '1:27:31.980', img: img3 },
    { id: 24, series: 'F1', name: 'ABU DHABI', flag: '🇦🇪', date: '07 DEC 25', icon: 'check', position: '5TH', time: '1:29:58.703', img: img4 }
];

let animInstance = null;

onMounted(() => {
    animInstance = new CalendarAnimation();
});

onUnmounted(() => {
    if (animInstance) animInstance.destroy();
});
</script>

<template>
  <section class="calendar-section" data-calendar>
    <h1>2025 Calendar</h1>
    <div class="calendar-header">
      <span>SERIES</span>
      <span>NAME</span>
      <span>WHEN</span>
      <span>FINISH</span>
      <span class="align-right">TIME / GAP</span>
    </div>

    <div class="calendar-list">
      <div 
        v-for="race in races" 
        :key="race.id"
        class="calendar-row"
        data-calendar-row
        :data-image="race.img" 
      >
        <div class="col series">{{ race.series }}</div>
        <div class="col name">
          {{ race.name }} <span class="flag">{{ race.flag }}</span>
        </div>
        <div class="col date">{{ race.date }}</div>
        <div class="col finish">
            <span class="pos">{{ race.position }}</span>
        </div>
        <div class="col time">{{ race.time }}</div>
      </div>
    </div>

    <div class="image-follower" data-calendar-img-follower>
      <img src="" alt="Race Preview" />
    </div>
  </section>
</template>

<style lang="scss" scoped>

.calendar-section {
    color: white;
    background-color: $primary-black;
    font-family: $font-main;
    padding: 40px;
    min-height: 100vh;
    text-transform: uppercase;
    position: relative;
    overflow: hidden;
}

.calendar-header, 
.calendar-row {
    display: grid;
    grid-template-columns: 0.5fr 2fr 1fr 1fr 1fr;
    align-items: center;
    padding: 15px 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.2);
    transition: background-color 0.3s ease, color 0.3s ease;
}

.calendar-header {
    font-size: 0.75rem;
    letter-spacing: 1px;
    opacity: 0.7;
    margin-bottom: 10px;

    .align-right { 
        text-align: right; 
    }
}

.calendar-row {
    font-size: 1.8rem;
    font-weight: 600;
    position: relative;
    z-index: 2;
  
    &:hover, 
    &.is-active {
        background-color: $primary-gold; 
        color: $primary-black;
        border-color: transparent;
      
        .series, 
        .time { 
            color: $primary-black; 
        }
    }

    .series { 
        color: rgba(255,255,255, 0.5); 
        font-size: 1.2rem; 
        transition: color 0.3s; 
    }
    .flag { 
        font-size: 1.2rem; 
        margin-left: 10px; 
    }
    .finish { 
        display: flex; 
        align-items: center; 
        gap: 10px; 

        .icon { 
            font-size: 1.2rem; 
        } 
    }
    .time { 
        text-align: right; 
        font-size: 1.2rem; 
        font-family: 'Courier New', monospace; 
    }
}

.image-follower {
    position: fixed;
    top: 0;
    left: 0;
    width: 300px;
    height: 400px;
    pointer-events: none;
    z-index: 10;
    opacity: 0; 
    visibility: hidden;
    transform-origin: center center;
    box-shadow: 0 20px 50px rgba(0,0,0,0.5);
    border-radius: 8px;
    overflow: hidden;

    img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
    }
}

h1 {
    font-size: 3rem;
    margin-bottom: 20px;
    font-family: $font-bold;
}
</style>