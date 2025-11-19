import './style.css'
import * as THREE from 'three'
import GUI from 'lil-gui'
import _ from 'lodash-es'

import { gsap as GSAP } from 'gsap'

/**
 * Debug
 */
const gui = new GUI()

/**
 * Base
 */
// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

const textureLoader = new THREE.TextureLoader()
/**
 * Test cube
 */
// const cube = new THREE.Mesh(
//     new THREE.BoxGeometry(1, 1, 1),
//     new THREE.MeshBasicMaterial({ color: '#ff0000' })
// )
// scene.add(cube)

const parameters = {
    materialColor: '#4297cd'
}

const gradientTexture = textureLoader.load('textures/gradients/5.jpg')
gradientTexture.magFilter = THREE.NearestFilter

const meshMaterial = new THREE.MeshToonMaterial({
    color: parameters.materialColor,
    gradientMap: gradientTexture,
})


gui
.addColor(parameters, 'materialColor').onChange((v) => {
    meshMaterial.color.set(v)
})

const objectsDistance = 4.0

const mesh01 = new THREE.Mesh(
    new THREE.TorusGeometry(1, 0.4, 16, 60),
    meshMaterial
)

const mesh02 = new THREE.Mesh(
    new THREE.ConeGeometry(1, 2, 64),
    meshMaterial
)


const mesh03 = new THREE.Mesh(
    new THREE.TorusKnotGeometry(0.8, 0.35, 100, 32),
    meshMaterial
)

mesh01.position.y = -objectsDistance * 0
mesh01.position.x = 2
mesh02.position.y = -objectsDistance * 1
mesh02.position.x = -2
mesh03.position.y = -objectsDistance * 2
mesh03.position.x = 2

const meshes = [ mesh01, mesh02, mesh03 ]

_.forEach(meshes, m => scene.add(m))

const directionalLight = new THREE.DirectionalLight('#ffffff', 1)
directionalLight.position.set(1, 1, 0)

scene.add(directionalLight)

/**
 * Particles
 */

const particleCount = 2000
const particlePositions = new Float32Array(particleCount * 3)

_.times(particleCount, i => {
    const offset = i * 3
    const sceneHeight = objectsDistance * 6
    particlePositions[ offset ] = (Math.random() - 0.5) * 34
    particlePositions[ offset + 1 ] = (Math.random() - 0.5) * sceneHeight - objectsDistance
    particlePositions[ offset + 2 ] = -Math.random() * 20 + 2
})

const particlesGeometry = new THREE.BufferGeometry()
particlesGeometry.setAttribute(
    'position',
    new THREE.BufferAttribute(
        particlePositions,
        3)
)

const particles = new THREE.Points(
    particlesGeometry,
    new THREE.PointsMaterial({
        size: 0.1,
        sizeAttenuation: true
    })
)

scene.add(particles)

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
const cameraGroup = new THREE.Group()
scene.add(cameraGroup)

// Base camera
const camera = new THREE.PerspectiveCamera(35, sizes.width / sizes.height, 0.1, 100)
camera.position.z = 6

cameraGroup.add(camera)

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true,
    alpha: true
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

/**
 * Scroll
 */

let scrollY = window.scrollY
let currentSection = 0

window.addEventListener('scroll', () => {
    scrollY = window.scrollY

    const newSection = Math.round(scrollY / window.innerHeight)

    if (currentSection !== newSection) {
        currentSection = newSection

        GSAP.to(
            meshes[newSection].rotation,
            {
                duration: 1.5,
                ease: 'power2.inOut',
                x: '+=6',
                y: '+=3',
                z: '+=5'
            }
        )

    }
})

/**
 * Mouse
 */

const mouse = new THREE.Vector2()

window.addEventListener('mousemove', evt => {
    mouse.set(
        evt.clientX / window.innerWidth - 0.5,
        -(evt.clientY / window.innerHeight - 0.5)
    )
    //console.log(mouse)
})

/**
 * Animate
 */
const clock = new THREE.Clock()
let previousTime = 0

const tick = () => {
    const elapsedTime = clock.getElapsedTime()
    const timeDelta = elapsedTime - previousTime
    previousTime = elapsedTime

    // Animate meshes
    _.forEach(meshes, m => {
        m.rotation.x += timeDelta * 0.1
        m.rotation.y += timeDelta * 0.05
    })

    // Animate camera
    const parallaxX = mouse.x
    const parallaxY = mouse.y
    cameraGroup.position.x += (parallaxX - cameraGroup.position.x) * timeDelta * 2
    cameraGroup.position.y += (parallaxY - cameraGroup.position.y) * timeDelta * 2

    camera.position.y = -scrollY / window.innerHeight * objectsDistance

    //camera.position.y = parallaxY

    // Render
    renderer.render(scene, camera)

    // Call tick again on the next frame
    window.requestAnimationFrame(tick)
}

tick()