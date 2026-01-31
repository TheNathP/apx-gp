import gsap from "gsap";

export default class MarqueeAnimation {
    constructor(element, direction = 'left', duration) {
        this.element = element;
        this.direction = direction;
        this.duration = duration;

        this.ctx = null;
        this.init();
    }

    init() {
        this.ctx = gsap.context(() => {
            this.animation();
        }, this.element);
    }

    animation() {
        const initialX = this.direction === 'left' ? 0 : -50;
        const targetX = this.direction === 'left' ? -50 : 0;

        gsap.set(this.element, { xPercent: initialX });

        gsap.to(this.element, { 
            xPercent: targetX, 
            duration: this.duration, 
            ease: "none", 
            repeat: -1 
        });
    }

    destroy() {
        if (this.ctx) this.ctx.revert();
    }
}