import './style.css'
import * as THREE from 'three'
import {mergeVertices} from "three/examples/jsm/utils/BufferGeometryUtils";
import webGPUInfo from "three/examples/jsm/renderers/webgpu/WebGPUInfo";

import gsap from 'gsap'

// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

// AxisHelper

const axesHelper = new THREE.AxesHelper()
scene.add(axesHelper)

// Object
const geometry = new THREE.BoxGeometry(1, 1, 1)
const material = new THREE.MeshBasicMaterial({ color: 0xaa00aa })
const mesh = new THREE.Mesh(geometry, material)
scene.add(mesh)

// Sizes
const sizes = {
    width: 800,
    height: 600
}

// Camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height)
// const camera = new THREE.OrthographicCamera()
camera.position.z = 3
scene.add(camera)

// Renderer
const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true
})
renderer.setSize(sizes.width, sizes.height)

// Clock
const clock = new THREE.Clock()

gsap.to(mesh.position, {duration: 1, delay: 1, x: 2})
gsap.to(mesh.position, {duration: 1, delay: 2, x: -2})

// Animation
const tick = () => {

    // Clock
    const delta = clock.getDelta()
    const elapsedTime  = clock.getElapsedTime()

    // Update Objects
    mesh.rotation.y += delta
    mesh.position.y = Math.sin(elapsedTime * 2)
    camera.lookAt(mesh.position)

    // Render
    renderer.render(scene, camera)

    window.requestAnimationFrame(tick)
}

tick()