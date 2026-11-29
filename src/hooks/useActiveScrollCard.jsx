import { useState, useEffect, useRef } from 'react';

/**
 * Custom hook to detect the currently focused/selected card in a horizontal scroll carousel on mobile.
 * When users swipe horizontally on touch devices, whichever card is snapped/centered in view
 * automatically gets active status so hover effects show without requiring manual tap.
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
      const isScrollable = container.scrollWidth > container.clientWidth + 10;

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

      const containerRect = container.getBoundingClientRect();
      const firstChildRect = children[0].getBoundingClientRect();

      // The focal target where snapped cards align (container left + padding + half card width)
      const computedStyle = window.getComputedStyle(container);
      const paddingLeft = parseFloat(computedStyle.paddingLeft) || 20;
      const snapTarget = containerRect.left + paddingLeft + firstChildRect.width / 2;

      let closestIdx = 0;
      let minDistance = Infinity;

      children.forEach((child, idx) => {
        const rect = child.getBoundingClientRect();
        const childCenter = rect.left + rect.width / 2;
        const distance = Math.abs(snapTarget - childCenter);

        if (distance < minDistance) {
          minDistance = distance;
          closestIdx = idx;
        }
      });

      setActiveIndex(closestIdx);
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
