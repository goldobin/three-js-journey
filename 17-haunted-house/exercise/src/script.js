import './style.css'
import * as THREE from 'three'
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js'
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

// Fog
const fogColor = '#1b3e77'
const fog = new THREE.Fog(fogColor, 2, 12)
scene.fog = fog

/**
 * Textures
 */
const loadManager = new THREE.LoadingManager()
const textureLoader = new THREE.TextureLoader(loadManager)


/**
 * House
 */

const houseGroup = new THREE.Group()
scene.add(houseGroup)

// Walls
const wallHeight = 2.5
const walls = new THREE.Mesh(
    new THREE.BoxGeometry(4, wallHeight, 4),
    new THREE.MeshStandardMaterial({
        map: textureLoader.load('textures/bricks/color.jpg'),
        normalMap: textureLoader.load('textures/bricks/normal.jpg'),
        roughnessMap: textureLoader.load('textures/bricks/roughness.jpg'),
        aoMap: textureLoader.load('textures/bricks/ambientOcclusion.jpg')
    })
)
walls.position.y = wallHeight / 2
walls.receiveShadow = true
walls.castShadow = true
houseGroup.add(walls)

// Roof
const roofHeight = 2
const roof = new THREE.Mesh(
    new THREE.ConeGeometry(3.5, roofHeight, 4),
    new THREE.MeshStandardMaterial({
        color: '#aa0055'
        // map: textureLoader.load('textures/bricks/color.jpg'),
        // normalMap: textureLoader.load('textures/bricks/normal.jpg'),
        // roughnessMap: textureLoader.load('textures/bricks/roughness.jpg'),
        // aoMap: textureLoader.load('textures/bricks/ambientOcclusion.jpg')
    })
)
roof.position.y = wallHeight + roofHeight / 2
roof.rotation.y = Math.PI / 4
houseGroup.add(roof)

// Door
const doorHeight = 2
const door = new THREE.Mesh(
    new THREE.PlaneGeometry(doorHeight, doorHeight, 32, 32),
    new THREE.MeshStandardMaterial({
        transparent: true,
        map: textureLoader.load('textures/door/color.jpg'),
        normalMap: textureLoader.load('textures/door/normal.jpg'),
        roughnessMap: textureLoader.load('textures/door/roughness.jpg'),
        aoMap: textureLoader.load('textures/door/ambientOcclusion.jpg'),
        alphaMap: textureLoader.load('textures/door/alpha.jpg'),
        metalnessMap: textureLoader.load('textures/door/metalness.jpg'),
        displacementMap: textureLoader.load('textures/door/height.jpg'),
        displacementScale: 0.1
    })
)
door.geometry.setAttribute(
    'uv2',
    new THREE.Float32BufferAttribute(door.geometry.attributes.uv.array, 2)
)
door.position.y = doorHeight / 2 - 0.1
door.position.z = 2 - 0.01
door.receiveShadow = true
houseGroup.add(door)

// Bushes

const bushGeometry = new THREE.SphereGeometry(1, 16, 16)
bushGeometry.setAttribute(
    'uv2',
    new THREE.Float32BufferAttribute(bushGeometry.attributes.uv.array, 2)
)

const bushMaterial = new THREE.MeshStandardMaterial({
    color: '#a9c388',
})

const bush01 = new THREE.Mesh(
    bushGeometry,
    bushMaterial
)
bush01.scale.set(0.5, 0.5, 0.5)
bush01.position.set(0.8, 0.2, 2.2)
bush01.receiveShadow = true
bush01.castShadow = true

const bush02 = new THREE.Mesh(
    bushGeometry,
    bushMaterial
)
bush02.scale.set(0.25, 0.25, 0.25)
bush02.position.set(1.4, 0.1, 2.1)
bush02.receiveShadow = true
bush02.castShadow = true


const bush03 = new THREE.Mesh(
    bushGeometry,
    bushMaterial
)
bush03.scale.set(0.4, 0.4, 0.4)
bush03.position.set(-0.8, 0.1, 2.2)
bush03.receiveShadow = true
bush03.castShadow = true


const bush04 = new THREE.Mesh(
    bushGeometry,
    bushMaterial
)
bush04.scale.set(0.15, 0.15, 0.15)
bush04.position.set(-1, 0.05, 2.6)
bush04.receiveShadow = true
bush04.castShadow = true


houseGroup.add(bush01, bush02, bush03, bush04)

// Graves
const gravesGroup = new THREE.Group()
scene.add(gravesGroup)

const graveGeometry = new THREE.BoxGeometry(0.6, 0.8, 0.2)
const graveMaterial = new THREE.MeshStandardMaterial({
    color: "grey"
})

for (let i = 0; i < 75; i++) {
    const angle = Math.random() * 2 * Math.PI
    const distance = 3.5 + Math.random() * 6

    const grave = new THREE.Mesh(
        graveGeometry,
        graveMaterial
    )
    grave.position.x = distance * Math.sin(angle)
    grave.position.z = distance * Math.cos(angle)
    grave.position.y = 0.8 / 2 - 0.1

    grave.rotation.y = Math.random() * 2 * Math.PI
    grave.rotation.x = (Math.random() - 0.5) * Math.PI / 16
    grave.rotation.z = (Math.random() - 0.5) * Math.PI / 16

    grave.castShadow = true
    grave.receiveShadow = true

    gravesGroup.add(grave)
}


// Floor

const grassMaterial = new THREE.MeshStandardMaterial({
    color: '#a9c388',
    map: textureLoader.load('textures/grass/color.jpg'),
    normalMap: textureLoader.load('textures/grass/normal.jpg'),
    roughnessMap: textureLoader.load('textures/grass/roughness.jpg'),
    aoMap: textureLoader.load('textures/grass/ambientOcclusion.jpg')
})

const repeatTextures = (texture) => {
    texture.repeat.set(8, 8)
    texture.wrapS = THREE.RepeatWrapping
    texture.wrapT = THREE.RepeatWrapping

}

repeatTextures(grassMaterial.map)
repeatTextures(grassMaterial.normalMap)
repeatTextures(grassMaterial.roughnessMap)
repeatTextures(grassMaterial.aoMap)


const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 20),
    grassMaterial
)
floor.geometry.setAttribute(
    'uv2',
    new THREE.Float32BufferAttribute(floor.geometry.attributes.uv.array, 2)
)

floor.rotation.x = -Math.PI * 0.5
floor.position.y = 0
floor.receiveShadow = true
scene.add(floor)

/**
 * Lights
 */
// Ambient light
const ambientLight = new THREE.AmbientLight('#b9d5ff', 0.12)
gui.add(ambientLight, 'intensity').min(0).max(1).step(0.001)
scene.add(ambientLight)

// Directional light
const moonLight = new THREE.DirectionalLight('#b9d5ff', 0.2)
moonLight.position.set(4, 5, -2)
moonLight.castShadow = true
gui.add(moonLight, 'intensity').min(0).max(1).step(0.001)
gui.add(moonLight.position, 'x').min(-5).max(5).step(0.001)
gui.add(moonLight.position, 'y').min(-5).max(5).step(0.001)
gui.add(moonLight.position, 'z').min(-5).max(5).step(0.001)
scene.add(moonLight)

// Door Light
const doorLight = new THREE.PointLight('#ff7d46', 1, 7)
doorLight.position.set(0, 2.2, 2.7)
doorLight.castShadow = true
houseGroup.add(doorLight)

/**
 * Ghosts
 */

const ghost01 = new THREE.PointLight('#b590f5', 2, 4)
ghost01.position.set(6, 1, 6)
ghost01.castShadow = true
scene.add(ghost01)

const ghost02 = new THREE.PointLight('#b8fa55', 2, 4)
ghost02.position.set(-6, 1, 6)
ghost02.castShadow = true
scene.add(ghost02)

const ghost03 = new THREE.PointLight('#a9aaff', 2, 4)
ghost03.position.set(-6, 1, -6)
ghost03.castShadow = true
scene.add(ghost02)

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
camera.position.x = 4
camera.position.y = 2
camera.position.z = 5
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
renderer.setClearColor(fogColor)
renderer.shadowMapEnabled = true
renderer.shadowMapType = THREE.PCFShadowMap

/**
 * Animate
 */
const clock = new THREE.Clock()

const tick = () => {
    const elapsedTime = clock.getElapsedTime()

    // Update controls
    controls.update()

    const ghost01Angle = elapsedTime * 0.5
    const ghost01Radius = 4
    ghost01.position.x = Math.cos(ghost01Angle) * ghost01Radius
    ghost01.position.z = Math.sin(ghost01Angle) * ghost01Radius
    ghost01.position.y = Math.sin(elapsedTime * 6)  + 0.5

    const ghost02Angle = -elapsedTime * 0.32
    const ghost02Radius = 5
    ghost02.position.x = Math.cos(ghost02Angle) * ghost02Radius
    ghost02.position.z = Math.sin(ghost02Angle) * ghost02Radius
    ghost02.position.y = Math.sin(elapsedTime * 4) + Math.sin(elapsedTime * 2.5)  + 0.5

    const ghost03Angle = -elapsedTime * 0.18
    const ghost03Radius = 7
    ghost03.position.x = Math.cos(ghost03Angle) * (ghost03Radius + Math.sin(elapsedTime * 0.32))
    ghost03.position.z = Math.sin(ghost03Angle) * (ghost03Radius + Math.sin(elapsedTime * 0.2))
    ghost03.position.y = Math.sin(elapsedTime * 5) + Math.sin(elapsedTime * 2) + 0.5

    // Render
    renderer.render(scene, camera)

    // Call tick again on the next frame
    window.requestAnimationFrame(tick)
}

tick()