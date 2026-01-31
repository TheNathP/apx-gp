import gsap from 'gsap';
import Draggable from 'gsap/Draggable';

gsap.registerPlugin(Draggable);

export default class InfiniteDrag {
    constructor(element) {
        this.element = element;
        this.wrapper = this.element.querySelector('[data-carrousel-wrapper]'),
        this.slides = this.element.querySelectorAll('[data-carrousel-slide]'),
        this.images = this.element.querySelectorAll('[data-carrousel-img]'),
        
        this.slideWidth = 0;
        this.totalWidth = 0;
        this.proxy = document.createElement("div");
        this.progress = 0;
        this.wrapWidth = 0;
        
        this.init();
    }

    init() {
        this.calculateDimensions();
        this.createDraggable();
        this.animation();
        
    }

    calculateDimensions() {
        this.slideWidth = this.slides[0].offsetWidth;
        this.totalWidth = this.slideWidth * this.slides.length;
        this.wrapWidth = this.totalWidth;
        
        this.wrap = gsap.utils.wrap(0, this.wrapWidth);
    }

    createDraggable() {
        const self = this;
        
        this.draggable = Draggable.create(this.proxy, {
            type: "x",
            trigger: this.element,
            inertia: true,
            onDrag: function() { self.updateProgress(this.x) },
            onThrowUpdate: function() { self.updateProgress(this.x) },
        })[0];
    }

    updateProgress(x) {
        this.progress = x;
    }

    animation() {
        gsap.ticker.add(this.render.bind(this));
    }

    render() {
        this.progress += 0.5;
        
        const xPos = this.draggable && this.draggable.isDragging 
            ? this.draggable.x 
            : this.progress;

        if (!this.draggable.isDragging) {
             gsap.set(this.proxy, { x: xPos });
        }

        this.slides.forEach((slide, i) => {
            const initialX = i * this.slideWidth;
            
            const x = this.wrap(initialX + xPos) - this.slideWidth; 
            
            const skew = this.draggable.deltaX * 0.2 || 0;
            
            gsap.set(slide, {
                x: x,
                skewX: skew,
                force3D: true
            });
        });
    }

    onResize() {
        this.calculateDimensions();
    }

    destroy() {
        window.removeEventListener('resize', this.onResize.bind(this));
        gsap.ticker.remove(this.render.bind(this));
        if (this.draggable) this.draggable.kill();
    }
}