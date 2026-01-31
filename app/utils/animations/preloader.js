import gsap from "gsap";

export default class PreloaderAnimation {
    constructor() {
        this.body = document.querySelector('body');
        this.loader = document.querySelector('[data-loader]');
        this.squares = this.loader.querySelectorAll('[data-loader-squares]');
        this.lines = this.loader.querySelectorAll('[data-loader-line]');
        this.video = document.querySelector('[data-hero-video]');
        this.logo = this.loader.querySelector('[data-loader-logo]');
        this.init();
    }

    init() {
        this.animation();
    }

    animation() {
        gsap.set(this.body, {overflow: 'hidden'});
        gsap.set(this.squares, {scaleX: 0});
        gsap.set(this.lines, {scaleX: 0});

        const tl = gsap.timeline();

        tl.to(this.squares, {
            scaleX: 1,
            stagger: 0.01,
            ease: 'power4.inOut',
            duration: 0.3,
            delay: 0.8,
        })
        .to(this.lines, {
            scaleX: 1,
            ease: 'power4.inOut',
            duration: 0.8,
        }, '-=0.3s')
        .to(this.loader, {
            scale: 125,
            translateX: '-170%',
            duration: 2,
            ease: 'power1.inOut', 
        }, '+=0.6s')
        .to(this.loader, {
            rotate: 45,
            duration: 1,
            ease: 'power1.inOut',
        }, '<')
        .to(this.logo, {
            opacity: 0,
            duration: 1,
            ease: 'power1.inOut',
        }, '<')
        .to(this.loader, {
            opacity: 0,
            duration: 1,
            ease: 'power1.inOut',
            onComplete: () => {
                this.loader.remove();  
            }
        })
        .call(() => {
            window.scrollTo(0, 0);

            this.video.muted = true; 
            this.video.currentTime = 0;
            this.video.play();

        }, null, '-=1.0')
        .set(this.body, {
            overflow: 'visible',
        })

    
    }
}