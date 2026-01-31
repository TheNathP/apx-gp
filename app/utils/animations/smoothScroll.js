import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default class SmoothScroll {
    constructor() {
        this.lenis = null;
        this.init();
    }

    init() {
        gsap.registerPlugin(ScrollTrigger);

        this.lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: 'vertical',
            gestureOrientation: 'vertical',
            smoothWheel: true,
            wheelMultiplier: 1,
            touchMultiplier: 2,
        });

        this.animation();
    }

    animation() {
        this.lenis.on('scroll', ScrollTrigger.update);

        gsap.ticker.add((time) => {
            this.lenis.raf(time * 1000);
        });

        gsap.ticker.lagSmoothing(0);
    }

    destroy() {
        if (this.lenis) {
            this.lenis.destroy();
            gsap.ticker.remove(this.lenis.raf);
        }
    }
    
    getInstance() {
        return this.lenis;
    }
}