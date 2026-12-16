import React, { useEffect, useRef } from 'react';

const MAX_FLAKES_DESKTOP = 62;
const MAX_FLAKES_TABLET = 42;
const MAX_FLAKES_MOBILE = 28;

function getFlakeCount(width) {
  if (width <= 540) return MAX_FLAKES_MOBILE;
  if (width <= 1024) return MAX_FLAKES_TABLET;
  return MAX_FLAKES_DESKTOP;
}

function drawRadialHalo(ctx, center, radius, innerColor, midColor, outerColor) {
  const grad = ctx.createRadialGradient(center, center, 0, center, center, radius);
  grad.addColorStop(0, innerColor);
  grad.addColorStop(0.42, midColor);
  grad.addColorStop(1, outerColor);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(center, center, radius, 0, Math.PI * 2);
  ctx.fill();
}

function createSnowSprites() {
  // 1. Crisp powder micro-snow grain
  const microCanvas = document.createElement('canvas');
  microCanvas.width = 48;
  microCanvas.height = 48;
  const mCtx = microCanvas.getContext('2d');
  const mGrad = mCtx.createRadialGradient(24, 24, 0, 24, 24, 24);
  mGrad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  mGrad.addColorStop(0.28, 'rgba(246, 250, 255, 0.88)');
  mGrad.addColorStop(0.58, 'rgba(232, 242, 255, 0.22)');
  mGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  mCtx.fillStyle = mGrad;
  mCtx.fillRect(0, 0, 48, 48);

  // 2. Soft silk winter flake
  const softCanvas = document.createElement('canvas');
  softCanvas.width = 64;
  softCanvas.height = 64;
  const sCtx = softCanvas.getContext('2d');
  const sGrad = sCtx.createRadialGradient(32, 32, 0, 32, 32, 32);
  sGrad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
  sGrad.addColorStop(0.32, 'rgba(245, 249, 255, 0.58)');
  sGrad.addColorStop(0.68, 'rgba(228, 238, 255, 0.14)');
  sGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  sCtx.fillStyle = sGrad;
  sCtx.fillRect(0, 0, 64, 64);

  // 3. Delicate Fern-Dendrite Snowflake (128x128 high-DPI crystal)
  const dendriteCanvas = document.createElement('canvas');
  dendriteCanvas.width = 128;
  dendriteCanvas.height = 128;
  const dCtx = dendriteCanvas.getContext('2d');
  drawRadialHalo(
    dCtx,
    64,
    56,
    'rgba(255, 255, 255, 0.34)',
    'rgba(232, 243, 255, 0.10)',
    'rgba(255, 255, 255, 0)'
  );
  dCtx.save();
  dCtx.translate(64, 64);
  dCtx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
  dCtx.lineCap = 'round';
  dCtx.lineJoin = 'round';

  for (let i = 0; i < 6; i++) {
    dCtx.save();
    dCtx.rotate((Math.PI / 3) * i);

    // Primary delicate stem
    dCtx.lineWidth = 2.1;
    dCtx.beginPath();
    dCtx.moveTo(0, -6);
    dCtx.lineTo(0, -48);
    dCtx.stroke();

    // Inner hexagonal facet bridge
    dCtx.lineWidth = 1.6;
    dCtx.beginPath();
    dCtx.moveTo(0, -14);
    dCtx.lineTo(12.1, -7);
    dCtx.stroke();

    // Lower chevron branches
    dCtx.lineWidth = 1.8;
    dCtx.beginPath();
    dCtx.moveTo(0, -23);
    dCtx.lineTo(-12, -33);
    dCtx.moveTo(0, -23);
    dCtx.lineTo(12, -33);
    dCtx.stroke();

    // Upper chevron branches
    dCtx.lineWidth = 1.6;
    dCtx.beginPath();
    dCtx.moveTo(0, -35);
    dCtx.lineTo(-8, -42.5);
    dCtx.moveTo(0, -35);
    dCtx.lineTo(8, -42.5);
    dCtx.stroke();

    // Fine micro-tips on lower branches
    dCtx.lineWidth = 1.3;
    dCtx.beginPath();
    dCtx.moveTo(-7, -28.8);
    dCtx.lineTo(-7, -34.5);
    dCtx.moveTo(7, -28.8);
    dCtx.lineTo(7, -34.5);
    dCtx.stroke();

    dCtx.restore();
  }

  // Tiny center crystal core
  dCtx.fillStyle = 'rgba(255, 255, 255, 0.95)';
  dCtx.beginPath();
  dCtx.arc(0, 0, 2.5, 0, Math.PI * 2);
  dCtx.fill();
  dCtx.restore();

  // 4. Frosted Star-Lattice Snowflake (slight champagne-ice luminosity)
  const latticeCanvas = document.createElement('canvas');
  latticeCanvas.width = 128;
  latticeCanvas.height = 128;
  const lCtx = latticeCanvas.getContext('2d');
  drawRadialHalo(
    lCtx,
    64,
    54,
    'rgba(255, 252, 240, 0.30)',
    'rgba(245, 232, 195, 0.09)',
    'rgba(245, 217, 122, 0)'
  );
  lCtx.save();
  lCtx.translate(64, 64);
  lCtx.strokeStyle = 'rgba(252, 251, 246, 0.90)';
  lCtx.lineCap = 'round';
  lCtx.lineJoin = 'round';

  for (let i = 0; i < 6; i++) {
    lCtx.save();
    lCtx.rotate((Math.PI / 3) * i);

    // Main spire
    lCtx.lineWidth = 2.0;
    lCtx.beginPath();
    lCtx.moveTo(0, 0);
    lCtx.lineTo(0, -45);
    lCtx.stroke();

    // Inner hexagonal ring
    lCtx.lineWidth = 1.6;
    lCtx.beginPath();
    lCtx.moveTo(0, -18);
    lCtx.lineTo(15.6, -9);
    lCtx.stroke();

    // Delicate mid-arm diamond petal
    lCtx.lineWidth = 1.5;
    lCtx.beginPath();
    lCtx.moveTo(0, -25);
    lCtx.lineTo(-6.5, -31.5);
    lCtx.lineTo(0, -38.5);
    lCtx.lineTo(6.5, -31.5);
    lCtx.closePath();
    lCtx.stroke();

    lCtx.restore();
  }
  lCtx.restore();

  // 5. Ethereal winter lens bokeh (ice-white)
  const iceBokehCanvas = document.createElement('canvas');
  iceBokehCanvas.width = 96;
  iceBokehCanvas.height = 96;
  const iCtx = iceBokehCanvas.getContext('2d');
  const iGrad = iCtx.createRadialGradient(48, 48, 0, 48, 48, 48);
  iGrad.addColorStop(0, 'rgba(255, 255, 255, 0.72)');
  iGrad.addColorStop(0.45, 'rgba(240, 247, 255, 0.30)');
  iGrad.addColorStop(0.78, 'rgba(225, 238, 255, 0.07)');
  iGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  iCtx.fillStyle = iGrad;
  iCtx.fillRect(0, 0, 96, 96);

  // 6. Subtle champagne-pearl bokeh
  const warmBokehCanvas = document.createElement('canvas');
  warmBokehCanvas.width = 96;
  warmBokehCanvas.height = 96;
  const wCtx = warmBokehCanvas.getContext('2d');
  const wGrad = wCtx.createRadialGradient(48, 48, 0, 48, 48, 48);
  wGrad.addColorStop(0, 'rgba(255, 248, 230, 0.62)');
  wGrad.addColorStop(0.45, 'rgba(245, 224, 158, 0.22)');
  wGrad.addColorStop(0.8, 'rgba(245, 217, 122, 0.05)');
  wGrad.addColorStop(1, 'rgba(245, 217, 122, 0)');
  wCtx.fillStyle = wGrad;
  wCtx.fillRect(0, 0, 96, 96);

  return {
    microCanvas,
    softCanvas,
    dendriteCanvas,
    latticeCanvas,
    iceBokehCanvas,
    warmBokehCanvas,
  };
}

function createFlake(width, height, randomY = true) {
  const roll = Math.random();
  let kind = 'micro';
  if (roll > 0.93) {
    kind = roll > 0.965 ? 'warmBokeh' : 'iceBokeh';
  } else if (roll > 0.72) {
    kind = roll > 0.84 ? 'lattice' : 'dendrite';
  } else if (roll > 0.46) {
    kind = 'soft';
  }

  const depth = 0.25 + Math.random() * 0.75;
  let radius;
  let speedY;
  let baseAlpha;

  if (kind === 'iceBokeh' || kind === 'warmBokeh') {
    radius = 7 + depth * 6;
    speedY = 10 + depth * 12;
    baseAlpha = 0.08 + depth * 0.10;
  } else if (kind === 'dendrite' || kind === 'lattice') {
    radius = 6.5 + depth * 5.5;
    speedY = 15 + depth * 19;
    baseAlpha = 0.26 + depth * 0.34;
  } else if (kind === 'soft') {
    radius = 2.5 + depth * 2.2;
    speedY = 16 + depth * 20;
    baseAlpha = 0.22 + depth * 0.28;
  } else {
    radius = 1.4 + depth * 1.4;
    speedY = 12 + depth * 20;
    baseAlpha = 0.24 + depth * 0.36;
  }

  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -radius - Math.random() * 40,
    vx: 0,
    radius,
    depth,
    kind,
    speedY,
    driftX: (Math.random() - 0.42) * 8,
    swayAmp: kind.includes('Bokeh') ? 16 + Math.random() * 16 : 9 + Math.random() * 14,
    swayFreq1: 0.32 + Math.random() * 0.45,
    swayFreq2: 0.7 + Math.random() * 0.6,
    phase: Math.random() * Math.PI * 2,
    rotation: Math.random() * Math.PI * 2,
    spinSpeed: (Math.random() - 0.5) * 0.55,
    wobbleFreq: 0.75 + Math.random() * 0.85,
    wobblePhase: Math.random() * Math.PI * 2,
    twinkleFreq: 0.9 + Math.random() * 1.6,
    twinklePhase: Math.random() * Math.PI * 2,
    baseAlpha,
  };
}

const Snowfall = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return undefined;

    const sprites = createSnowSprites();
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(pointer: fine)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let flakes = [];
    let rafId = null;
    let lastTime = performance.now();
    let elapsed = 0;

    const pointer = { x: -9999, y: -9999, vx: 0, active: false };

    const handlePointerMove = (e) => {
      if (!finePointer) return;
      const dx = pointer.active ? e.clientX - pointer.x : 0;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.vx = Math.max(-24, Math.min(24, dx * 0.65));
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
      pointer.vx = 0;
    };

    const syncSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = getFlakeCount(width);
      if (flakes.length < targetCount) {
        while (flakes.length < targetCount) {
          flakes.push(createFlake(width, height, true));
        }
      } else if (flakes.length > targetCount) {
        flakes.length = targetCount;
      }
    };

    const drawFrame = (now) => {
      const rawDt = (now - lastTime) / 1000;
      lastTime = now;
      const dt = Math.min(Math.max(rawDt, 0), 0.05);
      elapsed += dt;

      ctx.clearRect(0, 0, width, height);

      const globalWind = Math.sin(elapsed * 0.16) * 8 + Math.cos(elapsed * 0.07) * 4;
      const animate = !reducedMotionQuery.matches;
      const fadeZone = Math.min(80, height * 0.12);

      pointer.vx *= Math.pow(0.06, dt);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        const isShapedFlake = f.kind === 'dendrite' || f.kind === 'lattice';

        if (animate) {
          const flutter =
            Math.sin(elapsed * f.swayFreq1 + f.phase) * f.swayAmp +
            Math.cos(elapsed * f.swayFreq2 + f.phase * 1.4) * (f.swayAmp * 0.35);

          if (pointer.active) {
            const dx = f.x - pointer.x;
            const dy = f.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < 9000 && distSq > 4) {
              const dist = Math.sqrt(distSq);
              const influence = (1 - dist / 95) * 18 * f.depth;
              f.vx += ((dx / dist) * influence + pointer.vx * 0.35) * dt;
            }
          }

          f.vx *= Math.pow(0.18, dt);
          f.y += f.speedY * dt;
          f.x += (f.driftX + globalWind * f.depth + flutter * 0.4 + f.vx) * dt;
          f.rotation += f.spinSpeed * dt;

          if (f.y - f.radius > height + 12) {
            f.y = -f.radius - Math.random() * 24;
            f.x = Math.random() * width;
            f.vx = 0;
          }
          if (f.x - f.radius > width + 24) {
            f.x = -f.radius - 12;
          } else if (f.x + f.radius < -24) {
            f.x = width + f.radius + 12;
          }
        }

        let edgeFade = 1;
        if (f.y < fadeZone) {
          edgeFade = Math.max(0, (f.y + f.radius) / (fadeZone + f.radius));
        } else if (f.y > height - fadeZone) {
          edgeFade = Math.max(0, (height + f.radius - f.y) / (fadeZone + f.radius));
        }

        const twinkle =
          f.kind === 'micro'
            ? 0.72 + 0.28 * Math.sin(elapsed * f.twinkleFreq + f.twinklePhase)
            : 0.85 + 0.15 * Math.sin(elapsed * f.twinkleFreq * 0.6 + f.twinklePhase);

        const alpha = f.baseAlpha * edgeFade * twinkle;
        if (alpha <= 0.005) continue;

        let sprite = sprites.microCanvas;
        if (f.kind === 'soft') sprite = sprites.softCanvas;
        else if (f.kind === 'dendrite') sprite = sprites.dendriteCanvas;
        else if (f.kind === 'lattice') sprite = sprites.latticeCanvas;
        else if (f.kind === 'iceBokeh') sprite = sprites.iceBokehCanvas;
        else if (f.kind === 'warmBokeh') sprite = sprites.warmBokehCanvas;

        const size = f.radius * 2;
        ctx.globalAlpha = alpha;

        if (isShapedFlake) {
          // Gentle 3D tilt-flutter while rotating smoothly
          const tiltScale = 0.78 + 0.22 * Math.cos(elapsed * f.wobbleFreq + f.wobblePhase);
          ctx.save();
          ctx.translate(f.x, f.y);
          ctx.rotate(f.rotation);
          ctx.scale(tiltScale, 1);
          ctx.drawImage(sprite, -f.radius, -f.radius, size, size);
          ctx.restore();
        } else {
          ctx.drawImage(sprite, f.x - f.radius, f.y - f.radius, size, size);
        }
      }

      ctx.globalAlpha = 1;

      if (animate) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    const startLoop = () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(drawFrame);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else {
        startLoop();
      }
    };

    syncSize();
    startLoop();

    window.addEventListener('resize', syncSize);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    if (finePointer) {
      window.addEventListener('mousemove', handlePointerMove, { passive: true });
      document.addEventListener('mouseleave', handlePointerLeave);
    }
    if (reducedMotionQuery.addEventListener) {
      reducedMotionQuery.addEventListener('change', startLoop);
    }

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', syncSize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (finePointer) {
        window.removeEventListener('mousemove', handlePointerMove);
        document.removeEventListener('mouseleave', handlePointerLeave);
      }
      if (reducedMotionQuery.removeEventListener) {
        reducedMotionQuery.removeEventListener('change', startLoop);
      }
    };
  }, []);

  return <canvas ref={canvasRef} className="snowfall-canvas" aria-hidden="true" />;
};

export default Snowfall;
