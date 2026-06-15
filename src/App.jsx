import React, { useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { Physics } from '@react-three/rapier';
import { Environment, Lightformer, Sparkles, useProgress } from '@react-three/drei';
import Badge from './Badge';

function LoadingTracker() {
  const { progress } = useProgress();
  
  useEffect(() => {
    // Dispatch progress to the global window object for main.js to pick up
    window.dispatchEvent(new CustomEvent('3d-progress', { detail: progress }));
  }, [progress]);

  return null;
}

export default function App() {
  return (
    <Canvas 
      camera={{ position: [0, 0, 13], fov: 25 }}
      dpr={[1, 2]}
    >
      <LoadingTracker />
      
      {/* Minimalist ambient particles (Darker for Light Mode) */}
      <Sparkles count={50} scale={20} size={2} speed={0.1} opacity={0.3} color="#090909" />
      <Sparkles count={30} scale={15} size={3} speed={0.2} opacity={0.2} color="#341c09" />
      <ambientLight intensity={0.5} />
      <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
      <Physics interpolate gravity={[0, -40, 0]} timeStep={1 / 60}>
        <Badge />
      </Physics>
      <Environment blur={0.75}>
        <Lightformer intensity={2} color="white" position={[0, -1, 5]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
        <Lightformer intensity={3} color="white" position={[-1, -1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
        <Lightformer intensity={3} color="white" position={[1, 1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
        <Lightformer intensity={10} color="white" position={[-10, 0, 14]} rotation={[0, Math.PI / 2, Math.PI / 3]} scale={[100, 10, 1]} />
      </Environment>
    </Canvas>
  );
}
