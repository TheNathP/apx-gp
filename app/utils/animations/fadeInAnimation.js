import gsap from "gsap";

export default class FadeInAnimation {
    constructor(section) {
        this.section = section;
        this.element = this.section.querySelector('[data-fade-in]');

        this.ctx = null;
        this.init();
    }

    init() {
        this.ctx = gsap.context(() => {
            this.animation();
        }, this.section);
    }

    animation() {
        gsap.set(this.element, {opacity:0, x: -120});

        gsap.to(this.element, {
            opacity: 1,
            x: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: this.section,
                start: "60% 80%",
            }
        });
    }

    destroy() {
        this.ctx.revert();
    }
}