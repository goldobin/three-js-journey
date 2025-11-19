import './style.css'
import * as THREE from 'three'
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js'
import {FontLoader} from 'three/examples/jsm/loaders/FontLoader.js'
import {TextGeometry} from 'three/examples/jsm/geometries/TextGeometry.js'

import GUI from 'lil-gui'
import Stats from 'stats.js'
import _ from 'lodash-es'


/**
 * Base
 */
const loadingManager = new THREE.LoadingManager(
    () => {
        console.log(`Loaded`)
    },
    v => {
        console.log(`Progress ${v}`)
    })


// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

const axesHelper = new THREE.AxesHelper()
axesHelper.visible = false
const gridHelper = new THREE.GridHelper()
gridHelper.visible = false
scene.add(axesHelper)
scene.add(gridHelper)


/**
 * Textures
 */


/**
 * Materials
 */

const material = new THREE.MeshNormalMaterial({
    //wireframe: true

})


/**
 * Objects
 */

const addTextToScene = (font) => {
    const geometry = new TextGeometry(
        'Zuid-Kennemerland,\nHaarlem', {
            font,
            size: 0.5,
            height: 0.2,
            curveSegments: 6,
            bevelEnabled: true,
            bevelThickness: 0.03,
            bevelSize: 0.02,
            bevelOffset: 0,
            bevelSegments: 3
        })

    geometry.center()

    const text = new THREE.Mesh(
        geometry,
        material
    )

    scene.add(text)
}

/**
 * @param {THREE.Box3} box The string
 * @return {THREE.Vector3}
 */
const randomVector3 = box => {
    const x = _.random(box.min.x, box.max.x, true)
    const y = _.random(box.min.y, box.max.y, true)
    const z = _.random(box.min.z, box.max.z, true)

    return new THREE.Vector3(x, y, z)
}

const randomAngle = () => _.random(-Math.PI, Math.PI, true)

const randomEuler = () => new THREE.Euler(
    randomAngle(),
    randomAngle(),
    randomAngle()
)

const boundingBox = new THREE.Box3(
    new THREE.Vector3(-5, -5, -5),
    new THREE.Vector3(5, 5, 5),
)

console.time('meshes')

const torusGeometry = new THREE.TorusGeometry(0.1, 0.05, 8, 32)
const coneGeometry = new THREE.ConeGeometry(0.05, 0.1)
const boxGeometry =  new THREE.BoxGeometry(0.1, 0.1, 0.1)

const randomGeometry = () => {
    const geometryType = _.random(0, 2)

    return (() => {
        switch (geometryType) {
            case 0:
                return torusGeometry
            case 1:
                return coneGeometry
            default:
                return boxGeometry
        }
    })()
}

const mashes = _.map(_.map(_.range(0, 10299, 1), () => randomVector3(boundingBox)), pos => {

    const mesh = new THREE.Mesh(
        randomGeometry(),
        material
    )

    mesh.position.copy(pos)
    mesh.initialRotation = randomEuler()
    scene.add(mesh)
    return mesh
})

console.timeEnd('meshes')

/**
 * Font
 */

const fontLoader = new FontLoader(loadingManager)
fontLoader.load('fonts/roboto_slab_regular.typeface.json', addTextToScene)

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
 * Camera
 */
// Base camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.x = 1
camera.position.y = 1
camera.position.z = 2
scene.add(camera)

// Controls
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

/**
 * Tweaks
 */
const gui = new GUI()

const helpersGui = gui.addFolder("Helpers")
helpersGui.add(axesHelper, 'visible').name('Axes')
helpersGui.add(gridHelper, 'visible').name('Grid')

/**
 * Stats
 */

const stats = new Stats()
stats.showPanel(0);
document.body.appendChild(stats.dom);

/**
 * Animate
 */
const clock = new THREE.Clock()

const tick = () => {
    stats.begin();

    const elapsedTime = clock.getElapsedTime()

    // Update controls
    controls.update()

    // Rotate

    _.forEach(mashes, m => {
        m.rotation.x = m.initialRotation.x * elapsedTime
        m.rotation.y = m.initialRotation.y * elapsedTime
        m.rotation.z = m.initialRotation.z * elapsedTime

    })

    // Render
    renderer.render(scene, camera)
    stats.end();

    // Call tick again on the next frame
    window.requestAnimationFrame(tick)
}

tick()