import gsap from 'gsap';
import SplitText from 'gsap/src/SplitText';

export default class RollingTextAnimation {
    constructor(element) {
        this.element = element;
        this.primary = this.element.querySelector("[data-rolling-text-primary]");
        this.clone = this.element.querySelector("[data-rolling-text-clone]");

        this.ctx = null;
        this.init();
    }

    init() {
        this.ctx = gsap.context(() => {
            this.animation();
        }, this.element);
    }

    animation() {
        this.splitPrimary = new SplitText(this.primary, { type: "chars" });
        this.splitClone = new SplitText(this.clone, { type: "chars" });

        this.tl = gsap.timeline({ paused: true });

        this.tl.to([this.splitPrimary.chars, this.splitClone.chars], {
            yPercent: -100,
            duration: 0.4,
            stagger: 0.02,
            ease: "power2.inOut"
        });

        this.element.addEventListener("mouseenter", () => this.tl.play());
        this.element.addEventListener("mouseleave", () => this.tl.reverse());
    }

    destroy() {
        this.element.removeEventListener("mouseenter", () => this.tl.play());
        this.element.removeEventListener("mouseleave", () => this.tl.reverse());
        if (this.ctx) this.ctx.revert();
    }
}