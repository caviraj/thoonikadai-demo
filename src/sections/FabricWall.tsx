import {VStack, HStack} from '@astryxdesign/core/Layout';
import {Section} from '@astryxdesign/core/Section';
import {Heading, Text} from '@astryxdesign/core/Text';
import {Grid} from '@astryxdesign/core/Grid';
import {MotionVStack, riseIn} from '../motion/motionAstryx';
import {materials} from '../data/materials';

/** Ten fabrics, each with the specification a buyer would ask for. */
export function FabricWall() {
  return (
    <Section id="materials" variant="transparent" paddingBlock={8} paddingInline={4}>
      <VStack gap={6} style={{maxWidth: 1320, marginInline: 'auto'}}>
        <MotionVStack gap={3} {...riseIn}>
          <Text type="supporting" size="2xs" className="split-eyebrow">
            The fabrics · ten things the counter actually stocks
          </Text>
          <HStack hAlign="between" vAlign="end" gap={4} style={{flexWrap: 'wrap'}}>
            <Heading level={2} type="display-2" style={{maxWidth: '20ch'}}>
              Know the cloth before you buy the cloth.
            </Heading>
            <Text as="p" type="body" color="secondary" style={{maxWidth: '34ch'}}>
              Count, GSM, ply, care. Every material we sell, written the way the
              weaver explains it — not the way a label does.
            </Text>
          </HStack>
        </MotionVStack>

        <Grid columns={{minWidth: 240, max: 4}} gap={3}>
          {materials.map((m, i) => (
            <MotionVStack
              key={m.name}
              className="mat-card"
              gap={0}
              initial={{opacity: 0, y: 24}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.15}}
              transition={{duration: 0.7, delay: (i % 4) * 0.06, ease: [0.16, 1, 0.3, 1]}}
            >
              <div className="mat-swatch">
                <img src={m.swatch} alt={`${m.name} swatch`} loading="lazy" />
                <span className="mat-weave" aria-hidden="true" />
              </div>
              <VStack gap={0.5} className="mat-body">
                <Text type="label" as="span" className="mat-name">
                  {m.name}
                </Text>
                <span className="mat-spec">
                  {m.family} · {m.weave}
                </span>
                <span className="mat-spec" style={{color: 'var(--brand-brass)'}}>
                  {m.spec}
                </span>
                <Text as="p" type="supporting" className="mat-note">
                  {m.note}
                </Text>
                <Text type="supporting" size="2xs" color="secondary">
                  Care · {m.care}
                </Text>
              </VStack>
            </MotionVStack>
          ))}
        </Grid>
      </VStack>
    </Section>
  );
}

/** A moving rail of the same swatches, for the seam between sections. */
export function SwatchRail() {
  const chips = [...materials, ...materials];
  return (
    <div className="swatch-rail" aria-hidden="true">
      <div className="swatch-track">
        {chips.map((m, i) => (
          <figure className="swatch-chip" key={`${m.name}-${i}`}>
            <img src={m.swatch} alt="" loading="lazy" />
            <figcaption>{m.name}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
