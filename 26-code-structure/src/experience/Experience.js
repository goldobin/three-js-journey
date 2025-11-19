import Sizes from "../utils/Sizes";
import Time from "../utils/Time";
import Scene from 'three'

export default class Experience {
    /**
     * @param {Window} window
     * @param {HTMLCanvasElement} canvas
     */
    constructor(window, canvas) {
        
        this.canvas = canvas
        
        this.sizes = new Sizes(window)
        this.time = new Time(window)
        
        this.scene = new Scene()
    }
    
}