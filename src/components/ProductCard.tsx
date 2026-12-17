import {useRef} from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'motion/react';
import {VStack} from '@astryxdesign/core/Layout';
import {Text} from '@astryxdesign/core/Text';
import {weaveHidden, weaveShown} from '../motion/motionAstryx';
import type {Product} from '../data/products';

const inr = (n: number) => `\u20B9${n.toLocaleString('en-IN')}`;

type Props = {
  product: Product;
  index: number;
  /** Comes from the grid, not the card: a clipped card cannot observe itself. */
  inView: boolean;
  onOpen: (product: Product) => void;
};

/**
 * Product tile. Pointer tilt is applied through motion values so it never
 * triggers a React render, and it is skipped on touch.
 */
export function ProductCard({product, index, inView, onOpen}: Props) {
  const ref = useRef<HTMLButtonElement>(null);

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [5, -5]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-6, 6]), {
    stiffness: 180,
    damping: 22,
  });

  const handleMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width - 0.5);
    py.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const reset = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <motion.button
      ref={ref}
      type="button"
      className="p-card"
      onClick={() => onOpen(product)}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      style={{rotateX, rotateY, transformPerspective: 900}}
      initial={weaveHidden}
      animate={inView ? weaveShown : weaveHidden}
      transition={{
        duration: 0.85,
        delay: inView ? (index % 4) * 0.07 : 0,
        ease: [0.16, 1, 0.3, 1],
      }}
      aria-label={`${product.name}, ${product.material}, ${inr(product.price)}. Open details.`}
    >
      <span className="p-media">
        <img src={product.image} alt={product.name} loading="lazy" />
        <span className="p-sheen" aria-hidden="true" />
        <span className="p-tag">{product.style}</span>
      </span>
      <VStack gap={0.5} className="p-body">
        <Text type="label" as="span" className="p-name">
          {product.name}
        </Text>
        <span className="p-material">
          {product.material} · {product.count}
        </span>
        <span className="p-price">
          {inr(product.price)}
          <small>per piece</small>
        </span>
      </VStack>
    </motion.button>
  );
}
