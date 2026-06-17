import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'

export function useAvatarScene() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    // ── RENDERER ──
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.outputEncoding = THREE.sRGBEncoding
    renderer.shadowMap.enabled = true

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100)
    camera.position.set(0, 0.8, 6.5)
    camera.lookAt(0, 0.3, 0)

    // ── RESIZE ──
    const resize = () => {
      const w = canvas.parentElement.clientWidth
      const h = canvas.parentElement.clientHeight
      renderer.setSize(w, h)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    resize()
    window.addEventListener('resize', resize)

    // ── LIGHTS ──
    scene.add(new THREE.AmbientLight(0xffffff, 1.2))

    const keyLight = new THREE.DirectionalLight(0x00e5c3, 2.5)
    keyLight.position.set(-2, 4, 3)
    scene.add(keyLight)

    const fillLight = new THREE.DirectionalLight(0xa78bfa, 1.5)
    fillLight.position.set(3, 2, 1)
    scene.add(fillLight)

    const rimLight = new THREE.DirectionalLight(0xffffff, 1.0)
    rimLight.position.set(0, 3, -3)
    scene.add(rimLight)

    // ── PARTICLES ──
    const pGeo = new THREE.BufferGeometry()
    const pCount = 120
    const pPos = new Float32Array(pCount * 3)
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3]     = (Math.random() - 0.5) * 5
      pPos[i * 3 + 1] = Math.random() * 4 - 0.5
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 5
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3))
    const particles = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({ color: 0x00e5c3, size: 0.025, transparent: true, opacity: 0.5 })
    )
    scene.add(particles)

    // ── GROUND GLOW ──
    const glowPlane = new THREE.Mesh(
      new THREE.CircleGeometry(1.2, 64),
      new THREE.MeshStandardMaterial({ color: 0x00e5c3, transparent: true, opacity: 0.06 })
    )
    glowPlane.rotation.x = -Math.PI / 2
    glowPlane.position.y = -0.5
    scene.add(glowPlane)

    // ── HOLOGRAPHIC FLOOR RINGS ──
    // all rings sit at y = -0.5 to match her feet
    const ring1 = new THREE.Mesh(
      new THREE.RingGeometry(1.1, 1.18, 64),
      new THREE.MeshBasicMaterial({ color: 0x00e5c3, transparent: true, opacity: 0.6, side: THREE.DoubleSide })
    )
    ring1.rotation.x = -Math.PI / 2
    ring1.position.y = -0.5
    scene.add(ring1)

    const ring2 = new THREE.Mesh(
      new THREE.RingGeometry(0.75, 0.8, 64),
      new THREE.MeshBasicMaterial({ color: 0x00e5c3, transparent: true, opacity: 0.4, side: THREE.DoubleSide })
    )
    ring2.rotation.x = -Math.PI / 2
    ring2.position.y = -0.5
    scene.add(ring2)

    const ring3 = new THREE.Mesh(
      new THREE.RingGeometry(0.4, 0.44, 64),
      new THREE.MeshBasicMaterial({ color: 0x00e5c3, transparent: true, opacity: 0.3, side: THREE.DoubleSide })
    )
    ring3.rotation.x = -Math.PI / 2
    ring3.position.y = -0.5
    scene.add(ring3)

    const ring4 = new THREE.Mesh(
      new THREE.RingGeometry(1.3, 1.35, 32),
      new THREE.MeshBasicMaterial({ color: 0x00e5c3, transparent: true, opacity: 0.2, side: THREE.DoubleSide })
    )
    ring4.rotation.x = -Math.PI / 2
    ring4.position.y = -0.49
    scene.add(ring4)

    // ── BODY AURA SPHERE ──
    const auraSphere = new THREE.Mesh(
      new THREE.SphereGeometry(1.9, 32, 32),
      new THREE.MeshBasicMaterial({
        color: 0x00e5c3,
        transparent: true,
        opacity: 0.04,
        side: THREE.BackSide,
      })
    )
    auraSphere.position.y = 0.1
    scene.add(auraSphere)

    // ── AURA OUTER RING ──
    const auraRingOuter = new THREE.Mesh(
      new THREE.RingGeometry(1.85, 1.95, 128),
      new THREE.MeshBasicMaterial({
        color: 0x00e5c3,
        transparent: true,
        opacity: 0.25,
        side: THREE.DoubleSide,
      })
    )
    auraRingOuter.position.y = 0.1
    scene.add(auraRingOuter)

    // ── AURA MIDDLE RING ──
    const auraRingMid = new THREE.Mesh(
      new THREE.RingGeometry(1.55, 1.62, 128),
      new THREE.MeshBasicMaterial({
        color: 0x00e5c3,
        transparent: true,
        opacity: 0.15,
        side: THREE.DoubleSide,
      })
    )
    auraRingMid.position.y = 0.1
    auraRingMid.rotation.x = Math.PI / 4
    scene.add(auraRingMid)

    // ── AURA INNER RING ──
    const auraRingInner = new THREE.Mesh(
      new THREE.RingGeometry(1.25, 1.3, 128),
      new THREE.MeshBasicMaterial({
        color: 0x00e5c3,
        transparent: true,
        opacity: 0.12,
        side: THREE.DoubleSide,
      })
    )
    auraRingInner.position.y = 0.1
    auraRingInner.rotation.x = -Math.PI / 4
    scene.add(auraRingInner)

    // ── LOAD GLB ──
    let mixer = null
    let model = null
    let feetY = -0.5 // will be updated once model loads

    const loader = new GLTFLoader()
    loader.load(
      '/comfy_pocahontas.glb',
      (gltf) => {
        model = gltf.scene

        const box = new THREE.Box3().setFromObject(model)
        const center = box.getCenter(new THREE.Vector3())
        const size = box.getSize(new THREE.Vector3())
        const maxDim = Math.max(size.x, size.y, size.z)
        const scale = 2.6 / maxDim
        model.scale.setScalar(scale)

        model.position.x = -center.x * scale
        model.position.y = -center.y * scale + 0.5
        model.position.z = -center.z * scale

        // calculate where her feet actually are
        const scaledBox = new THREE.Box3().setFromObject(model)
        feetY = scaledBox.min.y

        // move all floor rings to her feet
        const ringY = feetY - 0.29
        ring1.position.y = ringY
        ring2.position.y = ringY
        ring3.position.y = ringY
        ring4.position.y = ringY + 0.01
        glowPlane.position.y = ringY - 0.01

        scene.add(model)

        if (gltf.animations && gltf.animations.length > 0) {
          mixer = new THREE.AnimationMixer(model)
          const action = mixer.clipAction(gltf.animations[0])
          action.play()
        }
      },
      undefined,
      (error) => console.error('GLB load error:', error)
    )

    // ── MOUSE ROTATION ──
    let targetRotY = 0, curRotY = 0

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      targetRotY = ((e.clientX - rect.left) / rect.width - 0.5) * 0.8
    }
    const onMouseLeave = () => { targetRotY = 0 }

    canvas.addEventListener('mousemove', onMouseMove)
    canvas.addEventListener('mouseleave', onMouseLeave)

    // ── ANIMATION LOOP ──
    let t = 0
    let rafId
    const clock = new THREE.Clock()

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      t += 0.016
      const delta = clock.getDelta()

      if (mixer) mixer.update(delta)

      curRotY += (targetRotY - curRotY) * 0.06
      if (model) {
        model.rotation.y = curRotY
        // very subtle bob so she doesn't float far from the rings
        model.position.y = feetY - 0.3 + Math.sin(t * 0.8) * 0.005
      }

      // spin floor rings
      ring1.rotation.z += 0.003
      ring4.rotation.z -= 0.005
      ring2.rotation.z += 0.002

      // pulse inner floor ring
      ring3.material.opacity = 0.2 + Math.sin(t * 2) * 0.15

      // spin aura rings
      auraRingOuter.rotation.y += 0.004
      auraRingMid.rotation.y   -= 0.003
      auraRingInner.rotation.y += 0.005

      // pulse aura sphere
      auraSphere.material.opacity = 0.03 + Math.sin(t * 1.2) * 0.02

      // spin particles
      particles.rotation.y += 0.0005

      renderer.render(scene, camera)
    }
    animate()

    // ── CLEANUP ──
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('mousemove', onMouseMove)
      canvas.removeEventListener('mouseleave', onMouseLeave)
      renderer.dispose()
    }
  }, [])

  return canvasRef
}