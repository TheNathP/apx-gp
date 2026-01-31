import gsap from 'gsap';

export default class CalendarAnimation {
    constructor() {
        this.container = document.querySelector('[data-calendar]');
        this.imgFollower = document.querySelector('[data-calendar-img-follower]');
        this.img = this.imgFollower?.querySelector('img');
        this.rows = document.querySelectorAll('[data-calendar-row]');
        
        this.xTo = null;
        this.yTo = null;

        this.ctx = null;
        this.init();
    }

    init() {
        this.ctx = gsap.context(() => {
            this.animation();
        }, this.container);
    }

    animation() {
        this.setupFollower();
        this.addListeners();
    }

    setupFollower() {
        this.xTo = gsap.quickTo(this.imgFollower, "x", { duration: 0.3, ease: "power3.out" });
        this.yTo = gsap.quickTo(this.imgFollower, "y", { duration: 0.3, ease: "power3.out" });
    }

    addListeners() {
        this.moveHandler = (e) => this.onMove(e);
        window.addEventListener('mousemove', this.moveHandler);

        this.rows.forEach(row => {
            row.addEventListener('mouseenter', (e) => this.onEnter(e));
            row.addEventListener('mouseleave', () => this.onLeave());
        });
    }

    onMove(e) {
        this.xTo(e.clientX);
        this.yTo(e.clientY);
    }

    onEnter(e) {
        const target = e.currentTarget;
        const imgSrc = target.dataset.image;

        this.img.src = imgSrc;

        gsap.to(this.imgFollower, {
            autoAlpha: 1,
            scale: 1,
            duration: 0.4,
            ease: 'back.out(1.7)',
            overwrite: 'auto',
        });

        target.classList.add('is-active');
    }

    onLeave() {
        gsap.to(this.imgFollower, {
            autoAlpha: 0,
            scale: 0.8,
            duration: 0.3,
            ease: 'power2.out',
            overwrite: 'auto'
        });

        this.rows.forEach(row => row.classList.remove('is-active'));
    }

    destroy() {
        window.removeEventListener('mousemove', this.moveHandler);
        this.ctx.revert();
    }
}