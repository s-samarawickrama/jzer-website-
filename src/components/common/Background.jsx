import React, { useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

// Inline 96x48 equirectangular poster (~2KB) so the 3D Environment is populated immediately on first paint
const INSTANT_PANORAMA_URI =
  'data:image/jpeg;base64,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';

function configureEquirectTexture(tex) {
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

function createWarmBackdropTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#070604';
  ctx.fillRect(0, 0, 128, 64);

  const g1 = ctx.createRadialGradient(42, 26, 2, 42, 26, 48);
  g1.addColorStop(0, 'rgba(195, 145, 55, 0.55)');
  g1.addColorStop(0.55, 'rgba(92, 66, 22, 0.25)');
  g1.addColorStop(1, 'rgba(5, 5, 5, 0)');
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, 128, 64);

  const g2 = ctx.createRadialGradient(96, 36, 2, 96, 36, 44);
  g2.addColorStop(0, 'rgba(170, 125, 45, 0.45)');
  g2.addColorStop(1, 'rgba(5, 5, 5, 0)');
  ctx.fillStyle = g2;
  ctx.fillRect(0, 0, 128, 64);

  return configureEquirectTexture(new THREE.CanvasTexture(canvas));
}

const isMobileDevice = typeof window !== 'undefined' && window.innerWidth <= 768;

const Scene = () => {
  const [isMobile, setIsMobile] = useState(isMobileDevice);
  const [initialTex] = useState(createWarmBackdropTexture);
  const [texture, setTexture] = useState(initialTex);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Load inline instant panorama (~1ms) immediately so there is no blank suspense gap on refresh
  useEffect(() => {
    let active = true;
    const loader = new THREE.TextureLoader();
    loader.load(INSTANT_PANORAMA_URI, (instantTex) => {
      if (!active) {
        instantTex.dispose();
        return;
      }
      configureEquirectTexture(instantTex);
      setTexture((prev) => {
        if (prev === initialTex) {
          return instantTex;
        }
        instantTex.dispose();
        return prev;
      });
    });
    return () => {
      active = false;
    };
  }, [initialTex]);

  // Preload & upgrade to the full viewport-matched panorama asynchronously without unmounting the scene
  useEffect(() => {
    let active = true;
    const targetUrl = isMobile ? '/mr0rk52y-mobile.jpg' : '/mr0rk52y-desktop.jpg';
    const loader = new THREE.TextureLoader();

    loader.load(targetUrl, (hiResTex) => {
      if (!active) {
        hiResTex.dispose();
        return;
      }
      configureEquirectTexture(hiResTex);
      setTexture((prev) => {
        if (prev && prev !== initialTex && prev !== hiResTex) {
          prev.dispose();
        }
        return hiResTex;
      });
    });

    return () => {
      active = false;
    };
  }, [isMobile, initialTex]);

  return (
    <>
      <Environment map={texture} background />
      <OrbitControls
        autoRotate
        autoRotateSpeed={0.5}
        enableZoom={false}
        enablePan={!isMobile}
        enableRotate={!isMobile}
      />
    </>
  );
};

const Background = () => {
  return (
    <div id="bg" style={{ position: 'fixed', inset: 0, zIndex: 0 }}>
      <Canvas camera={{ position: [0, 0, 5] }}>
        <Scene />
      </Canvas>
    </div>
  );
};

export default Background;
