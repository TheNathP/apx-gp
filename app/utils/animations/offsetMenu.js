import gsap from "gsap";

export default class MenuAnimation {
    constructor() {
        this.menu = document.querySelector('[data-menu]');
        this.navBtn = document.querySelector('[data-open-menu]');
        this.spans = this.navBtn.querySelectorAll('span');
        this.links = document.querySelectorAll('[data-menu-link]');

        this.isActive = false;
        this.init();
    }

    init() {
        this.appearingAnimation();
        this.buttonAnimation();
    }

    appearingAnimation() {
        gsap.set(this.menu, {translateY: '-100%', skewX: 0});

        this.navBtn.addEventListener('click', () => {
            if(!this.isActive) {
                this.isActive = true;
                gsap.to(this.menu, {
                    translateY: 0, 
                    duration: 0.8, 
                    ease: 'power4.out'
                });
                gsap.set(this.spans[0], {left: -32, top: -32});
                gsap.set(this.spans[3], {right: -32, top: -32});
                gsap.to(this.spans[0], {left: '24%', top: '50%', duration: 0.5, ease: 'power4.out'});
                gsap.to(this.spans[1], {x: 32, duration: 0.5, ease: 'power4.out'});
                gsap.to(this.spans[2], {x: -32, duration: 0.5, ease: 'power4.out'});
                gsap.to(this.spans[3], {right: '24%', top: '50%', duration: 0.5, ease: 'power4.out'});
            }else{
                this.isActive = false;
                gsap.to(this.menu, {
                    translateY: '-100%', 
                    duration: 0.8, 
                    ease: 'power4.out'
                });
                gsap.to(this.spans[0], {left: 64, top: 64, duration: 0.5, ease: 'power4.out'});
                gsap.to(this.spans[1], {rotate: 0, duration: 0.5, ease: 'power4.out'});
                gsap.to(this.spans[2], {rotate: 0, duration: 0.5, ease: 'power4.out'});
                gsap.to(this.spans[3], {right: 64, top: 64, duration: 0.5, ease: 'power4.out'});
                
            }
        });

        this.links.forEach(link => {
            link.addEventListener('click', () => {
                gsap.to(this.menu, {translateY: '-100%'});
            });
        });
    }

    buttonAnimation() {
        gsap.set(this.spans[0], {left: -32, top: -32, rotate: 45, transformOrigin: 'center', scaleX: 1});
        gsap.set(this.spans[1], {x: 0, transformOrigin: 'right', scaleX: 1});
        gsap.set(this.spans[2], {x: 0, transformOrigin: 'left', scaleX: 1});
        gsap.set(this.spans[3], {right: -32, top: -32, rotate: -45, transformOrigin: 'center', scaleX: 1});

        this.navBtn.addEventListener('mouseenter', () => {
            gsap.to(this.navBtn, {skewX: -8, duration: 0.3, ease: 'power4.out'});

            if(!this.isActive) {
                gsap.to(this.spans[1], {x: 4, scaleX: 0.7, duration: 0.3, ease: 'power4.out'});
                gsap.to(this.spans[2], {x: -4, scaleX: 0.7, duration: 0.3, ease: 'power4.out'});
            }

            if(this.isActive) {
                return;
            }
        });

        this.navBtn.addEventListener('mouseleave', () => {
            gsap.to(this.navBtn, {skewX: 0, duration: 0.3, ease: 'power4.out'});
            if(!this.isActive) {
                gsap.to(this.spans[1], {x: 0, scaleX: 1, duration: 0.3, ease: 'power4.out'});
                gsap.to(this.spans[2], {x: 0, scaleX: 1, duration: 0.3, ease: 'power4.out'});
            }
        });
    }
}