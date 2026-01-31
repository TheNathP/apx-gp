import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default class PinText {
    constructor(section) {
        this.section = section;
        this.container = this.section.querySelector('.pin-text')
        this.textRows = this.section.querySelectorAll(".pin-text-row");
        this.title = this.section.querySelector('[data-animated-title]')

        this.texts = this.section.querySelectorAll('[data-appear-text]');
        this.firstAppear = this.section.querySelectorAll('[data-appear-first]');
        this.secondAppear = this.section.querySelectorAll('[data-appear-second]');
        this.thirdAppear = this.section.querySelectorAll('[data-appear-third]');
        this.fourthAppear = this.section.querySelectorAll('[data-appear-fourth]');
        this.rowAppear = this.section.querySelectorAll('[data-appear-row]');

        this.appears = {
            first: this.firstAppear,
            second: this.secondAppear,
            third: this.thirdAppear,
            fourth: this.fourthAppear,
            row: this.rowAppear,
        };


        this.ctx = null;
        this.init()
    }

    init() {
        this.ctx = gsap.context(() => {
            this.animate(this.section, this.container, this.textRows, this.texts, this.appears, this.title);
        }, this.section);
    }

    animate(section, container, rows, texts, appears, title) {

        gsap.set(title, { opacity: 0 });
        gsap.set(texts, { opacity: 0 });
        gsap.set(this.rowAppear, { opacity: 0 });

        const tlIntro = gsap.timeline({
            scrollTrigger: {
                trigger: section,
                start: "top 40%",
                end: "50% 50%", 
                scrub: true,
            },
        });

        tlIntro.set(appears.first[1], {opacity: 1 }, 0.33)
               .set(appears.first[0], {opacity: 1 }, 0.66)
               .set(appears.first[2], {opacity: 1 }, 1)


        const tlAnim = gsap.timeline({
            scrollTrigger: {
                trigger: section,
                start: "top top",
                end: "bottom+=1000 top", 
                scrub: true,
                pin: true,
            },
        });

        tlAnim.to(rows[2], { xPercent: 25, ease: "expo.out", delay: 0.1 })
              .to(rows[3], { xPercent: 12.5, ease: "expo.out" }, "<")
              .set(appears.second, { opacity: 1 }, 0.11)
              .set(appears.third, { opacity: 1 }, 0.14)
              .set(appears.fourth, { opacity: 1 }, 0.17)
              .to(container, { scale: 1.5, rotate: "-15deg", ease: "expo.out"})
              .set(appears.row[2], { opacity: 1, xPercent: 12.5 }, 0.60)
              .set(appears.row[1], { opacity: 1, xPercent: 12.5 }, 0.65)
              .set(appears.row[0], { opacity: 1 }, 0.70)
              .set(appears.row[3], { opacity: 1 }, 0.75)
              .to(rows[0], { xPercent: 15, ease: "expo.out" })
              .to(rows[1], { xPercent: 35.5, ease: "expo.out" }, "<")
              .to(rows[2], { xPercent: 37.5, ease: "expo.out" }, "<")
              .to(rows[3], { xPercent: 25, ease: "expo.out" }, "<")
              .to(rows[4], { xPercent: 20, ease: "expo.out" }, "<")
              .to(rows[5], { xPercent: 40, ease: "expo.out" }, "<")
              .to(rows[6], { xPercent: 18, ease: "expo.out" }, "<")
              .to(container, { scale: 5, opacity: 0, ease: "expo.out"})
              .to(title, { opacity: 1, ease: "power4.out"}, "-=0.3")
              

        const mainTl = gsap.timeline();

        mainTl.add(tlIntro)
              .add(tlAnim,)
    }

    destroy() {
        this.ctx.revert();
    }
}