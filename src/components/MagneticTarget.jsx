import { useRef, useCallback } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';

const defaultSpring = { stiffness: 280, damping: 22, mass: 0.08 };

export function useMagnetic({ strength = 0.38, radius = 150 } = {}) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, defaultSpring);
  const springY = useSpring(y, defaultSpring);

  const onMouseMove = useCallback(
    (e) => {
      if (!ref.current || reduceMotion) return;

      const { left, top, width, height } = ref.current.getBoundingClientRect();
      const cx = left + width / 2;
      const cy = top + height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);

      if (dist < radius) {
        x.set(dx * strength);
        y.set(dy * strength);
      } else {
        x.set(0);
        y.set(0);
      }
    },
    [reduceMotion, radius, strength, x, y],
  );

  const onMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return { ref, springX, springY, onMouseMove, onMouseLeave, reduceMotion };
}

export default function MagneticTarget({
  children,
  className = '',
  strength = 0.38,
  radius = 150,
  ...props
}) {
  const { ref, springX, springY, onMouseMove, onMouseLeave, reduceMotion } = useMagnetic({
    strength,
    radius,
  });

  if (reduceMotion) {
    return (
      <div className={className} {...props}>
        {children}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={className}
      data-magnetic-target=""
      data-magnetic-strength={strength}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      {...props}
    >
      <motion.div style={{ x: springX, y: springY }}>{children}</motion.div>
    </div>
  );
}
