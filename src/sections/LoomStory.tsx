import {useRef, useState} from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from 'motion/react';
import {HStack, VStack} from '@astryxdesign/core/Layout';
import {Section} from '@astryxdesign/core/Section';
import {Heading, Text} from '@astryxdesign/core/Text';
import {loomStages} from '../data/materials';
import {ThreadDivider} from '../components/ThreadDivider';

/**
 * The loom story. Four photographs sit stacked in one sticky frame; the scroll
 * position cross-fades between them while the copy for the live stage rises.
 * The dashed thread on the left is the shuttle track.
 */
export function LoomStory() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [stage, setStage] = useState(0);

  const {scrollYProgress} = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  });

  const fill = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    const next = Math.min(
      loomStages.length - 1,
      Math.floor(value * loomStages.length + 0.0001),
    );
    setStage((current) => (current === next ? current : next));
  });

  return (
    <Section
      ref={ref}
      id="loom"
      variant="transparent"
      padding={0}
      className="pin loom-pin"
      aria-label="From yarn to drape — how a saree is made"
    >
      <div className="pin-sticky">
        <div className="loom-frame">
          {loomStages.map((s, i) => (
            <motion.img
              key={s.title}
              src={s.image}
              alt={`${s.title} — ${s.detail}`}
              loading="lazy"
              initial={false}
              animate={{opacity: i === stage ? 1 : 0}}
              transition={{duration: reduced ? 0 : 0.9, ease: [0.16, 1, 0.3, 1]}}
              style={{scale: 1.04}}
            />
          ))}
          <div className="loom-veil" aria-hidden="true" />
        </div>

        <div className="loom-content">
          <VStack gap={5} style={{maxWidth: '46rem'}}>
            <Text type="supporting" size="2xs" className="loom-kicker">
              From the loom · Kanchipuram & Madurai
            </Text>

            <Heading level={2} type="display-2" className="loom-title">
              What a saree goes through
              <br />
              before it reaches the counter.
            </Heading>

            <div style={{maxWidth: 320}}>
              <ThreadDivider tone="light" />
            </div>

            <div style={{position: 'relative', minHeight: '13rem'}}>
              {loomStages.map((s, i) => (
                <motion.div
                  key={s.title}
                  initial={false}
                  animate={{
                    opacity: i === stage ? 1 : 0,
                    y: reduced ? 0 : i === stage ? 0 : 18,
                    pointerEvents: i === stage ? 'auto' : 'none',
                  }}
                  transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
                  style={{
                    position: i === 0 ? 'relative' : 'absolute',
                    inset: i === 0 ? undefined : 0,
                  }}
                  aria-hidden={i !== stage}
                >
                  <VStack gap={2}>
                    <Text type="supporting" size="2xs" className="loom-kicker">
                      {s.kicker}
                    </Text>
                    <Heading level={3} className="loom-title" style={{fontSize: 'clamp(2rem, 4vw, 3rem)'}}>
                      {s.title}
                    </Heading>
                    <Text as="p" type="large" className="loom-body" style={{maxWidth: '38rem'}}>
                      {s.body}
                    </Text>
                    <Text type="supporting" size="2xs" className="loom-detail" style={{display: 'block', maxWidth: '24rem'}}>
                      {s.detail}
                    </Text>
                  </VStack>
                </motion.div>
              ))}
            </div>

            <HStack gap={3} vAlign="center" aria-hidden="true">
              <div className="shuttle-track">
                <motion.div
                  className="shuttle-fill"
                  style={{width: reduced ? '100%' : fill}}
                />
              </div>
              <Text type="supporting" size="2xs" style={{color: 'var(--brand-turmeric)'}}>
                {String(stage + 1).padStart(2, '0')} / 04
              </Text>
            </HStack>
          </VStack>
        </div>

        <div className="stage-rail" aria-hidden="true">
          {loomStages.map((s, i) => (
            <span
              key={s.title}
              className={`stage-dot${i === stage ? ' is-live' : ''}`}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}
