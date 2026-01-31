import gsap from 'gsap';

export const wipeTransition = {
  name: 'wipe',
  mode: 'out-in',
  css: false,     

  onLeave(el, done) {
    const overlay = document.querySelector('.transition-overlay');

    const tl = gsap.timeline({
      onComplete: done 
    });

    tl.set(overlay, { 
      transformOrigin: 'left',
      scaleX: 0 
    })
    .to(overlay, {
      scaleX: 1,
      duration: 0.8,
      ease: 'power4.inOut' 
    })
    .to(el, {
      opacity: 0,
      duration: 0.2
    }, "-=0.4");
  },

  onEnter(el, done) {
    const overlay = document.querySelector('.transition-overlay');

    const tl = gsap.timeline({
      onComplete: done
    });

    gsap.set(el, { opacity: 1 });

    tl.set(overlay, { 
      transformOrigin: 'right',
      scaleX: 1 
    })
    .to(overlay, {
      scaleX: 0,
      duration: 0.8,
      ease: 'power4.inOut',
      delay: 0.1 
    });
  }
};