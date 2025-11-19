import './style.css'
import * as THREE from 'three'

import {OrbitControls} from "three/examples/jsm/controls/OrbitControls";


/**
 * Base
 */
// Canvas
const canvas = document.querySelector('canvas.webgl')

/**
 * Cursor
 */


// const cameraProps = {
//     radius: 4,
//     position: new THREE.Vector3()
//
// }
//
// canvas.addEventListener('mousemove', (ev) => {
//     const cursor = {
//         x: ev.clientX / canvas.clientHeight - 0.5,
//         y: ev.clientY / canvas.clientWidth - 0.5
//     }
//
//     cameraProps.position.x = cameraProps.radius * Math.sin(cursor.x * Math.PI * 2)
//     cameraProps.position.z = cameraProps.radius * Math.cos(cursor.x * Math.PI * 2)
//     cameraProps.position.y = -3.5 * cursor.y
// })
//
//
// canvas.addEventListener('wheel', (ev) => {
//     const coefficient =  0.01
//     cameraProps.radius += (ev.deltaY + ev.deltaX) * coefficient
//
//     if (cameraProps.radius < 2) {
//         cameraProps.radius = 2
//     }
// });


// Sizes
const sizes = {
    width: 800,
    height: 600
}

// Scene
const scene = new THREE.Scene()


const axesHelper = new THREE.AxesHelper()
scene.add(axesHelper)

const gridHelper = new THREE.GridHelper()
scene.add(gridHelper)

// Object
const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(1, 1, 1, 5, 5, 5),
    new THREE.MeshBasicMaterial({color: 0xff0000})
)
scene.add(mesh)

// Camera
const camera = new THREE.PerspectiveCamera(60, sizes.width / sizes.height, 0.1, 100)
// const aspectRatio = sizes.width / sizes.height
// const camera = new THREE.OrthographicCamera(
//     -1 * aspectRatio,
//     aspectRatio,
//     1,
//     -1
// )
// camera.position.x = 2
// camera.position.y = 2
camera.position.z = 3
camera.lookAt(mesh.position)
scene.add(camera)


const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true


// Renderer
const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true
})
renderer.setSize(sizes.width, sizes.height)

// Animate
const clock = new THREE.Clock()


const tick = () => {
    const elapsedTime = clock.getElapsedTime()

    // Update objects
    // mesh.rotation.y = elapsedTime;
    // camera.position.x =  cursor.x * 3.5
    // camera.position.y =-1 * cursor.y * 3.5
    //camera.position.z += (wheel.deltaY + wheel.deltaX) * 0.1

    // camera.position.x = cameraProps.position.x
    // camera.position.y = cameraProps.position.y
    // camera.position.z = cameraProps.position.z
    // camera.lookAt(mesh.position)

    // Render
    renderer.render(scene, camera)
    controls.update()

    // Call tick again on the next frame
    window.requestAnimationFrame(tick)
}

tick()