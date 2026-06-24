import { useEffect, useState } from 'react';
import {
  animate,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'motion/react';

const cursorSpring = { stiffness: 420, damping: 34, mass: 0.28 };

export default function MagneticCursor() {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, cursorSpring);
  const y = useSpring(rawY, cursorSpring);

  const baseHue = useMotionValue(224);
  const mouseHue = useMotionValue(0);
  const hue = useTransform([baseHue, mouseHue], ([b, m]) => (b + m) % 360);
  const dotColor = useTransform(hue, (h) => `hsl(${h}, 92%, 64%)`);
  const ringColor = useTransform(hue, (h) => `hsla(${h}, 88%, 64%, 0.55)`);
  const glowColor = useTransform(hue, (h) => `hsla(${h}, 100%, 68%, 0.28)`);

  useEffect(() => {
    if (reduceMotion) return undefined;

    const animation = animate(baseHue, [224, 268, 312, 356, 224], {
      duration: 10,
      repeat: Infinity,
      ease: 'linear',
    });

    return () => animation.stop();
  }, [reduceMotion, baseHue]);

  useEffect(() => {
    if (reduceMotion) return undefined;

    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return undefined;

    document.body.classList.add('magnetic-cursor-active');

    const onMove = (e) => {
      let nextX = e.clientX;
      let nextY = e.clientY;
      let isHovering = false;

      mouseHue.set(
        (e.clientX / window.innerWidth) * 42 + (e.clientY / window.innerHeight) * 28,
      );

      const target = e.target.closest('[data-magnetic-target]');
      if (target) {
        const rect = target.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const pull = Number.parseFloat(target.dataset.magneticStrength || '0.38');
        nextX += (cx - e.clientX) * pull;
        nextY += (cy - e.clientY) * pull;
        isHovering = true;
      }

      rawX.set(nextX);
      rawY.set(nextY);
      setHovering(isHovering);
      setVisible(true);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove);
    document.documentElement.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      document.body.classList.remove('magnetic-cursor-active');
    };
  }, [reduceMotion, rawX, rawY, mouseHue]);

  if (reduceMotion) return null;

  return (
    <>
      <motion.div
        aria-hidden
        className="magnetic-cursor-glow pointer-events-none fixed top-0 left-0 z-[9997] -translate-x-1/2 -translate-y-1/2 rounded-full blur-md"
        style={{ x, y, backgroundColor: glowColor }}
        animate={{
          width: hovering ? 72 : 44,
          height: hovering ? 72 : 44,
          opacity: visible ? 1 : 0,
        }}
        transition={{ type: 'spring', stiffness: 480, damping: 32 }}
      />
      <motion.div
        aria-hidden
        className="magnetic-cursor-ring pointer-events-none fixed top-0 left-0 z-[9998] -translate-x-1/2 -translate-y-1/2 rounded-full border-2"
        style={{ x, y, borderColor: ringColor }}
        animate={{
          width: hovering ? 56 : 32,
          height: hovering ? 56 : 32,
          opacity: visible ? (hovering ? 0.75 : 0.5) : 0,
        }}
        transition={{ type: 'spring', stiffness: 520, damping: 32 }}
      />
      <motion.div
        aria-hidden
        className="magnetic-cursor-dot pointer-events-none fixed top-0 left-0 z-[9999] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ x, y, backgroundColor: dotColor }}
        animate={{
          width: hovering ? 9 : 6,
          height: hovering ? 9 : 6,
          opacity: visible ? 1 : 0,
        }}
        transition={{ type: 'spring', stiffness: 580, damping: 34 }}
      />
    </>
  );
}
