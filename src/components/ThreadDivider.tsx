import {useRef} from 'react';
import {motion, useInView} from 'motion/react';

type Props = {
  /** Visual weight of the thread. */
  tone?: 'dark' | 'light';
  /** Repeat the motif for longer section breaks. */
  repeats?: number;
};

/**
 * A stitched seam that draws itself when it scrolls into view.
 * The dash pattern is the stitch; the path length is the animation.
 */
export function ThreadDivider({tone = 'dark', repeats = 1}: Props) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, {once: true, amount: 0.4});

  return (
    <svg
      ref={ref}
      className={`thread-svg${tone === 'light' ? ' thread-svg--light' : ''}`}
      viewBox="0 0 1200 40"
      preserveAspectRatio="none"
      role="presentation"
      aria-hidden="true"
    >
      {Array.from({length: repeats}).map((_, i) => {
        const y = 10 + i * 14;
        return (
          <motion.path
            key={i}
            d={`M0 ${y} C 150 ${y - 9}, 300 ${y + 9}, 450 ${y} S 750 ${y - 9}, 900 ${y} S 1120 ${y + 8}, 1200 ${y}`}
            initial={{pathLength: 0, opacity: 0}}
            animate={inView ? {pathLength: 1, opacity: 1} : {}}
            transition={{
              duration: 1.6,
              delay: i * 0.18,
              ease: [0.16, 1, 0.3, 1],
            }}
          />
        );
      })}
    </svg>
  );
}
