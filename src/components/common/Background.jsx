import React, { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, OrbitControls, useTexture } from '@react-three/drei';
import * as THREE from 'three';

const Scene = () => {
  const texture = useTexture('/mr0rk52y.jpg'); 
  texture.mapping = THREE.EquirectangularReflectionMapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.generateMipmaps = false;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;

  return (
    <>
      <Environment map={texture} background />
      <OrbitControls 
        autoRotate 
        autoRotateSpeed={0.5} 
        enableZoom={false} 
        enablePan={true} 
        enableRotate={true} 
      />
    </>
  );
};

const Background = () => {
  const [canRun3D, setCanRun3D] = useState(false);

  useEffect(() => {
    // Check if device is desktop and supports WebGL
    const isDesktop = window.innerWidth > 768;
    if (!isDesktop) return;

    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (gl) {
        setCanRun3D(true);
      }
    } catch {
      setCanRun3D(false);
    }
  }, []);

  // On mobile or if WebGL is unavailable, render an ultra-lightweight ambient background
  // to prevent mobile Safari crashes ("A problem repeatedly occurred") and save battery
  if (!canRun3D) {
    return (
      <div id="bg" style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 50% 25%, rgba(245, 217, 122, 0.07) 0%, rgba(5, 5, 5, 0.98) 75%)'
        }} />
      </div>
    );
  }

  return (
    <div id="bg" style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
      <Canvas 
        camera={{ position: [0, 0, 5] }}
        gl={{ powerPreference: 'low-power', antialias: false }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default Background;
