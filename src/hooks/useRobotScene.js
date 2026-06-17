import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'

export function useRobotScene() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.outputEncoding = THREE.sRGBEncoding

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100)
    camera.position.set(0, 1.2, 3.5)
    camera.lookAt(0, 1.0, 0)

    const resize = () => {
      const w = canvas.parentElement.clientWidth
      const h = canvas.parentElement.clientHeight
      renderer.setSize(w, h)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    resize()
    window.addEventListener('resize', resize)

    // lights
    scene.add(new THREE.AmbientLight(0xffffff, 1.0))
    const keyLight = new THREE.DirectionalLight(0x00e5c3, 2.0)
    keyLight.position.set(-2, 4, 3)
    scene.add(keyLight)
    const fillLight = new THREE.DirectionalLight(0xa78bfa, 1.5)
    fillLight.position.set(3, 2, 1)
    scene.add(fillLight)

    // particles
    const pGeo = new THREE.BufferGeometry()
    const pCount = 80
    const pPos = new Float32Array(pCount * 3)
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3]     = (Math.random() - 0.5) * 4
      pPos[i * 3 + 1] = Math.random() * 3
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 4
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3))
    const particles = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({ color: 0xa78bfa, size: 0.03, transparent: true, opacity: 0.6 })
    )
    scene.add(particles)

    // load robot
    let mixer = null
    let model = null

    const loader = new GLTFLoader()
    loader.load(
      '/robot_playground.glb',
      (gltf) => {
        model = gltf.scene

        const box = new THREE.Box3().setFromObject(model)
        const center = box.getCenter(new THREE.Vector3())
        const size = box.getSize(new THREE.Vector3())
        const maxDim = Math.max(size.x, size.y, size.z)
        const scale = 3.5 / maxDim
        model.scale.setScalar(scale)
        model.position.x = -center.x * scale - 0.3
        model.position.y = -box.min.y * scale
        model.position.z = -center.z * scale

        scene.add(model)

        if (gltf.animations && gltf.animations.length > 0) {
          mixer = new THREE.AnimationMixer(model)
          const action = mixer.clipAction(gltf.animations[0])
          action.play()
        }
      },
      undefined,
      (error) => console.error('Robot GLB error:', error)
    )

    let t = 0
    let rafId
    const clock = new THREE.Clock()

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      t += 0.016
      const delta = clock.getDelta()
      if (mixer) mixer.update(delta)
      if (model) model.rotation.y += 0.005
      particles.rotation.y += 0.001
      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      renderer.dispose()
    }
  }, [])

  return canvasRef
}