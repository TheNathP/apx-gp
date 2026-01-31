import gsap from 'gsap';

export default class Cursor {
    constructor() {
        this.dot = document.querySelector('[data-cursor-dot]');
        this.outline = document.querySelector('[data-cursor-outline]');
        
        this.hoverTargets = document.querySelectorAll('a, button, input, [data-cursor-hover]');

        if (!this.dot || !this.outline) return;

        this.init();
    }

    init() {
        this.setupgsap();
        this.events();
    }

    setupgsap() {
        this.xDot = gsap.quickTo(this.dot, "x", { duration: 0.1, ease: "power3" });
        this.yDot = gsap.quickTo(this.dot, "y", { duration: 0.1, ease: "power3" });

        this.xOutline = gsap.quickTo(this.outline, "x", { duration: 0.5, ease: "power3" });
        this.yOutline = gsap.quickTo(this.outline, "y", { duration: 0.5, ease: "power3" });
        
        gsap.set([this.dot, this.outline], { opacity: 0 });
    }

    events() {
        window.addEventListener('mousemove', (e) => {
            this.onMouseMove(e);
        });

        this.hoverTargets.forEach((el) => {
            el.addEventListener('mouseenter', () => this.onEnter());
            el.addEventListener('mouseleave', () => this.onLeave());
        });
    }

    onMouseMove(e) {
        if(this.dot.style.opacity === '0') {
             gsap.to([this.dot, this.outline], { opacity: 1, duration: 0.3 });
        }

        this.xDot(e.clientX);
        this.yDot(e.clientY);
        this.xOutline(e.clientX);
        this.yOutline(e.clientY);
    }

    onEnter() {
        this.outline.classList.add('is-hovering');
    }

    onLeave() {
        this.outline.classList.remove('is-hovering');
    }
    
    refresh() {
        this.hoverTargets = document.querySelectorAll('a, button, input, [data-cursor-hover]');
        this.hoverTargets.forEach((el) => {
            el.removeEventListener('mouseenter', () => this.onEnter()); 
            el.removeEventListener('mouseleave', () => this.onLeave());
            
            el.addEventListener('mouseenter', () => this.onEnter());
            el.addEventListener('mouseleave', () => this.onLeave());
        });
    }
}