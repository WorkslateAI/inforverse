import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import type { MotionPreference, Particle, ParticleFieldState } from './footer-content'

type ParticleTextAnimationProps = {
  text: string
}

const vertexShader = `
  attribute float aRevealOrder;
  attribute float aOpacity;
  attribute float aSize;
  attribute float aDisplacement;
  uniform float uReveal;
  uniform vec2 uPointer;
  uniform float uPointerEnabled;
  varying float vOpacity;

  void main() {
    vec3 displaced = position;
    vec2 delta = position.xy - uPointer;
    float distanceToPointer = length(delta);
    float influence = max(0.0, 1.0 - distanceToPointer / 145.0) * uPointerEnabled * aDisplacement;
    vec2 direction = normalize(delta + vec2(0.0001));
    displaced.xy += direction * influence * 8.0;

    float reveal = smoothstep(aRevealOrder - 0.055, aRevealOrder + 0.055, uReveal);
    vOpacity = reveal * aOpacity;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
    gl_PointSize = aSize;
  }
`

const fragmentShader = `
  uniform vec3 uColor;
  varying float vOpacity;

  void main() {
    vec2 point = gl_PointCoord - vec2(0.5);
    if (length(point) > 0.5) discard;
    gl_FragColor = vec4(uColor, vOpacity);
  }
`

export default function ParticleTextAnimation({ text }: ParticleTextAnimationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const stage = canvas?.parentElement
    if (!canvas || !stage) return

    let renderer: THREE.WebGLRenderer | null = null
    let scene: THREE.Scene | null = null
    let camera: THREE.OrthographicCamera | null = null
    let material: THREE.ShaderMaterial | null = null
    let pointCloud: THREE.Points | null = null
    let frame = 0
    let elapsed = 0
    let previousTime = 0
    let disposed = false
    const targetPointer = new THREE.Vector2(10000, 10000)
    const currentPointer = new THREE.Vector2(10000, 10000)
    const motionPreference: MotionPreference = {
      reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      pointerCapability: window.matchMedia('(hover: hover) and (pointer: fine)').matches,
      visibility: false,
    }
    const transitionTo = (nextState: ParticleFieldState) => {
      canvas.dataset.rendererState = nextState
    }
    if (motionPreference.reducedMotion) {
      transitionTo('static')
      return
    }
    const finePointer = motionPreference.pointerCapability

    const createGeometry = (width: number, height: number) => {
      const sampleCanvas = document.createElement('canvas')
      sampleCanvas.width = Math.max(1, Math.floor(width))
      sampleCanvas.height = Math.max(1, Math.floor(height))
      const context = sampleCanvas.getContext('2d')
      if (!context) throw new Error('Canvas 2D context is unavailable for footer particle sampling.')

      context.clearRect(0, 0, sampleCanvas.width, sampleCanvas.height)
      const fontSize = Math.max(20, height * 0.88)
      context.font = `900 ${fontSize}px Arial, sans-serif`
      context.textAlign = 'center'
      context.textBaseline = 'middle'
      context.fillStyle = '#fff'
      context.fillText(text, width / 2, height / 2, width * 0.99)

      const pixels = context.getImageData(0, 0, sampleCanvas.width, sampleCanvas.height).data
      const step = window.innerWidth < 560 ? 5 : 4
      const positions: number[] = []
      const revealOrders: number[] = []
      const opacities: number[] = []
      const sizes: number[] = []
      const displacements: number[] = []

      for (let y = 0; y < sampleCanvas.height; y += step) {
        for (let x = 0; x < sampleCanvas.width; x += step) {
          if (pixels[(y * sampleCanvas.width + x) * 4 + 3] < 96) continue
          const particle: Particle = {
            basePosition: [x - width / 2, height / 2 - y, 0],
            revealOrder: x / Math.max(1, width),
            opacity: 0.84,
            size: 2.2,
            displacement: 1,
          }
          positions.push(...particle.basePosition)
          revealOrders.push(particle.revealOrder)
          opacities.push(particle.opacity)
          sizes.push(particle.size)
          displacements.push(particle.displacement)
        }
      }

      const nextGeometry = new THREE.BufferGeometry()
      nextGeometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
      nextGeometry.setAttribute('aRevealOrder', new THREE.Float32BufferAttribute(revealOrders, 1))
      nextGeometry.setAttribute('aOpacity', new THREE.Float32BufferAttribute(opacities, 1))
      nextGeometry.setAttribute('aSize', new THREE.Float32BufferAttribute(sizes, 1))
      nextGeometry.setAttribute('aDisplacement', new THREE.Float32BufferAttribute(displacements, 1))
      return nextGeometry
    }

    const resize = () => {
      if (!renderer || !camera || !pointCloud) return
      const rect = stage.getBoundingClientRect()
      const width = Math.max(1, rect.width)
      const height = Math.max(1, rect.height)
      renderer.setSize(width, height, false)
      camera.left = -width / 2
      camera.right = width / 2
      camera.top = height / 2
      camera.bottom = -height / 2
      camera.updateProjectionMatrix()
      const nextGeometry = createGeometry(width, height)
      pointCloud.geometry.dispose()
      pointCloud.geometry = nextGeometry
    }

    const onPointerMove = (event: PointerEvent) => {
      if (!motionPreference.pointerCapability) return
      const rect = stage.getBoundingClientRect()
      targetPointer.set(event.clientX - rect.left - rect.width / 2, rect.height / 2 - event.clientY + rect.top)
    }

    const onPointerLeave = () => targetPointer.set(10000, 10000)

    const animate = (time: number) => {
      if (disposed || !motionPreference.visibility || !renderer || !material || !scene || !camera) return
      if (previousTime) elapsed += Math.min(time - previousTime, 50)
      previousTime = time
      material.uniforms.uReveal.value = Math.min(elapsed / 1800, 1)
      currentPointer.lerp(targetPointer, 0.075)
      material.uniforms.uPointer.value.copy(currentPointer)
      renderer.render(scene, camera)
      frame = requestAnimationFrame(animate)
    }

    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'low-power',
      })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
      scene = new THREE.Scene()
      camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10)
      camera.position.z = 1
      material = new THREE.ShaderMaterial({
        uniforms: {
          uReveal: { value: 0 },
          uPointer: { value: currentPointer },
          uPointerEnabled: { value: finePointer ? 1 : 0 },
          uColor: { value: new THREE.Color('#056f9f') },
        },
        vertexShader,
        fragmentShader,
        transparent: true,
        depthWrite: false,
      })
      pointCloud = new THREE.Points(createGeometry(1, 1), material)
      scene.add(pointCloud)
      resize()
    } catch (error) {
      transitionTo('fallback')
      pointCloud?.geometry.dispose()
      material?.dispose()
      renderer?.dispose?.()
      console.warn('Footer WebGL particles are unavailable; keeping the static wordmark.', error)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        motionPreference.visibility = entries.some((entry) => entry.isIntersecting)
        if (motionPreference.visibility && !frame) {
          transitionTo('active')
          previousTime = 0
          frame = requestAnimationFrame(animate)
        } else if (!motionPreference.visibility) {
          transitionTo('paused')
          if (frame) {
            cancelAnimationFrame(frame)
            frame = 0
            previousTime = 0
          }
        }
      },
      { threshold: 0.05 },
    )
    observer.observe(stage)

    const resizeObserver =
      typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(resize)
    resizeObserver?.observe(stage)
    if (!resizeObserver) window.addEventListener('resize', resize)
    if (finePointer) {
      stage.addEventListener('pointermove', onPointerMove)
      stage.addEventListener('pointerleave', onPointerLeave)
    }

    return () => {
      disposed = true
      transitionTo('disposed')
      cancelAnimationFrame(frame)
      observer.disconnect()
      resizeObserver?.disconnect()
      if (!resizeObserver) window.removeEventListener('resize', resize)
      stage.removeEventListener('pointermove', onPointerMove)
      stage.removeEventListener('pointerleave', onPointerLeave)
      pointCloud?.geometry.dispose()
      material?.dispose()
      renderer?.dispose()
    }
  }, [text])

  return (
    <canvas
      className="footer-particle-canvas"
      data-renderer-state="loading"
      ref={canvasRef}
      aria-hidden="true"
    />
  )
}
