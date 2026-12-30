import { fireEvent, render } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import ParticleTextAnimation from '../components/footer/ParticleTextAnimation'

const renderer = vi.hoisted(() => ({
  setPixelRatio: vi.fn(),
  setSize: vi.fn(),
  render: vi.fn(),
  rendererDispose: vi.fn(),
  sceneAdd: vi.fn(),
  geometrySetAttribute: vi.fn(),
  geometryDispose: vi.fn(),
  materialDispose: vi.fn(),
  pointerSet: vi.fn(),
  pointerLerp: vi.fn(),
  pointerCopy: vi.fn(),
}))

vi.mock('three', () => ({
  WebGLRenderer: vi.fn().mockImplementation(() => ({
    setPixelRatio: renderer.setPixelRatio,
    setSize: renderer.setSize,
    render: renderer.render,
    dispose: renderer.rendererDispose,
  })),
  Scene: vi.fn().mockImplementation(() => ({ add: renderer.sceneAdd })),
  OrthographicCamera: vi.fn().mockImplementation(() => ({
    position: { z: 0 },
    updateProjectionMatrix: vi.fn(),
  })),
  Vector2: vi.fn().mockImplementation((x: number, y: number) => ({
    x,
    y,
    set: renderer.pointerSet,
    lerp: renderer.pointerLerp,
    copy: renderer.pointerCopy,
  })),
  Color: vi.fn(),
  BufferGeometry: vi.fn().mockImplementation(() => ({
    setAttribute: renderer.geometrySetAttribute,
    dispose: renderer.geometryDispose,
  })),
  Float32BufferAttribute: vi.fn(),
  ShaderMaterial: vi.fn().mockImplementation(({ uniforms }) => ({
    uniforms,
    dispose: renderer.materialDispose,
  })),
  Points: vi.fn().mockImplementation((geometry, material) => ({ geometry, material })),
}))

const canvasContext = {
  clearRect: vi.fn(),
  fillText: vi.fn(),
  getImageData: vi.fn(() => ({ data: new Uint8ClampedArray(4) })),
} as unknown as CanvasRenderingContext2D

beforeEach(() => {
  vi.clearAllMocks()
})

describe('ParticleTextAnimation', () => {
  it('only registers pointer displacement for fine, hover-capable pointers', () => {
    vi.spyOn(window, 'matchMedia').mockImplementation(
      (query) =>
        ({
          matches: query.includes('(pointer: fine)'),
          media: query,
          onchange: null,
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
          addListener: vi.fn(),
          removeListener: vi.fn(),
          dispatchEvent: vi.fn(),
        }) as MediaQueryList,
    )
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(canvasContext)

    const { container, unmount } = render(<ParticleTextAnimation text="INFORVERSE" />)
    const stage = container.firstElementChild?.parentElement
    expect(stage).not.toBeNull()
    fireEvent(
      stage!,
      new MouseEvent('pointermove', { bubbles: true, clientX: 10, clientY: 20 }),
    )
    expect(renderer.pointerSet).toHaveBeenCalledWith(10, -20)
    fireEvent(stage!, new MouseEvent('pointerleave', { bubbles: true }))
    expect(renderer.pointerSet).toHaveBeenCalledWith(10000, 10000)
    unmount()

    expect(renderer.rendererDispose).toHaveBeenCalledOnce()
    expect(renderer.materialDispose).toHaveBeenCalledOnce()
    expect(renderer.geometryDispose).toHaveBeenCalledTimes(2)
  })

  it('releases the renderer resources when unmounted', () => {
    vi.spyOn(window, 'matchMedia').mockImplementation(
      (query) =>
        ({
          matches: false,
          media: query,
          onchange: null,
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
          addListener: vi.fn(),
          removeListener: vi.fn(),
          dispatchEvent: vi.fn(),
        }) as MediaQueryList,
    )
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(canvasContext)

    const { unmount } = render(<ParticleTextAnimation text="INFORVERSE" />)
    unmount()

    expect(renderer.rendererDispose).toHaveBeenCalled()
    expect(renderer.geometryDispose).toHaveBeenCalled()
    expect(renderer.materialDispose).toHaveBeenCalled()
  })
})
