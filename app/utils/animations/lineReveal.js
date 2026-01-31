import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default class LineReveal {
    constructor(section) {
        this.lines = section.querySelectorAll('[data-line-reveal]');
        this.init();
    }

    init() {
        this.animation();
    }

    animation() {
        const mainTl = gsap.timeline(
            {
                scrollTrigger: {
                    trigger: this.lines[0],
                    start: "top 80%",
                    end: "bottom 60%",
                },
            }
        );

        this.lines.forEach((line, i)=> {
            const goldBock = line.querySelector('[data-reveal-gold-block]');
            const highlight = line.querySelector('[data-reveal-highlight]');

            this.lineRevealAnimation(mainTl, line, highlight, goldBock, i);
        });
    }

    lineRevealAnimation(tl, line, highlight, goldBock, index) {
        const lineTl = gsap.timeline();

        gsap.set(line, {color: 'transparent'});
        gsap.set(goldBock, {scaleX: 0, transformOrigin: 'left'});
        if (highlight) {
            gsap.set(highlight, {color: 'transparent'});
        }

        lineTl.to(goldBock, {scaleX: 1, duration: 0.5})
              .set([line, highlight], {color: ''})
              .set(goldBock, {transformOrigin: 'right'})
              .to(goldBock, {scaleX: 0, duration: 0.3},'<')

        const position = index === 0 ? 0 : "<0.10";

        tl.add(lineTl, position);
    }
}