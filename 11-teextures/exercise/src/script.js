import './style.css'
import * as THREE from 'three'
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js'

import GUI from 'lil-gui'

/**
 * Textures
 */

const loadingManager = new THREE.LoadingManager()
loadingManager.onStart = (v) => {
    console.log(`Started ${v}`)
}

loadingManager.onLoad = (v) => {
    console.log(`Loaded`)
}

loadingManager.onProgress = (v) => {
    console.log(`Progress ${v}`)
}


const textureLoader = new THREE.TextureLoader(loadingManager)

const textureFiles = [
    'alpha',
    'ambientOcclusion',
    'color',
    'metalness',
    'normal',
    'roughness'
]

const textures = (() => {
    const result = {}

    textureFiles.forEach(key => {
        const filename =`/textures/door/${key}.jpg`
        result[key] = textureLoader.load(filename)
    })

    return result
})()

// textures.color.repeat.x = 2
// textures.color.repeat.y = 3
// textures.color.wrapS = THREE.RepeatWrapping
// textures.color.wrapT = THREE.RepeatWrapping
// textures.color.offset.x = -0.25
textures.color.rotation = Math.PI / 3
textures.color.center.x = 0.5
textures.color.center.y = 0.5


/**
 * Base
 */
// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

const axesHelper = new THREE.AxesHelper()
const gridHelper = new THREE.GridHelper()
scene.add(axesHelper)
scene.add(gridHelper)

/**
 * Object
 */
const geometry = new THREE.BoxGeometry(1, 1, 1)
const material = new THREE.MeshBasicMaterial({
    map: textures.color,
    alphaMap: textures['alpha'],
    aoMap: textures['ambientOcclusion']
})
const mesh = new THREE.Mesh(geometry, material)
scene.add(mesh)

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
camera.position.z = 1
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
 * Tweaks
 */

const gui = new GUI()

gui.add(material.map, "rotation").min(0).max(Math.PI * 2)
gui.add(mesh.position, "y").min(-3).max(3)



const minFilterOptions = {
    'Nearest': THREE.NearestFilter,
    'Nearest Mipmap Nearest': THREE.NearestMipmapNearestFilter,
    'Nearest Mipmap Linear': THREE.NearestMipmapLinearFilter,
    'Linear': THREE.LinearFilter,
    'Linear Mipmap Nearest': THREE.LinearMipmapNearestFilter,
    'Linear Mipmap Linear': THREE.LinearMipmapLinearFilter,
}

const magFilterOptions = {
    'Nearest': THREE.NearestFilter,
    'Linear': THREE.LinearFilter,
}


gui
    .add(material.map, 'minFilter')
    .options(minFilterOptions)
    .onChange(() => material.map.needsUpdate = true)

gui
    .add(material.map, 'magFilter')
    .options(magFilterOptions)
    .onChange(() => material.map.needsUpdate = true)

const textures2 = {
    'Door': textures.color,
    'Checker 8x8': textureLoader.load('textures/checkerboard-8x8.png'),
    'Checker 1024x1024': textureLoader.load('textures/checkerboard-1024x1024.png')
}

const currentTexture = {
    texture: 'Door'
}

gui.add(currentTexture, 'texture').options([
    'Door',
    'Checker 8x8',
    'Checker 1024x1024'
]).onChange((v) => {
    material.map = textures2[v]
})

/**
 * Animate
 */
const clock = new THREE.Clock()

const tick = () => {
    const elapsedTime = clock.getElapsedTime()

    // Update controls
    controls.update()

    // Render
    renderer.render(scene, camera)

    // Call tick again on the next frame
    window.requestAnimationFrame(tick)
}

tick()