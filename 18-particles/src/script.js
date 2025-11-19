import './style.css'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import * as dat from 'lil-gui'

/**
 * Base
 */
// Debug
const gui = new dat.GUI()

// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

/**
 * Textures
 */
const textureLoader = new THREE.TextureLoader()

/**
 * Particles
 */

const particlesGeometry = new THREE.SphereGeometry()
const particlesMaterial = new THREE.PointsMaterial({
    size: 0.05,
    sizeAttenuation: true,
    map: textureLoader.load('textures/particles/2.png'),
    alphaMap: textureLoader.load('textures/particles/2.png'),
    transparent: true,
    //color: '#a5a0fd',
    //alphaTest: 0.001
    //depthTest: false
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexColors: true
})

const particles = new THREE.Points(
    particlesGeometry,
    particlesMaterial
)

//scene.add(particles)

// Random Particles

const randomParticlesCount = 2500
const randomParticlesRadius = 2
const randomPositions = new Float32Array(randomParticlesCount * 3)

const randomAngle = () => Math.random() * 2 * Math.PI


const pointVector = new THREE.Vector3(1, 0, 0)

for(let i = 0; i < randomParticlesCount; i++) {
    const distance = Math.random() * randomParticlesRadius

    const euler = new THREE.Euler(
        randomAngle(),
        randomAngle(),
        randomAngle(),
    )

    pointVector.set(1, 0, 0)
    pointVector.applyEuler(euler).multiplyScalar(distance)
    randomPositions[3 * i] = pointVector.x
    randomPositions[3 * i + 1] = pointVector.y
    randomPositions[3 * i + 2] = pointVector.z
}

const randomColors = new Float32Array(randomParticlesCount * 3)


for(let i = 0; i < randomParticlesCount * 3; i++) {
    randomColors[i] = Math.random()
}

const randomParticlesGeometry = new THREE.BufferGeometry()
randomParticlesGeometry.setAttribute(
    'position',
    new THREE.BufferAttribute(randomPositions, 3)
)

randomParticlesGeometry.setAttribute(
    'color',
    new THREE.BufferAttribute(randomColors, 3)
)

const randomParticles = new THREE.Points(
    randomParticlesGeometry,
    particlesMaterial
)

scene.add(randomParticles)


/**
 * Sizes
 */
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

window.addEventListener('resize', () =>
{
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

const tick = () =>
{
    const elapsedTime = clock.getElapsedTime()

    // Particles
    //randomParticles.rotation.y = elapsedTime * 0.1

    const positions = randomParticlesGeometry.attributes.position.array

    for (let i = 0; i < randomParticlesCount; i++) {
        const x = positions[3*i]
        positions[3*i + 1] = Math.sin(elapsedTime + x*3)
    }

    randomParticlesGeometry.attributes.position.needsUpdate = true

    // Update controls
    controls.update()


    // Render
    renderer.render(scene, camera)

    // Call tick again on the next frame
    window.requestAnimationFrame(tick)
}

tick()