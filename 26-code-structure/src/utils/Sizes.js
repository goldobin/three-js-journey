import EventEmitter from "./EventEmmiter.js";

export default class Sizes extends EventEmitter {
    /**
     *
     * @param {Window} window
     */
    constructor(window) {
        super()
        this.window = window
        window.addEventListener('resize', () => {
            this.trigger('resize')
        })
    }
    
    get width() {
        return this.window.innerWidth
    }
    
    get height() {
        return this.window.innerHeight
    }
    
    get aspectRatio() {
        return this.width / this.height
    }
    
    get pixelRatio() {
        return Math.min(this.window.devicePixelRatio, 2)
    }
}