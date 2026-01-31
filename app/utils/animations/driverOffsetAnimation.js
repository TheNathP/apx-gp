import gsap from "gsap";

export default class DriverOffsetAnimation {
    constructor(section) {
        this.section = section;
        this.rightDriver = section.querySelector('[data-driver-right]');
        this.leftDriver = section.querySelector('[data-driver-left]');

        this.ctx = null;
        this.init();
    }

    init() {
        this.ctx = gsap.context(() => {
            this.animation();
        }, this.section);
    }

    animation() {
        gsap.set(this.rightDriver, {xPercent: 75});
        gsap.set(this.leftDriver, {xPercent: -75});

        gsap.to([this.rightDriver, this.leftDriver], {
            xPercent: 0,
            ease: "none",
            scrollTrigger: {
                trigger: this.section,
                start: "top bottom",
                end: "bottom bottom",
                scrub: true,
            }
        });
    }

    destroy() {
        if (this.ctx) this.ctx.revert();
    }
}