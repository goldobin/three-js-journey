import './style.css'
import * as THREE from 'three'
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js'
import {GUI} from 'lil-gui'
import {Color, Mesh} from "three";
import {mergeBufferGeometries} from "three/examples/jsm/utils/BufferGeometryUtils";

/**
 * Base
 */
// Debug
const gui = new GUI()

// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

/**
 * Galaxy
 */


class GalaxyGenerator {

    /**
     *
     * @param {Object} params
     */
    constructor(params = {}) {
        this.params = {
            count: 10000,
            size: 0.02,
            radius: 6,
            branches: 6,
            spin: 1,
            randomness: 0.8,
            randomnessPower: 3,
            insideColor: new THREE.Color('#ff0062'),
            outsideColor: new THREE.Color('#ffae00')
        }
        Object.assign(this.params, params)

        this.geometry = null
        this.material = null
        this.points = null
    }

    /**
     * @returns GalaxyGenerator
     */
    generate() {
        this.geometry = new THREE.BufferGeometry()
        const positions = new Float32Array(this.params.count * 3)
        const colors = new Float32Array(this.params.count * 3)

        const angle = 2 * Math.PI / this.params.branches


        for (let i = 0; i < this.params.count; i++) {

            // Position
            const branch = i % this.params.branches
            const branchAngle = branch * angle
            const radius = Math.random() * this.params.radius
            const spinAngle = radius * this.params.spin

            const offset = 3 * i

            const randX = Math.pow(Math.random(), this.params.randomnessPower) * this.params.randomness * (Math.random() < 0.5 ? -1 : 1)
            const randY = Math.pow(Math.random(), this.params.randomnessPower) * this.params.randomness * (Math.random() < 0.5 ? -1 : 1)
            const randZ = Math.pow(Math.random(), this.params.randomnessPower) * this.params.randomness * (Math.random() < 0.5 ? -1 : 1)


            positions[offset + 0] = Math.cos(branchAngle + spinAngle) * radius + randX
            positions[offset + 1] = randY
            positions[offset + 2] = Math.sin(branchAngle + spinAngle) * radius + randZ

            const resultColor = this.params.insideColor.clone()
            resultColor.lerp(this.params.outsideColor, radius/this.params.radius)

            // Color
            colors[offset + 0] = resultColor.r
            colors[offset + 1] = resultColor.g
            colors[offset + 2] = resultColor.b
        }

        this.geometry.setAttribute(
            'position',
            new THREE.BufferAttribute(
                positions,
                3
            )
        )

        this.geometry.setAttribute(
            'color',
            new THREE.BufferAttribute(
                colors,
                3
            )
        )

        this.material = new THREE.PointsMaterial({
            color: 0xffffff,
            size: this.params.size,
            sizeAttenuation: true,
            blending: THREE.AdditiveBlending,
            vertexColors: true
        })

        this.points = new THREE.Points(
            this.geometry,
            this.material
        )
    }

    dispose() {
        if (this.geometry != null) {
            this.geometry.dispose()
            this.geometry = null
        }

        if (this.material != null) {
            this.material.dispose()
            this.material = null
        }
    }
}


const galaxyGenerator = new GalaxyGenerator()

const generateGalaxy = () => {
    galaxyGenerator.dispose()
    scene.remove(galaxyGenerator.points)

    galaxyGenerator.generate()
    scene.add(galaxyGenerator.points)
}

generateGalaxy()

gui
    .add(galaxyGenerator.params, 'count')
    .min(100)
    .max(Math.pow(10, 5))
    .step(100)
    .onChange(generateGalaxy)

gui
    .add(galaxyGenerator.params, 'size')
    .min(0.001)
    .max(0.1)
    .step(0.001)
    .onChange(generateGalaxy)

gui
    .add(galaxyGenerator.params, 'radius')
    .min(1)
    .max(12)
    .step(0.01)
    .onChange(generateGalaxy)


gui
    .add(galaxyGenerator.params, 'branches')
    .min(1)
    .max(18)
    .step(1)
    .onChange(generateGalaxy)

gui
    .add(galaxyGenerator.params, 'spin')
    .min(-5)
    .max(5)
    .step(0.1)
    .onChange(generateGalaxy)

gui
    .add(galaxyGenerator.params, 'randomness')
    .min(0)
    .max(1)
    .step(0.01)
    .onChange(generateGalaxy)

gui
    .add(galaxyGenerator.params, 'randomnessPower')
    .min(0)
    .max(12)
    .step(0.1)
    .onChange(generateGalaxy)

gui
    .addColor(galaxyGenerator.params, 'insideColor')
    .onChange(generateGalaxy)

gui
    .addColor(galaxyGenerator.params, 'outsideColor')
    .onChange(generateGalaxy)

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
camera.position.x = 3
camera.position.y = 3
camera.position.z = 3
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