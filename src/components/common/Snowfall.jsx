import React, { useEffect, useRef } from 'react';

const MAX_FLAKES_DESKTOP = 74;
const MAX_FLAKES_TABLET = 58;
const MAX_FLAKES_MOBILE = 46;

function getFlakeCount(width) {
  if (width <= 540) return MAX_FLAKES_MOBILE;
  if (width <= 1024) return MAX_FLAKES_TABLET;
  return MAX_FLAKES_DESKTOP;
}

function drawRadialHalo(ctx, center, radius, innerColor, midColor, outerColor) {
  const grad = ctx.createRadialGradient(center, center, 0, center, center, radius);
  grad.addColorStop(0, innerColor);
  grad.addColorStop(0.45, midColor);
  grad.addColorStop(1, outerColor);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(center, center, radius, 0, Math.PI * 2);
  ctx.fill();
}

function createSnowSprites() {
  // 1. Crisp powder micro-snow grain (32x32 for crisp 1:1 retina scaling)
  const microCanvas = document.createElement('canvas');
  microCanvas.width = 32;
  microCanvas.height = 32;
  const mCtx = microCanvas.getContext('2d');
  const mGrad = mCtx.createRadialGradient(16, 16, 0, 16, 16, 16);
  mGrad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  mGrad.addColorStop(0.36, 'rgba(248, 252, 255, 0.92)');
  mGrad.addColorStop(0.68, 'rgba(232, 242, 255, 0.28)');
  mGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  mCtx.fillStyle = mGrad;
  mCtx.fillRect(0, 0, 32, 32);

  // 2. Soft silk winter flake (48x48)
  const softCanvas = document.createElement('canvas');
  softCanvas.width = 48;
  softCanvas.height = 48;
  const sCtx = softCanvas.getContext('2d');
  const sGrad = sCtx.createRadialGradient(24, 24, 0, 24, 24, 24);
  sGrad.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
  sGrad.addColorStop(0.4, 'rgba(245, 249, 255, 0.65)');
  sGrad.addColorStop(0.75, 'rgba(228, 238, 255, 0.16)');
  sGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  sCtx.fillStyle = sGrad;
  sCtx.fillRect(0, 0, 48, 48);

  // 3. Crisp Fern-Dendrite Snowflake (64x64 sprite prevents sub-pixel vanishing on iPhone/mobile)
  const dendriteCanvas = document.createElement('canvas');
  dendriteCanvas.width = 64;
  dendriteCanvas.height = 64;
  const dCtx = dendriteCanvas.getContext('2d');
  drawRadialHalo(
    dCtx,
    32,
    29,
    'rgba(255, 255, 255, 0.36)',
    'rgba(232, 243, 255, 0.12)',
    'rgba(255, 255, 255, 0)'
  );
  dCtx.save();
  dCtx.translate(32, 32);
  dCtx.strokeStyle = 'rgba(255, 255, 255, 0.96)';
  dCtx.lineCap = 'round';
  dCtx.lineJoin = 'round';

  for (let i = 0; i < 6; i++) {
    dCtx.save();
    dCtx.rotate((Math.PI / 3) * i);

    // Primary stem
    dCtx.lineWidth = 2.4;
    dCtx.beginPath();
    dCtx.moveTo(0, -3);
    dCtx.lineTo(0, -25);
    dCtx.stroke();

    // Inner hexagonal bridge
    dCtx.lineWidth = 1.9;
    dCtx.beginPath();
    dCtx.moveTo(0, -8);
    dCtx.lineTo(6.9, -4);
    dCtx.stroke();

    // Lower branches
    dCtx.lineWidth = 2.1;
    dCtx.beginPath();
    dCtx.moveTo(0, -12.5);
    dCtx.lineTo(-6.8, -17.8);
    dCtx.moveTo(0, -12.5);
    dCtx.lineTo(6.8, -17.8);
    dCtx.stroke();

    // Upper tips
    dCtx.lineWidth = 1.9;
    dCtx.beginPath();
    dCtx.moveTo(0, -19);
    dCtx.lineTo(-4.5, -22.8);
    dCtx.moveTo(0, -19);
    dCtx.lineTo(4.5, -22.8);
    dCtx.stroke();

    dCtx.restore();
  }

  dCtx.fillStyle = 'rgba(255, 255, 255, 1)';
  dCtx.beginPath();
  dCtx.arc(0, 0, 2.2, 0, Math.PI * 2);
  dCtx.fill();
  dCtx.restore();

  // 4. Frosted Star-Lattice Snowflake (64x64 with subtle warm pearl glow)
  const latticeCanvas = document.createElement('canvas');
  latticeCanvas.width = 64;
  latticeCanvas.height = 64;
  const lCtx = latticeCanvas.getContext('2d');
  drawRadialHalo(
    lCtx,
    32,
    28,
    'rgba(255, 252, 240, 0.34)',
    'rgba(245, 232, 195, 0.12)',
    'rgba(245, 217, 122, 0)'
  );
  lCtx.save();
  lCtx.translate(32, 32);
  lCtx.strokeStyle = 'rgba(255, 253, 248, 0.95)';
  lCtx.lineCap = 'round';
  lCtx.lineJoin = 'round';

  for (let i = 0; i < 6; i++) {
    lCtx.save();
    lCtx.rotate((Math.PI / 3) * i);

    // Main spire
    lCtx.lineWidth = 2.3;
    lCtx.beginPath();
    lCtx.moveTo(0, 0);
    lCtx.lineTo(0, -24);
    lCtx.stroke();

    // Inner hexagonal ring
    lCtx.lineWidth = 1.9;
    lCtx.beginPath();
    lCtx.moveTo(0, -9.5);
    lCtx.lineTo(8.2, -4.8);
    lCtx.stroke();

    // Diamond petal near tip
    lCtx.lineWidth = 1.8;
    lCtx.beginPath();
    lCtx.moveTo(0, -13);
    lCtx.lineTo(-3.8, -16.8);
    lCtx.lineTo(0, -20.8);
    lCtx.lineTo(3.8, -16.8);
    lCtx.closePath();
    lCtx.stroke();

    lCtx.restore();
  }
  lCtx.restore();

  // 5. Ethereal winter lens bokeh (ice-white)
  const iceBokehCanvas = document.createElement('canvas');
  iceBokehCanvas.width = 64;
  iceBokehCanvas.height = 64;
  const iCtx = iceBokehCanvas.getContext('2d');
  const iGrad = iCtx.createRadialGradient(32, 32, 0, 32, 32, 32);
  iGrad.addColorStop(0, 'rgba(255, 255, 255, 0.78)');
  iGrad.addColorStop(0.45, 'rgba(240, 247, 255, 0.34)');
  iGrad.addColorStop(0.78, 'rgba(225, 238, 255, 0.08)');
  iGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  iCtx.fillStyle = iGrad;
  iCtx.fillRect(0, 0, 64, 64);

  // 6. Subtle champagne-pearl bokeh
  const warmBokehCanvas = document.createElement('canvas');
  warmBokehCanvas.width = 64;
  warmBokehCanvas.height = 64;
  const wCtx = warmBokehCanvas.getContext('2d');
  const wGrad = wCtx.createRadialGradient(32, 32, 0, 32, 32, 32);
  wGrad.addColorStop(0, 'rgba(255, 248, 230, 0.68)');
  wGrad.addColorStop(0.45, 'rgba(245, 224, 158, 0.24)');
  wGrad.addColorStop(0.8, 'rgba(245, 217, 122, 0.06)');
  wGrad.addColorStop(1, 'rgba(245, 217, 122, 0)');
  wCtx.fillStyle = wGrad;
  wCtx.fillRect(0, 0, 64, 64);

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
  if (roll > 0.92) {
    kind = roll > 0.96 ? 'warmBokeh' : 'iceBokeh';
  } else if (roll > 0.64) {
    kind = roll > 0.79 ? 'lattice' : 'dendrite';
  } else if (roll > 0.40) {
    kind = 'soft';
  }

  const depth = 0.25 + Math.random() * 0.75;
  let radius;
  let speedY;
  let baseAlpha;

  if (kind === 'iceBokeh' || kind === 'warmBokeh') {
    radius = 7 + depth * 6;
    speedY = 12 + depth * 14;
    baseAlpha = 0.14 + depth * 0.14;
  } else if (kind === 'dendrite' || kind === 'lattice') {
    radius = 7.5 + depth * 6.5;
    speedY = 18 + depth * 22;
    baseAlpha = 0.44 + depth * 0.42;
  } else if (kind === 'soft') {
    radius = 3.2 + depth * 2.8;
    speedY = 18 + depth * 22;
    baseAlpha = 0.36 + depth * 0.38;
  } else {
    radius = 1.9 + depth * 1.9;
    speedY = 16 + depth * 24;
    baseAlpha = 0.40 + depth * 0.45;
  }

  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -radius - Math.random() * 32,
    vx: 0,
    radius,
    depth,
    kind,
    speedY,
    driftX: (Math.random() - 0.42) * 8,
    swayAmp: kind.includes('Bokeh') ? 15 + Math.random() * 14 : 9 + Math.random() * 14,
    swayFreq1: 0.35 + Math.random() * 0.45,
    swayFreq2: 0.72 + Math.random() * 0.6,
    phase: Math.random() * Math.PI * 2,
    rotation: Math.random() * Math.PI * 2,
    spinSpeed: (Math.random() - 0.5) * 0.6,
    wobbleFreq: 0.75 + Math.random() * 0.85,
    wobblePhase: Math.random() * Math.PI * 2,
    twinkleFreq: 0.9 + Math.random() * 1.5,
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

    let width = 0;
    let height = 0;
    let dpr = 0;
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
      const rect = canvas.getBoundingClientRect();
      const nextWidth = Math.round(rect.width || window.innerWidth);
      const nextHeight = Math.round(rect.height || window.innerHeight);
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);

      if (nextWidth === width && nextHeight === height && nextDpr === dpr) {
        return;
      }

      width = nextWidth;
      height = nextHeight;
      dpr = nextDpr;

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
      const motionScale = reducedMotionQuery.matches ? 0.5 : 1;
      const dt = Math.min(Math.max(rawDt, 0), 0.05) * motionScale;
      elapsed += dt;

      ctx.clearRect(0, 0, width, height);

      const globalWind = Math.sin(elapsed * 0.16) * 8 + Math.cos(elapsed * 0.07) * 4;
      const fadeZone = Math.min(36, height * 0.06);

      pointer.vx *= Math.pow(0.06, dt);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        const isShapedFlake = f.kind === 'dendrite' || f.kind === 'lattice';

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
          f.y = -f.radius - Math.random() * 20;
          f.x = Math.random() * width;
          f.vx = 0;
        }
        if (f.x - f.radius > width + 24) {
          f.x = -f.radius - 12;
        } else if (f.x + f.radius < -24) {
          f.x = width + f.radius + 12;
        }

        let edgeFade = 1;
        if (f.y < fadeZone) {
          edgeFade = Math.max(0, (f.y + f.radius) / (fadeZone + f.radius));
        } else if (f.y > height - fadeZone) {
          edgeFade = Math.max(0, (height + f.radius - f.y) / (fadeZone + f.radius));
        }

        const twinkle =
          f.kind === 'micro'
            ? 0.78 + 0.22 * Math.sin(elapsed * f.twinkleFreq + f.twinklePhase)
            : 0.88 + 0.12 * Math.sin(elapsed * f.twinkleFreq * 0.6 + f.twinklePhase);

        const alpha = f.baseAlpha * edgeFade * twinkle;
        if (alpha <= 0.01) continue;

        let sprite = sprites.microCanvas;
        if (f.kind === 'soft') sprite = sprites.softCanvas;
        else if (f.kind === 'dendrite') sprite = sprites.dendriteCanvas;
        else if (f.kind === 'lattice') sprite = sprites.latticeCanvas;
        else if (f.kind === 'iceBokeh') sprite = sprites.iceBokehCanvas;
        else if (f.kind === 'warmBokeh') sprite = sprites.warmBokehCanvas;

        const size = f.radius * 2;
        ctx.globalAlpha = alpha;

        if (isShapedFlake) {
          const tiltScale = 0.8 + 0.2 * Math.cos(elapsed * f.wobbleFreq + f.wobblePhase);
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
      rafId = window.requestAnimationFrame(drawFrame);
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
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', syncSize);
    }
    document.addEventListener('visibilitychange', handleVisibilityChange);
    if (finePointer) {
      window.addEventListener('mousemove', handlePointerMove, { passive: true });
      document.addEventListener('mouseleave', handlePointerLeave);
    }

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', syncSize);
      if (window.visualViewport) {
        window.visualViewport.removeEventListener('resize', syncSize);
      }
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (finePointer) {
        window.removeEventListener('mousemove', handlePointerMove);
        document.removeEventListener('mouseleave', handlePointerLeave);
      }
    };
  }, []);

  return <canvas ref={canvasRef} className="snowfall-canvas" aria-hidden="true" />;
};

export default Snowfall;
