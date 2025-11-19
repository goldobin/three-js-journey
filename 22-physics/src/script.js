import './style.css'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import * as dat from 'lil-gui'
import * as CANNON from 'cannon-es'
import Stats from "three/examples/jsm/libs/stats.module";

const stats = new Stats()
const objectCountPanel = new Stats.Panel("Objects", '#0f0', '#020')

stats.addPanel(objectCountPanel)

document.body.appendChild(stats.dom)


/**
 * Debug
 */
const gui = new dat.GUI()
const debugObject = {
    createSpheres: () => {

        for (let i = 0; i < 100; i++) {
            createSphere(Math.random() * 0.5 + 0.1, {
                x: (Math.random() - 0.5) * 4,
                y: Math.random() * 4 + 5,
                z: (Math.random() - 0.5) * 4,
            })

        }

    },
    createBoxes: () => {

        for (let i = 0; i < 100; i++) {
            createBox({
                x: Math.random() * 0.3 + 0.1,
                y: Math.random() * 0.3 + 0.1,
                z: Math.random() * 0.3 + 0.1
            }, {
                x: (Math.random() - 0.5) * 4,
                y: Math.random() * 4 + 7,
                z: (Math.random() - 0.5) * 4,
            })

        }

    },
    reset: () => {
        console.log('rest')
        for (const ctrl of objectControllers) {
            ctrl.dispose()
        }

        while (objectControllers.length > 0) {
            objectControllers.pop()
        }
    }
}
gui.add(debugObject, 'createSpheres')
gui.add(debugObject, 'createBoxes')
gui.add(debugObject, 'reset')

/**
 * Base
 */
// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

/**
 * Sounds
 */
const hitSound = new Audio('sounds/hit.mp3')

const playSound = (evt) => {
    const impactVelocity = evt.contact.getImpactVelocityAlongNormal()
    if (impactVelocity > 2.5) {
        let volume = impactVelocity / 15

        if (volume > 1.0) {
            volume = 1.0
        }

        hitSound.volume = volume
        hitSound.currentTime = 0
        hitSound.play()
    }
}

/**
 * Textures
 */
const textureLoader = new THREE.TextureLoader()
const cubeTextureLoader = new THREE.CubeTextureLoader()

const environmentMapTexture = cubeTextureLoader.load([
    '/textures/environmentMaps/0/px.png',
    '/textures/environmentMaps/0/nx.png',
    '/textures/environmentMaps/0/py.png',
    '/textures/environmentMaps/0/ny.png',
    '/textures/environmentMaps/0/pz.png',
    '/textures/environmentMaps/0/nz.png'
])

/**
 * Physics
 */


const world = new CANNON.World()
world.broadphase = new CANNON.SAPBroadphase(world)
world.allowSleep = true
world.gravity.set(0, -9.82, 0)

const concreteMaterial = new CANNON.Material('concrete')
const plasticMaterial = new CANNON.Material('plasticMaterial')

const concretePlasticContactMaterial = new CANNON.ContactMaterial(
    concreteMaterial,
    plasticMaterial,
    {
        friction: 0.1,
        restitution: 0.7
    }
)
const plasticPlasticContactMaterial = new CANNON.ContactMaterial(
    plasticMaterial,
    plasticMaterial,
    {
        friction: 0.03,
        restitution: 1.0
    }
)


world.addContactMaterial(concretePlasticContactMaterial)
world.addContactMaterial(plasticPlasticContactMaterial)


const floorShape = new CANNON.Plane()
const floorBody = new CANNON.Body({
    mass: 0,
    shape: floorShape,
    material: concreteMaterial
})

floorBody.quaternion.setFromAxisAngle(new CANNON.Vec3(-1, 0, 0), Math.PI * 0.5)
world.addBody(floorBody)

/**
 * Floor
 */
const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 10),
    new THREE.MeshStandardMaterial({
        color: '#777777',
        metalness: 0.3,
        roughness: 0.4,
        envMap: environmentMapTexture,
        envMapIntensity: 0.5
    })
)
floor.receiveShadow = true
floor.rotation.x = -Math.PI * 0.5
scene.add(floor)

/**
 * Lights
 */
const ambientLight = new THREE.AmbientLight(0xffffff, 0.7)
scene.add(ambientLight)

const directionalLight = new THREE.DirectionalLight(0xffffff, 0.2)
directionalLight.castShadow = true
directionalLight.shadow.mapSize.set(1024, 1024)
directionalLight.shadow.camera.far = 15
directionalLight.shadow.camera.left = -7
directionalLight.shadow.camera.top = 7
directionalLight.shadow.camera.right = 7
directionalLight.shadow.camera.bottom = -7
directionalLight.position.set(5, 5, 5)
scene.add(directionalLight)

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
camera.position.set(-3, 3, 3)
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
renderer.shadowMap.enabled = true
renderer.shadowMap.type = THREE.PCFSoftShadowMap
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

/**
 * Utils
 */
const objectControllers = []


const material = new THREE.MeshStandardMaterial({
    metalness: 0.3,
    roughtness: 0.4,
    envMap: environmentMapTexture,
})

const sphereGeometry = new THREE.SphereGeometry(1, 20, 20)

/**
 *
 * @param { number } radius
 * @param { THREE.Vector3 } position
 */
const createSphere = (radius, position) => {
    const mesh = new THREE.Mesh(
        sphereGeometry,
        material
    )
    mesh.castShadow = true
    mesh.position.copy(position)
    mesh.scale.setScalar(radius)
    scene.add(mesh)

    const body = new CANNON.Body({
        mass: 1,
        position: new CANNON.Vec3().copy(position),
        shape: new CANNON.Sphere(radius),
        material: plasticMaterial
    })
    body.addEventListener('collide', playSound)

    world.addBody(body)

    objectControllers.push({
        update: () => {
            mesh.position.copy(body.position)
            mesh.quaternion.copy(body.quaternion)
        },
        dispose: () => {
            body.removeEventListener(playSound)
            world.removeBody(body)
            scene.remove(mesh)
        }
    })
}

const boxGeometry = new THREE.BoxGeometry(1, 1, 1)

/**
 *
 * @param { THREE.Vector3 } halfExtents
 * @param { THREE.Vector3 } position
 */
const createBox = (halfExtents, position) => {
    const mesh = new THREE.Mesh(
        boxGeometry,
        material
    )
    mesh.castShadow = true
    mesh.position.copy(position)
    mesh.scale.copy(halfExtents).multiplyScalar(2)
    scene.add(mesh)

    const body = new CANNON.Body({
        mass: 2,
        position: new CANNON.Vec3().copy(position),
        shape: new CANNON.Box(new CANNON.Vec3().copy(halfExtents)),
        material: plasticMaterial
    })

    body.addEventListener('collide', playSound)

    world.addBody(body)

    objectControllers.push({
        update: () => {
            mesh.position.copy(body.position)
            mesh.quaternion.copy(body.quaternion)
        },
        dispose: () => {
            body.removeEventListener(playSound)
            world.removeBody(body)
            scene.remove(mesh)
        }
    })
}


createSphere(0.5, new THREE.Vector3(0, 7, 0))
createBox(new THREE.Vector3(0.25, 0.25, 0.25), new THREE.Vector3(0, 9, 0))
// createSphere(0.5, new THREE.Vector3(3,3,0))
// createSphere(0.5, new THREE.Vector3(0,3,3))
// createSphere(0.5, new THREE.Vector3(3,4,3))

// createSphere(0.5, new THREE.Vector3(-3,3,-3))
// createSphere(0.5, new THREE.Vector3(3,3,-3))
// createSphere(0.5, new THREE.Vector3(-3,2,3))
// createSphere(0.5, new THREE.Vector3(-3,4,0))
// createSphere(0.5, new THREE.Vector3(0,6,-3))
//
// createSphere(0.5, new THREE.Vector3(0.5,4,0.5))
// createSphere(0.5, new THREE.Vector3(-0.5,5,-0.5))
// createSphere(0.5, new THREE.Vector3(-0.5,6,0.5))
// createSphere(0.5, new THREE.Vector3(0.5,7,0.5))

/**
 * Animate
 */
const clock = new THREE.Clock()
let previousElapsedTime = 0


const tick = () => {
    stats.begin()

    const elapsedTime = clock.getElapsedTime()
    const timeDelta = elapsedTime - previousElapsedTime
    previousElapsedTime = elapsedTime
    //console.log(timeDelta)

    // Update physics
    world.step(1 / 60, timeDelta, 3)

    //console.log(sphereBody.position)

    floor.quaternion.copy(floorBody.quaternion)
    for (const ctrl of objectControllers) {
        ctrl.update()
    }

    // Update controls
    controls.update()

    objectCountPanel.update(objectControllers.length)
    // Render
    renderer.render(scene, camera)

    stats.end()
    // Call tick again on the next frame
    window.requestAnimationFrame(tick)
}

tick()