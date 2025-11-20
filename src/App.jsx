import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import "tailwindcss";

function App(){
  return (
  <>
  <Canvas
    camera={{
      position: [3,3,3],
    }}
    style={{ width: '100vw', height: '100vh', position: 'fixed', top: 0, left: 0 }}
  >
    <OrbitControls/>
    <mesh position={[0, 0, 0]}>
      <boxGeometry args={[1, 1, 1]}/>
      <meshNormalMaterial/>
    </mesh>

  </Canvas>
  </>
  )
}

export default App;