import { motion, useReducedMotion } from 'framer-motion';
import { FALLBACK_PRODUCT_IMAGE } from '../utils/formatters';

export function WaterWaveBottom({ fill = '#ffffff', className = '' }) {
  return (
    <div className={`w-full overflow-hidden leading-none pointer-events-none ${className}`}>
      <svg
        viewBox="0 0 1440 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-12 md:h-20 block"
        preserveAspectRatio="none"
      >
        <path
          d="M0,40 C240,95 480,5 720,45 C960,85 1200,15 1440,55 L1440,100 L0,100 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

export function WaterWaveTop({ fill = '#E8F8FD', className = '' }) {
  return (
    <div className={`w-full overflow-hidden leading-none pointer-events-none ${className}`}>
      <svg
        viewBox="0 0 1440 90"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-10 md:h-16 block"
        preserveAspectRatio="none"
      >
        <path
          d="M0,50 C320,5 640,90 960,35 C1200,-5 1350,35 1440,45 L1440,0 L0,0 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

export function FloatingBubbles({ count = 8, className = '' }) {
  const shouldReduceMotion = useReducedMotion();
  const bubbles = Array.from({ length: count }, (_, i) => ({
    id: i,
    size: 10 + ((i * 11) % 24),
    left: `${8 + ((i * 13) % 84)}%`,
    top: `${10 + ((i * 17) % 75)}%`,
    duration: 4 + (i % 4),
    delay: (i % 3) * 0.6,
  }));

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {bubbles.map((b) => (
        <motion.span
          key={b.id}
          style={{
            width: b.size,
            height: b.size,
            left: b.left,
            top: b.top,
          }}
          className="absolute rounded-full bg-water-cyan/20 border border-primary/20 backdrop-blur-[1px]"
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  y: [0, -16, 0],
                  opacity: [0.35, 0.75, 0.35],
                }
          }
          transition={{
            duration: b.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: b.delay,
          }}
        />
      ))}
    </div>
  );
}

export function SafeImage({ src, alt, className = '', fallback = FALLBACK_PRODUCT_IMAGE }) {
  return (
    <img
      src={src || fallback}
      alt={alt}
      loading="lazy"
      onError={(e) => {
        if (e.currentTarget.src !== fallback) {
          e.currentTarget.src = fallback;
        }
      }}
      className={className}
    />
  );
}
