import React, { useEffect, useRef } from 'react'
import { useThree, useFrame } from '@react-three/fiber'
import { OrbitControls, TransformControls, Grid } from '@react-three/drei'
import { useStore } from './store'
import * as THREE from 'three'

function DroppablePlane({ onDropPointRef }) {
  const ref = useRef()
  const { scene } = useThree()

  useEffect(() => {
    const geom = new THREE.PlaneGeometry(100, 100)
    const mat = new THREE.MeshBasicMaterial({ visible: false })
    ref.current = new THREE.Mesh(geom, mat)
    ref.current.rotation.x = -Math.PI / 2
    scene.add(ref.current)
    if (onDropPointRef) onDropPointRef.current = ref.current
    return () => {
      scene.remove(ref.current)
      geom.dispose()
      mat.dispose()
    }
  }, [scene])

  return null
}

export default function Scene({ dropTargetRef }) {
  const objects = useStore(state => state.objects)
  const addObject = useStore(state => state.addObject)
  const updateObject = useStore(state => state.updateObject)
  const selectedId = useStore(state => state.selectedId)
  const select = useStore(state => state.select)
  const removeObject = useStore(state => state.removeObject)

  const dropPlaneRef = useRef()
  const { gl, camera } = useThree()
  const raycaster = new THREE.Raycaster()
  const mouse = new THREE.Vector2()

  useEffect(() => {
    if (!dropTargetRef?.current) return
    const el = dropTargetRef.current

    const onDrop = (e) => {
      const { type, nx, ny } = e.detail
      mouse.set(nx, ny)
      raycaster.setFromCamera(mouse, camera)
      const intersects = raycaster.intersectObject(dropPlaneRef.current)
      const pos = intersects.length ? intersects[0].point : new THREE.Vector3(0, 0.5, 0)
      const id = Math.random().toString(36).slice(2, 9)
      addObject({
        id,
        type,
        position: [pos.x, pos.y + 0.5, pos.z],
        rotation: [0, 0, 0],
        scale: [1, 1, 1],
        color: '#ff6b6b',
        material: 'standard'
      })
    }

    el.addEventListener('three-drop', onDrop)
    return () => el.removeEventListener('three-drop', onDrop)
  }, [dropTargetRef, camera, addObject])

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 10, 7]} intensity={0.8} castShadow />
      <Grid args={[100, 100]} sectionColor={[0.15, 0.2, 0.25]} />
      <OrbitControls makeDefault enablePan enableZoom enableRotate />
      <DroppablePlane onDropPointRef={dropPlaneRef} />

      {objects.map(obj => (
        <SceneObject
          key={obj.id}
          obj={obj}
          selected={obj.id === selectedId}
          onSelect={() => select(obj.id)}
          onUpdate={(patch) => updateObject(obj.id, patch)}
          onRemove={() => removeObject(obj.id)}
        />
      ))}
    </>
  )
}

function SceneObject({ obj, selected, onSelect, onUpdate, onRemove }) {
  const ref = useRef()
  const transform = useRef()
  const { gl } = useThree()

  useEffect(() => {
    if (selected && transform.current) {
      transform.current.attach(ref.current)
    }
  }, [selected])

  const geometry =
    obj.type === 'sphere'
      ? <sphereGeometry args={[0.6, 32, 32]} />
      : <boxGeometry args={[1, 1, 1]} />

  return (
    <group position={obj.position} rotation={obj.rotation} scale={obj.scale}>
      <mesh
        ref={ref}
        castShadow
        receiveShadow
        onClick={(e) => { e.stopPropagation(); onSelect() }}
      >
        {geometry}
        <meshStandardMaterial
          color={obj.color}
          metalness={obj.material === 'standard' ? 0.2 : 0}
          roughness={0.5}
        />
      </mesh>
      {selected && (
        <TransformControls ref={transform} mode="translate" domElement={gl.domElement} />
      )}
    </group>
  )
}
