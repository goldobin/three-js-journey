import './style.css'
import * as THREE from 'three'
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js'
import * as dat from 'lil-gui'
import _ from 'lodash-es'

/**
 * Base
 */
// Debug
const gui = new dat.GUI()

// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

const baseColor = '#ff0000'
const intersectedColor = '#843aee'

/**
 * Objects
 */
const object1 = new THREE.Mesh(
    new THREE.SphereGeometry(0.5, 16, 16),
    new THREE.MeshBasicMaterial({color: baseColor})
)
object1.name = 'obj1'
object1.position.x = -2

const object2 = new THREE.Mesh(
    new THREE.SphereGeometry(0.5, 16, 16),
    new THREE.MeshBasicMaterial({color: baseColor})
)
object2.name = 'obj2'

const object3 = new THREE.Mesh(
    new THREE.SphereGeometry(0.5, 16, 16),
    new THREE.MeshBasicMaterial({color: baseColor})
)
object3.name = 'obj3'
object3.position.x = 2

scene.add(object1, object2, object3)

/**
 * Raycaster
 */

const raycaster = new THREE.Raycaster()


/**
 * Helpers
 */

const axesHelper = new THREE.AxesHelper()
scene.add(axesHelper)

const gridHelper = new THREE.GridHelper()
scene.add(gridHelper)


/**
 * Sizes
 */
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

window.addEventListener('resize', () => {
    // Update sizes
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight

    // Update camera
    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()

    // Update renderer
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

/**
 * Mouse
 */
const mouse = new THREE.Vector2()

window.addEventListener('mousemove', evt => {
    const x = evt.clientX / window.innerWidth * 2 - 1
    const y = -(evt.clientY / window.innerHeight * 2 - 1)
    mouse.set(x, y)
    // console.log(mouse)
})

/**
 * Camera
 */
// Base camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.z = 3
scene.add(camera)

// Controls
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))


/**
 * Animate
 */
const clock = new THREE.Clock()

let names = []
const tick = () => {
    const elapsedTime = clock.getElapsedTime()

    // Animate

    object1.position.y = Math.sin(elapsedTime * 0.3) * 1.5
    object2.position.y = Math.sin(elapsedTime * 0.8) * 1.5
    object3.position.y = Math.sin(elapsedTime * 1.4) * 1.5


    const objects = [object1, object2, object3]

    raycaster.setFromCamera(mouse, camera)

    const intersectedObjects = raycaster.intersectObjects(objects)
    const newNames = _.map(intersectedObjects, v => v.object.name)
    if (!_.isEqual(names, newNames)) {
        names = newNames
        console.log(names)
    }

    _.forEach(objects, v => {
        v.material.color.set(baseColor)
    })

    _.forEach(intersectedObjects, v => {
        v.object.material.color.set(intersectedColor)
    })


    // Update controls
    controls.update()


    // Render
    renderer.render(scene, camera)

    // Call tick again on the next frame
    window.requestAnimationFrame(tick)
}

tick()