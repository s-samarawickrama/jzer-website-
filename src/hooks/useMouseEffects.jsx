import { useEffect } from 'react';

export function useMouseEffects() {
  useEffect(() => {
    const hoverQuery = window.matchMedia('(hover: hover)');
    const finePointerQuery = window.matchMedia('(pointer: fine)');
    let lastTouchTime = 0;

    const canShowCustomCursor = () =>
      window.innerWidth > 1024 && hoverQuery.matches && finePointerQuery.matches;

    const disableCustomCursor = () => {
      document.body.classList.remove('custom-cursor-active');
      const cursor = document.getElementById('cursor');
      if (cursor) {
        cursor.style.display = '';
      }
    };

    const handlePointerMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') {
        disableCustomCursor();
        return;
      }

      // Ignore synthetic mousemove events fired right after touch on hybrid devices
      if (!e.pointerType && Date.now() - lastTouchTime < 750) {
        return;
      }

      if (!canShowCustomCursor()) {
        disableCustomCursor();
        return;
      }

      document.body.classList.add('custom-cursor-active');
      const cursor = document.getElementById('cursor');
      if (cursor) {
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
      }

      if (Math.random() < 0.25) {
        const s = document.createElement('div');
        s.className = 'cursor-spark';
        s.style.left = `${e.clientX + (Math.random() * 10 - 5)}px`;
        s.style.top = `${e.clientY + (Math.random() * 10 - 5)}px`;
        document.body.appendChild(s);
        setTimeout(() => s.remove(), 700);
      }
    };

    const handlePointerDown = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') {
        disableCustomCursor();
        return;
      }
      if (!canShowCustomCursor()) return;
      const cursor = document.getElementById('cursor');
      if (cursor) cursor.style.transform = 'translate(-50%,-50%) scale(0.8) rotate(20deg)';
    };

    const handlePointerUp = () => {
      const cursor = document.getElementById('cursor');
      if (cursor) cursor.style.transform = 'translate(-50%,-50%) scale(1) rotate(0deg)';
    };

    const handleTouchStart = () => {
      lastTouchTime = Date.now();
      disableCustomCursor();
    };

    const handleResize = () => {
      if (!canShowCustomCursor()) {
        disableCustomCursor();
      }
    };

    const usePointerEvents = typeof window !== 'undefined' && 'PointerEvent' in window;
    if (usePointerEvents) {
      document.addEventListener('pointermove', handlePointerMove, { passive: true });
      document.addEventListener('pointerdown', handlePointerDown);
      document.addEventListener('pointerup', handlePointerUp);
    } else {
      document.addEventListener('mousemove', handlePointerMove, { passive: true });
      document.addEventListener('mousedown', handlePointerDown);
      document.addEventListener('mouseup', handlePointerUp);
    }

    document.addEventListener('touchstart', handleTouchStart, { passive: true });
    document.addEventListener('mouseleave', disableCustomCursor);
    window.addEventListener('resize', handleResize);
    if (hoverQuery.addEventListener) hoverQuery.addEventListener('change', handleResize);
    if (finePointerQuery.addEventListener) finePointerQuery.addEventListener('change', handleResize);

    const hoverEls = document.querySelectorAll('button,a,.card,.t-card,.stat,.pill,.offer-card');
    const handleMouseEnter = () => document.body.classList.add('ch');
    const handleMouseLeave = () => document.body.classList.remove('ch');

    hoverEls.forEach((el) => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    const saberTimeout = setTimeout(() => {
      const saber = document.getElementById('saber');
      if (saber) saber.classList.add('on');
    }, 800);

    return () => {
      disableCustomCursor();
      if (usePointerEvents) {
        document.removeEventListener('pointermove', handlePointerMove);
        document.removeEventListener('pointerdown', handlePointerDown);
        document.removeEventListener('pointerup', handlePointerUp);
      } else {
        document.removeEventListener('mousemove', handlePointerMove);
        document.removeEventListener('mousedown', handlePointerDown);
        document.removeEventListener('mouseup', handlePointerUp);
      }
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('mouseleave', disableCustomCursor);
      window.removeEventListener('resize', handleResize);
      if (hoverQuery.removeEventListener) hoverQuery.removeEventListener('change', handleResize);
      if (finePointerQuery.removeEventListener) finePointerQuery.removeEventListener('change', handleResize);
      hoverEls.forEach((el) => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
      clearTimeout(saberTimeout);
    };
  }, []);
}
