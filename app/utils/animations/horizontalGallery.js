// utils/animations/HorizontalScroll.js
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ColorTransition from './colorTransition';

gsap.registerPlugin(ScrollTrigger);

export default class HorizontalGallery {
    constructor() {
        this.gallery = document.querySelector('[data-horizontal-gallery]');
        
        if (!this.gallery) return;

        this.wrapper = this.gallery.querySelector('[data-horizontal-wrapper]');
        this.track = this.gallery.querySelector('[data-horizontal-track]');
        this.images = this.gallery.querySelectorAll('[data-gallery-img]');
        
        this.colorTransition = new ColorTransition(this.gallery, {
            textSelector: '[data-gallery-caption]',
            startColor: '#FFFFFF',
            endColor: '#111111'
        });

        this.ctx = null;
        this.init();
    }

    init() {
        this.ctx = gsap.context(() => {
            this.animation();
        }, this.gallery);
    }

    animation() {
        const getScrollAmount = () => {
            let trackWidth = this.track.offsetWidth;
            return -(trackWidth - window.innerWidth);
        };

        gsap.from(this.wrapper, {
            x: "50vw",
            ease: "none",
            scrollTrigger: {
                trigger: this.gallery,
                start: "top bottom",
                end: "bottom bottom",
                scrub: 1,
                markers: false,
            }
        });

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: this.gallery,
                pin: true,
                start: "top top",
                end: () => `+=${this.track.offsetWidth - window.innerWidth - (window.innerWidth * 0.25)}`,
                scrub: 1,
                invalidateOnRefresh: true,
            }
        });

        tl.to(this.track, { x: getScrollAmount, ease: "none" });

        tl.add(this.colorTransition.getAnimationTimeline(), '<');

        this.images.forEach((img) => {
            this.imageParallax(img, tl);
        });
    }

    imageParallax(img, tl) {
        gsap.to(img, {
            xPercent: 20,
            ease: "none",
            scrollTrigger: {
                trigger: img.closest('[data-horizontal-track-item]'),
                containerAnimation: tl,
                start: "left right",
                end: "right left",
                scrub: true,
            }
        });
    }

    destroy() {
        if (this.ctx) this.ctx.revert();
    }
}