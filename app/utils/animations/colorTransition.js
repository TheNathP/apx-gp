import gsap from 'gsap';

export default class ColorTransition {
    constructor(scope, options = {}) {
        this.bg = document.querySelector('[data-white-bg]');
        this.logo = document.querySelector('[data-nav-black-logo]');
        this.navButton = document.querySelector('[data-open-menu]');
        this.buttonSpans = this.navButton.querySelectorAll('span');

        this.scope = scope;

        
        this.config = {
            textSelector: '[data-gallery-caption]',
            startColor: '#FFFFFF',
            endColor: '#111111',
            ...options
        };

        this.texts = this.scope.querySelectorAll(this.config.textSelector);
    
        this.init();
    }

    init() {
        gsap.set(this.bg, { opacity: 0 });
        gsap.set(this.logo, { opacity: 0 });
        gsap.set(this.navButton, { borderColor: this.config.startColor });
        gsap.set(this.texts, { color: this.config.startColor });
        gsap.set(this.buttonSpans, { backgroundColor: this.config.startColor });
    }

    getAnimationTimeline() {
        const tl = gsap.timeline();

        tl.to(this.bg, { opacity: 1, ease: "none" })
          .to(this.logo, { opacity: 1, ease: "none" }, '<')
          .to(this.navButton, { borderColor: this.config.endColor }, '<')
          .to(this.buttonSpans, { backgroundColor: this.config.endColor }, '<')
          .to(this.texts, { color: this.config.endColor, ease: "none" }, '<')

        return tl;
    }

    createScrollTrigger(triggerOptions = {}) {
        const tl = this.getAnimationTimeline();
        
        ScrollTrigger.create({
            animation: tl,
            trigger: this.scope,
            start: "top center",
            end: "bottom center",
            scrub: true,
            markers: false,
            ...triggerOptions
        });
    }


}