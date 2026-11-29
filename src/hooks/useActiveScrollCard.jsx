import { useState, useEffect, useRef } from 'react';

/**
 * Custom hook to detect the currently focused/selected card in a horizontal scroll carousel on mobile.
 * Uses visible intersection scoring and scroll-boundary detection so all cards (including the last card)
 * smoothly and automatically receive active status without requiring manual taps.
 *
 * @param {number} itemCount - Total count of items in the carousel
 * @returns {[number, React.RefObject, Function]} [activeIndex, containerRef, setActiveIndex]
 */
export function useActiveScrollCard(itemCount = 0) {
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let ticking = false;

    const calculateActiveCard = () => {
      // Determine if the container is currently scrollable horizontally (e.g. mobile carousel)
      const maxScrollLeft = container.scrollWidth - container.clientWidth;
      const isScrollable = maxScrollLeft > 10;

      if (!isScrollable) {
        // Desktop / full grid view: no card auto-selected (hover is handled via pointer :hover)
        setActiveIndex(-1);
        ticking = false;
        return;
      }

      const children = Array.from(container.children).filter(
        (child) => child.nodeType === 1
      );

      if (children.length === 0) {
        ticking = false;
        return;
      }

      const currentScroll = container.scrollLeft;

      // 1. Boundary check: At start of scroll, first card is active
      if (currentScroll <= 25) {
        setActiveIndex(0);
        ticking = false;
        return;
      }

      // 2. Boundary check: At end of scroll, last card is active (fixes last card in carousels)
      if (currentScroll >= maxScrollLeft - 35) {
        setActiveIndex(children.length - 1);
        ticking = false;
        return;
      }

      // 3. Dynamic intersection & proximity calculation for in-between scroll positions
      const containerRect = container.getBoundingClientRect();
      const containerCenter = containerRect.left + containerRect.width / 2;

      let bestIdx = 0;
      let bestScore = -Infinity;

      children.forEach((child, idx) => {
        const rect = child.getBoundingClientRect();

        // Calculate how many pixels of this card are currently visible in the container viewport
        const visibleLeft = Math.max(containerRect.left, rect.left);
        const visibleRight = Math.min(containerRect.right, rect.right);
        const visibleWidth = Math.max(0, visibleRight - visibleLeft);

        const childCenter = rect.left + rect.width / 2;
        const distanceToCenter = Math.abs(containerCenter - childCenter);

        // Combined score: cards with higher visible width and closer proximity to viewport center win
        const score = visibleWidth - distanceToCenter * 0.45;

        if (score > bestScore) {
          bestScore = score;
          bestIdx = idx;
        }
      });

      setActiveIndex(bestIdx);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(calculateActiveCard);
        ticking = true;
      }
    };

    // Calculate immediately and also after brief delays for layout stabilization
    calculateActiveCard();
    const timer1 = setTimeout(calculateActiveCard, 100);
    const timer2 = setTimeout(calculateActiveCard, 350);

    container.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      container.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [itemCount]);

  return [activeIndex, containerRef, setActiveIndex];
}
