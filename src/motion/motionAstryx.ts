/**
 * Motion-wrapped Astryx primitives.
 *
 * `motion.create` lets a section or stack animate without dropping the
 * component: Astryx still owns layout, spacing and colour, motion only adds
 * the transform. Keeping every wrapper here means no raw divs elsewhere.
 */
import {motion} from 'motion/react';
import {HStack, VStack} from '@astryxdesign/core/Layout';
import {Section} from '@astryxdesign/core/Section';
import {Card} from '@astryxdesign/core/Card';
import {Grid} from '@astryxdesign/core/Grid';

export const MotionSection = motion.create(Section);
export const MotionVStack = motion.create(VStack);
export const MotionHStack = motion.create(HStack);
export const MotionCard = motion.create(Card);
export const MotionGrid = motion.create(Grid);

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Shared reveal: quiet rise + fade, once, when the element is in view.
 * Safe for `whileInView` because nothing in it changes the element's own
 * intersection box.
 */
export const riseIn = {
  initial: {opacity: 0, y: 26},
  whileInView: {opacity: 1, y: 0},
  viewport: {once: true, amount: 0.15},
  transition: {duration: 0.75, ease: EASE},
};

/**
 * Weave reveal states. A `clip-path` of 100% hides the element from
 * IntersectionObserver, so these are driven by `animate` with the state
 * coming from a parent that IS observable — never by `whileInView` on the
 * clipped element itself.
 */
export const weaveHidden = {
  opacity: 0,
  y: 26,
  clipPath: 'inset(0 0 100% 0)',
};

export const weaveShown = {
  opacity: 1,
  y: 0,
  clipPath: 'inset(0 0 0% 0)',
};

export const weaveTransition = (delay = 0) => ({
  duration: 0.9,
  delay,
  ease: EASE,
});

export const stagger = (i: number, step = 0.07) => ({delay: i * step});
