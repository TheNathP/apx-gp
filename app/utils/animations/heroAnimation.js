import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default class HeroAnimation {
    constructor(element) {
        this.heroContainer = element
        this.videoContainer = this.heroContainer.querySelector('[data-hero-video-container]')
        this.video = this.videoContainer.querySelector('[data-hero-video]');
        this.videoFilter = this.videoContainer.querySelector('[data-hero-video-filter]');

        this.ctx = null;
        this.init()
    }

    init() {
        this.ctx = gsap.context(() => {
            this.pinedVideoAnimation();
        }, this.heroContainer);
    }

    pinedVideoAnimation() {
        gsap.set(this.videoFilter, {opacity: 0});
        
        gsap.to(this.heroContainer, {
            scrollTrigger: {
                trigger: this.heroContainer,
                start: "top top",
                end: "bottom top",
                scrub: true,
                pin: true,
                markers: false,
            },
        });
        
        const st = {
            trigger: this.videoContainer,
            start: "top top",
            end: "bottom top",
            scrub: true,
        };

        const tl = gsap.timeline({
            scrollTrigger: st,
        });

        tl.to(this.videoContainer, { scale: 0.4, borderRadius: 16 })
          .to(this.video, { scale: 1.7 }, '<')
          .to(this.videoFilter, { opacity: 0.33 }, '<');
    }

    destroy() {
        this.ctx.revert();
    }
}