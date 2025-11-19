console.log(THREE)

const canvas = document.querySelector('.webgl')

const scene = new THREE.Scene()

const geometry = new THREE.BoxGeometry(1, 1, 1)
const material = new THREE.MeshBasicMaterial({color: '#9e0f0f'})
const mesh = new THREE.Mesh(geometry, material)

scene.add(mesh)

const windowSize = {
    width: 800,
    heigth: 600
}

const aspect = windowSize.width / windowSize.heigth
const camera = new THREE.PerspectiveCamera(75, aspect)
scene.add(camera)

camera.position.z = 3
camera.position.x = 2
camera.lookAt(0,0,0)

const renderer = new THREE.WebGLRenderer({canvas})
renderer.setSize(windowSize.width, windowSize.heigth)
renderer.render(scene, camera)