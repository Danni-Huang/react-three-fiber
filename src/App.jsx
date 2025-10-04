import { useRef, useCallback } from 'react'
import { Canvas } from '@react-three/fiber'
import Scene from './Scene'
import Palette from './components/Palette'
import UIPanel from './components/UIPanel'

export default function App() {
  const canvasRef = useRef()

  const onDrop = useCallback((e) => {
    e.preventDefault()
    const type = e.dataTransfer.getData('application/x-3d-type')
    if (!type) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height

    const evt = new CustomEvent('three-drop', {
      detail: { type, nx: (x * 2 - 1), ny: -(y * 2 - 1) }
    })
    e.currentTarget.dispatchEvent(evt)
  }, [])

  return (
    <div className="app">
      <aside className="side">
        <div className="header">React Three Demo</div>
        <div className="info">
          Drag items from the palette into the 3D view. Select an object to edit its
          color/material. Use the transform gizmo to move/scale/rotate.
        </div>
        <Palette />
        <div style={{ marginTop: 'auto', fontSize: 12, color: '#9aa4b2' }}>
          Built with react-three-fiber, drei, Zustand — mobile friendly
        </div>
      </aside>

      {/* this is the drop target */}
      <div
        className="canvasWrap"
        ref={canvasRef}
        onDragOver={(e) => e.preventDefault()}
        onDrop={onDrop}
      >
        <Canvas
          camera={{ position: [0, 5, 10], fov: 50 }}
          style={{ height: '100%', width: '100%' }}
        >
          <Scene dropTargetRef={canvasRef} />
        </Canvas>
        <UIPanel />
      </div>
    </div>
  )
}
