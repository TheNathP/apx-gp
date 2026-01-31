import gsap from 'gsap';
import RollingTextAnimation from './rollingTextAnimation';

export default class MenuAnimation {
    constructor(element) {
        this.element = element;
        this.col1 = this.element.querySelector('[data-menu-img-col1]');
        this.col2 = this.element.querySelector('[data-menu-img-col2]');
        this.links = this.element.querySelectorAll('[data-menu-link]');
        this.images = this.element.querySelectorAll('[data-menu-img]');
        
        this.textAnimations = [];

        this.ctx = null;
        this.init();
    }

    init() {
        this.ctx = gsap.context(() => {
            this.animation();
        }, this.element);
    }

    animation() {
        this.imagesParallax();
        this.hoverEffects();
    }

    imagesParallax() {
        const xToCol1 = gsap.quickTo(this.col1, "x", { duration: 1, ease: "power2.out" });
        const yToCol1 = gsap.quickTo(this.col1, "y", { duration: 1, ease: "power2.out" });
        const xToCol2 = gsap.quickTo(this.col2, "x", { duration: 1, ease: "power2.out" });
        const yToCol2 = gsap.quickTo(this.col2, "y", { duration: 1, ease: "power2.out" });

        window.addEventListener("mousemove", (e) => {
            const xPos = (e.clientX / window.innerWidth) - 0.5;
            const yPos = (e.clientY / window.innerHeight) - 0.5;

            xToCol1(xPos * -20);
            yToCol1(yPos * -100);
            
            xToCol2(xPos * -20);
            yToCol2(yPos * 100);
        });
    }

    hoverEffects() {
        this.links.forEach(link => {
            const textAnim = new RollingTextAnimation(link, "[data-rolling-text]");
            this.textAnimations.push(textAnim);

            const targetId = link.getAttribute("data-target");
            const targetImage = this.element.querySelector(`#${targetId}`);
            const targetImgTag = targetImage ? targetImage.querySelector('img') : null;

            link.addEventListener("mouseenter", () => {
                this.images.forEach(wrapper => wrapper.classList.remove("active"));
                
                if (targetImage && targetImgTag) {
                    targetImage.classList.add("active");
                    gsap.to(targetImgTag, { scale: 1.1, duration: 0.5 });
                }
            });

            link.addEventListener("mouseleave", () => {
                if (targetImage && targetImgTag) {
                    targetImage.classList.remove("active");
                    gsap.to(targetImgTag, { scale: 1, duration: 0.5 });
                }
            });
        });
    }

    destroy() {
        if (this.ctx) this.ctx.revert();

        this.textAnimations.forEach(instance => instance.destroy());
        this.textAnimations = [];
    }
}