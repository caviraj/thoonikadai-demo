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
import {Button} from '@astryxdesign/core/Button';
import {ThreadDivider} from '../components/ThreadDivider';
import {photo} from '../data/products';
import {waLink} from '../data/site';

const SHOP = photo('photo-1705248382842-e5c7fddde756', 1400);
const SAREE = photo('photo-1641699862936-be9f49b1c38d', 1200);
const DHOTI = photo('photo-1793415604037-423fad37ad6e', 1200);
const MODERN_A = photo('photo-1741847639057-b51a25d42892', 1000);
const MODERN_B = photo('photo-1591357037205-166318b51afd', 1000);

const sareeRows = [
  ['Kanchipuram pure silk', 'Mulberry silk · 3-ply', '₹18,500'],
  ['Arani soft silk', 'Silk-cotton · jacquard', '₹6,400'],
  ['Chanderi cotton-silk', '80s count · zari buti', '₹3,200'],
  ['Madurai Sungudi', '80s cotton · tie-dye', '₹1,450'],
  ['Everyday cotton', '60s count · plain weave', '₹890'],
];

const dhotiRows = [
  ['8×4 double dhoti', 'Kora cotton · 2-ply', '₹780'],
  ['9×5 single dhoti', 'Combed cotton', '₹640'],
  ['Jari border dhoti', 'Woven jari · 2"', '₹2,150'],
  ['Angavastram set', 'Matched loom run', '₹1,180'],
  ['Silk wedding dhoti', 'Silk-cotton · temple border', '₹5,400'],
];

const modernRows = [
  ['Linen shirt', '60 Lea flax · 180 GSM', '₹1,290'],
  ['Floral kurta set', 'Rayon · colour-fast print', '₹1,690'],
  ['Embroidered tier dress', 'Cotton voile · hand work', '₹2,450'],
  ['Embroidered co-ord set', 'Cotton-silk · festive', '₹3,290'],
  ['Everyday cotton shirt', '60s poplin · 120 GSM', '₹890'],
  ['Kids’ cotton set', 'Single jersey · 160 GSM', '₹540'],
];

const beats = ['The counter', 'Traditional', 'Modern'];

function PriceRows({rows}: {rows: string[][]}) {
  return (
    <VStack gap={0}>
      {rows.map(([name, spec, price]) => (
        <HStack
          key={name}
          hAlign="between"
          vAlign="start"
          gap={2}
          style={{
            paddingBlock: '0.4rem',
            borderBottom: '1px dashed var(--color-border)',
          }}
        >
          <VStack gap={0}>
            <Text type="label" as="span">
              {name}
            </Text>
            <Text type="supporting" size="2xs" color="secondary">
              {spec}
            </Text>
          </VStack>
          <Text
            type="label"
            as="span"
            style={{
              color: 'var(--brand-madder)',
              fontVariantNumeric: 'tabular-nums',
              whiteSpace: 'nowrap',
            }}
          >
            {price}
          </Text>
        </HStack>
      ))}
    </VStack>
  );
}

/**
 * "Thooni to Trend" — the pinned three-beat block between the hero and the
 * loom story. A brass measuring tape runs the whole width; the shuttle on it
 * marks where the reader is. Panels travel horizontally as the page scrolls,
 * and the whole thing falls back to a stack under a tablet.
 */
export function ThooniToTrend() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [beat, setBeat] = useState(0);

  const {scrollYProgress} = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  });

  // Three beats with a hold between each, so every panel is readable before
  // the rail moves on.
  const beats_at = [0, 0.18, 0.44, 0.66, 0.92, 1];
  const x = useTransform(scrollYProgress, beats_at, [
    '0vw',
    '0vw',
    '-100vw',
    '-100vw',
    '-200vw',
    '-200vw',
  ]);
  const fill = useTransform(scrollYProgress, beats_at, [
    '8%',
    '33%',
    '41%',
    '66%',
    '100%',
    '100%',
  ]);
  const shuttle = fill;
  const dyeOpacity = useTransform(scrollYProgress, [0.55, 0.78], [0, 1]);

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    const next = value < 0.31 ? 0 : value < 0.79 ? 1 : 2;
    setBeat((current) => (current === next ? current : next));
  });

  return (
    <Section
      ref={ref}
      id="collections"
      variant="transparent"
      padding={0}
      className="pin thooni-pin"
      aria-label="From the thooni to the trend"
    >
      <div className="pin-sticky">
        <VStack gap={3} style={{height: '100%', padding: '4.25rem 0 1.25rem'}}>
          {/* Brass tape rail ------------------------------------------------ */}
          <VStack gap={1} style={{paddingInline: 'clamp(1rem, 4vw, 3rem)'}}>
            <div className={`tape`} aria-hidden="true">
              <motion.div
                className="tape-fill"
                style={{width: reduced ? '100%' : fill}}
              />
              {!reduced && <motion.div className="tape-shuttle" style={{left: shuttle}} />}
            </div>
            <HStack hAlign="between" className="tape-labels" aria-hidden="true">
              {beats.map((label, i) => (
                <span
                  key={label}
                  style={{
                    color: i === beat ? 'var(--brand-madder)' : undefined,
                    fontWeight: i === beat ? 600 : 400,
                  }}
                >
                  {String(i + 1).padStart(2, '0')} · {label}
                </span>
              ))}
            </HStack>
          </VStack>

          {/* Horizontal beats ---------------------------------------------- */}
          <div style={{overflow: 'hidden', flex: 1, display: 'flex'}}>
            <motion.div
              className="rail-track"
              style={{
                display: 'flex',
                width: '300vw',
                x: reduced ? 0 : x,
              }}
            >
              {/* Beat 1 — the shop */}
              <div className="rail-panel">
                <HStack
                  gap={6}
                  hAlign="between"
                  vAlign="center"
                  style={{height: '100%', paddingInline: 'clamp(1rem, 4vw, 3rem)'}}
                >
                  <VStack gap={4} style={{maxWidth: '34rem'}}>
                    <Text type="supporting" size="2xs" className="split-eyebrow">
                      01 · The counter
                    </Text>
                    <Heading level={2} type="display-2" className="rail-title">
                      Wholesale rates.
                      <br />
                      Retail patience.
                    </Heading>
                    <div style={{maxWidth: 320}}>
                      <ThreadDivider />
                    </div>
                    <Text as="p" type="large" color="secondary">
                      A thoonikadai is a shop that measures. You point at a bolt,
                      we unroll it, and the price is the metre — no tag, no
                      middleman, nothing between the loom and this counter.
                    </Text>
                    <HStack gap={2} style={{flexWrap: 'wrap'}}>
                      {['Direct from looms', 'No middleman', 'Family packs', 'Wedding orders'].map(
                        (chip) => (
                          <span key={chip} className="p-tag" style={{position: 'static'}}>
                            {chip}
                          </span>
                        ),
                      )}
                    </HStack>
                    <Button
                      label="See the price list on WhatsApp"
                      variant="primary"
                      href={waLink('Hi Vastraa, please send today’s saree and dhoti price list.')}
                      target="_blank"
                    />
                  </VStack>

                  <div className="rail-photo">
                    <img src={SHOP} alt="Folded handloom cloth stacked on the shop counter" loading="lazy" />
                  </div>
                </HStack>
              </div>

              {/* Beat 2 — traditional (sarees + cotton dhotis) */}
              <div className="rail-panel">
                <div className="rail-inner">
                  <VStack gap={3} style={{height: '100%'}}>
                    <HStack hAlign="between" vAlign="end" gap={4} style={{flexWrap: 'wrap'}}>
                      <VStack gap={1}>
                        <Text type="supporting" size="2xs" className="split-eyebrow">
                          02 · Traditional · the core of the shop
                        </Text>
                        <Heading level={2} type="display-3" className="rail-title">
                          Sarees and cotton dhotis, first.
                        </Heading>
                      </VStack>
                      <Text type="supporting" size="xsm" color="secondary" style={{maxWidth: '24rem'}}>
                        Two counters, both loom-direct. Prices below are counter
                        rates for single pieces; wholesale moves at 10+.
                      </Text>
                    </HStack>

                    <div className="rail-two">
                      <div className="trad-card">
                        <img src={SAREE} alt="Soft silk saree in bottle green" loading="lazy" />
                        <div className="trad-card-body">
                          <Text type="label" as="span" className="trad-card-title">
                            Sarees
                          </Text>
                          <PriceRows rows={sareeRows} />
                        </div>
                      </div>

                      <div className="trad-card">
                        <img src={DHOTI} alt="Man in a white cotton dhoti outside a cloth shop" loading="lazy" />
                        <div className="trad-card-body">
                          <Text type="label" as="span" className="trad-card-title">
                            Cotton dhotis
                          </Text>
                          <PriceRows rows={dhotiRows} />
                        </div>
                      </div>
                    </div>
                  </VStack>
                </div>
              </div>

              {/* Beat 3 — modern, with the dye wash */}
              <div className="rail-panel">
                <div className="dye-panel" style={{height: '100%'}}>
                  {!reduced && <motion.div className="dye-wash" style={{opacity: dyeOpacity}} />}
                  <div style={{position: 'relative', height: '100%', padding: 'clamp(1rem, 4vw, 3rem)'}}>
                    <VStack gap={3} style={{height: '100%'}}>
                      <VStack gap={1}>
                        <Text type="supporting" size="2xs" className="split-eyebrow">
                          03 · Modern · same counter
                        </Text>
                        <Heading level={2} type="display-3" className="rail-title">
                          Same measure, newer cut.
                        </Heading>
                      </VStack>

                      <div className="rail-two">
                        <div className="trad-card">
                          <VStack gap={1} style={{padding: '0.9rem 1rem 0'}}>
                            <Text type="label" as="span" className="trad-card-title">
                              The modern shelf
                            </Text>
                            <PriceRows rows={modernRows} />
                          </VStack>
                        </div>
                        <HStack gap={2} style={{alignItems: 'stretch'}}>
                          <img
                            className="modern-photo"
                            src={MODERN_A}
                            alt="Woman in a floral rayon kurta and pants"
                            loading="lazy"
                          />
                          <img
                            className="modern-photo"
                            src={MODERN_B}
                            alt="Man in a linen shirt"
                            loading="lazy"
                          />
                        </HStack>
                      </div>

                      <Text type="supporting" size="xsm" color="secondary">
                        Rayon, bamboo viscose and 60 Lea linen sit on the same
                        shelves as the silk. Same measuring tape, same bill book.
                      </Text>
                    </VStack>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </VStack>
      </div>
    </Section>
  );
}
