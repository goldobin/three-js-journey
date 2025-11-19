import './style.css'
import * as THREE from 'three'
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js'
import matrix3Node from "three/examples/jsm/renderers/nodes/inputs/Matrix3Node";

import * as _ from 'lodash'
import Stats from 'stats.js'
import GUI from 'lil-gui'


const stats = new Stats()
//stats.showPanel( 1 ); // 0: fps, 1: ms, 2: mb, 3+: custom
stats.showPanel(0);
//stats.showPanel(2);
document.body.appendChild(stats.dom);

/**
 * Textures
 */

const textureFileNames = {
    'alpha': 'door/alpha.jpg',
    'ao': 'door/ambientOcclusion.jpg',
    'color': 'door/color.jpg',
    'height': 'door/height.jpg',
    'metalness': 'door/metalness.jpg',
    'normal': 'door/normal.jpg',
    'roughness': 'door/roughness.jpg',
    'matcap': 'matcaps/7.png',
    'gradient': 'gradients/3.jpg',
    'envmap': 'environmentMaps/0/nx.jpg'
}

const loadingManager = new THREE.LoadingManager()
loadingManager.onProgress = (fileName, loaded, total) => console.log(`[${loaded}/${total}] ${fileName}`)
loadingManager.onLoad = () => {
    console.log("All loaded.")
}

const textureLoader = new THREE.TextureLoader(loadingManager)

const textures = _.mapValues(textureFileNames, v => {
    return textureLoader.load(`textures/${v}`)
})

const cubeTextureLoader = new THREE.CubeTextureLoader(loadingManager)
const envTextureFileNames = _.map(['px', 'nx', 'py', 'ny', 'pz', 'nz'], v => {
    return `/textures/environmentMaps/3/${v}.jpg`
})

const envCubeTexture = cubeTextureLoader.load(envTextureFileNames)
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

// Objects
// const material = new THREE.MeshBasicMaterial({
//     map: textures.color,
//     //color: 'rgb(110,158,15)',
//     wireframe: false,
//     transparent: true,
//     //opacity: 0.5,
//     alphaMap: textures.alpha,
//     side: THREE.DoubleSide
// })

// const material = new THREE.MeshNormalMaterial({
//     flatShading: true
// })

// const material = new THREE.MeshMatcapMaterial({
//     matcap: textures.matcap
// })

// const material = new THREE.MeshDepthMaterial({
//     map: textures.color,
//     alphaMap: textures.alpha,
// })

//const material = new THREE.MeshLambertMaterial()

// const material = new THREE.MeshPhongMaterial()
// material.shininess = 100
// material.specular.set("#0375a6")


// textures.gradient.minFilter = THREE.NearestFilter
// textures.gradient.magFilter = THREE.NearestFilter
// const material = new THREE.MeshToonMaterial({
//     gradientMap: textures.gradient
// })

const material = new THREE.MeshStandardMaterial({
    // metalness: 0.45,
    // roughness: 0.65,
    map: textures.color,
    metalnessMap: textures.metalness,
    alphaMap: textures.alpha,
    roughnessMap: textures.roughness,
    transparent: true,
    aoMap: textures.ao,
    displacementMap: textures.height,
    displacementScale: 0.05,
    normalMap: textures.normal,
    envMap: envCubeTexture,
    side: THREE.DoubleSide,
})

// const material = new THREE.MeshStandardMaterial({
//     metalness: 0.7,
//     roughness: 0.2,
//     envMap: envCubeTexture
// })

const sphere = new THREE.Mesh(
    new THREE.SphereGeometry(0.5, 2 * 32, 2 * 32),
    material
)
sphere.position.x = -1.5
sphere.geometry.setAttribute(
    'uv2',
    new THREE.BufferAttribute(
        sphere.geometry.attributes.uv.array,
        2
    ))

const plane = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1, 100, 100),
    material
)
plane.geometry.setAttribute(
    'uv2',
    new THREE.BufferAttribute(
        plane.geometry.attributes.uv.array,
        2
    ))

const torus = new THREE.Mesh(
    new THREE.TorusGeometry(0.3, 0.2, 16, 32),
    material
)
torus.position.x = 1.5

scene.add(sphere, plane, torus)


/**
 * Lights
 */

const ambientLight = new THREE.AmbientLight(0xffffff, 0.5)
scene.add(ambientLight)

const pointLight = new THREE.PointLight(0xffffff, 0.5)
pointLight.position.set(2, 3, 4)
scene.add(pointLight)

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

const gui = new GUI()
gui
    .add(material, 'metalness')
    .min(0)
    .max(1)
    .step(0.01)

gui
    .add(material, 'roughness')
    .min(0)
    .max(1)
    .step(0.01)

gui
    .add(material, 'aoMapIntensity')
    .min(0)
    .max(2)
    .step(0.01)

gui
    .add(material, 'displacementScale')
    .min(-1)
    .max(1)
    .step(0.001)

gui
    .add(material, 'envMapIntensity')
    .min(-1)
    .max(10)
    .step(0.001)

gui
    .add(material.normalScale, 'x')
    .min(-1)
    .max(1)
    .step(0.001)

gui
    .add(material.normalScale, 'y')
    .min(-1)
    .max(1)
    .step(0.001)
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

const tick = () => {
    stats.begin();

    const elapsedTime = clock.getElapsedTime()

    const figures = [torus, plane, sphere]
    figures.forEach((e) => {
        e.rotation.y = 0.1 * elapsedTime
        e.rotation.x = -0.2 * elapsedTime
    })


    // Update controls
    controls.update()

    // Render
    renderer.render(scene, camera)

    stats.end();

    // Call tick again on the next frame
    window.requestAnimationFrame(tick)

}

tick()