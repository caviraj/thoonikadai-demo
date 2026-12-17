import {useEffect, useRef, useState} from 'react';
import {useInView} from 'motion/react';
import {HStack, VStack} from '@astryxdesign/core/Layout';
import {Section} from '@astryxdesign/core/Section';
import {Heading, Text} from '@astryxdesign/core/Text';
import {Grid} from '@astryxdesign/core/Grid';
import {MotionVStack, riseIn} from '../motion/motionAstryx';
import {photo} from '../data/products';

const WEAVE = photo('photo-1539859717153-c30659a6cb44', 1600);

type Stat = {value: number; suffix?: string; prefix?: string; label: string};

const stats: Stat[] = [
  {value: 48, suffix: '', label: 'Years at the same counter'},
  {value: 1240, suffix: '+', label: 'Families served every month'},
  {value: 18, suffix: '', label: 'Looms we buy from directly'},
  {value: 4, suffix: '-stage', label: 'Check before anything is folded'},
];

/** Counts up once, when the row first comes into view. */
function useCountUp(target: number, run: boolean, duration = 1500) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!run) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(target);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(target * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [run, target, duration]);

  return value;
}

function StatCell({stat, run}: {stat: Stat; run: boolean}) {
  const value = useCountUp(stat.value, run);
  return (
    <div className="stat">
      <span className="stat-value">
        {stat.prefix}
        {value.toLocaleString('en-IN')}
        {stat.suffix}
      </span>
      <span className="stat-label">{stat.label}</span>
    </div>
  );
}

/** The quality band: dark, photographed, and honest about the checking. */
export function Craft() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, {once: true, amount: 0.4});

  return (
    <Section id="promise" variant="transparent" padding={0} style={{background: 'var(--brand-ink)'}}>
      <div
        style={{
          position: 'relative',
          overflow: 'hidden',
          isolation: 'isolate',
        }}
      >
        <img
          src={WEAVE}
          alt="Handloom warp threads under the shuttle"
          loading="lazy"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.28,
          }}
        />
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(to top, color-mix(in srgb, var(--brand-ink) 92%, transparent), color-mix(in srgb, var(--brand-ink) 60%, transparent))',
          }}
        />

        <Section
          variant="transparent"
          paddingBlock={8}
          paddingInline={4}
          style={{position: 'relative', zIndex: 2}}
        >
          <VStack gap={6} style={{maxWidth: 1320, marginInline: 'auto'}}>
            <MotionVStack gap={3} {...riseIn}>
              <Text type="supporting" size="2xs" className="loom-kicker">
                The promise · why the cloth lasts
              </Text>
              <HStack hAlign="between" vAlign="end" gap={4} style={{flexWrap: 'wrap'}}>
                <Heading
                  level={2}
                  type="display-2"
                  style={{color: 'var(--brand-ivory)', maxWidth: '22ch'}}
                >
                  Checked four times before it is folded once.
                </Heading>
                <Text
                  as="p"
                  type="body"
                  style={{
                    color: 'color-mix(in srgb, var(--brand-ivory) 72%, transparent)',
                    maxWidth: '34ch',
                  }}
                >
                  Weft density, dye fastness, zari weight and the selvedge. If a
                  piece fails any of the four it goes back to the loom, not onto
                  the shelf.
                </Text>
              </HStack>
            </MotionVStack>

            <div ref={ref}>
              <Grid columns={{minWidth: 200, max: 4}} gap={5}>
                {stats.map((stat) => (
                  <StatCell key={stat.label} stat={stat} run={inView} />
                ))}
              </Grid>
            </div>

            <HStack gap={4} style={{flexWrap: 'wrap'}}>
              {[
                'Real zari labelled separately from half-fine',
                'Dye lot locked for saree + blouse bit',
                '30-day exchange on unstitched pieces',
                'Blouse stitching on the premises',
              ].map((item) => (
                <span
                  key={item}
                  style={{
                    fontSize: '0.7rem',
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color:
                      'color-mix(in srgb, var(--brand-ivory) 62%, transparent)',
                    borderLeft: '1px solid var(--brand-turmeric)',
                    paddingLeft: '0.75rem',
                  }}
                >
                  {item}
                </span>
              ))}
            </HStack>
          </VStack>
        </Section>
      </div>
    </Section>
  );
}
