import EventEmitter from "./EventEmmiter.js";

export default class Time extends EventEmitter {
    /**
     *
     * @param {Window} window
     */
    constructor(window) {
        super()
        
        
        this.window = window
        this.start = Date.now()
        this.current = this.start
        this.elapsed = 1/60
        this.delta = this.elapsed
    
        this.window.requestAnimationFrame(() => {
            this.tick()
        })
    }
    
    get deltaSeconds() {
        return this.delta / 1000
    }
    
    tick() {
        const now =  Date.now()
        this.delta = now - this.current
        this.elapsed = now - this.start
        this.current = now
        
        this.trigger('tick')
        
        this.window.requestAnimationFrame(() => {
            this.tick()
        })
    }
}