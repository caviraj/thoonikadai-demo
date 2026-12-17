import {useRef} from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'motion/react';
import {HStack, VStack} from '@astryxdesign/core/Layout';
import {Section} from '@astryxdesign/core/Section';
import {Heading, Text} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {photo} from '../data/products';
import {waLink} from '../data/site';
import {ThreadDivider} from '../components/ThreadDivider';

const DRAPE = photo('photo-1617627143750-d86bc21e42bb', 1800);
const TEXTURE = photo('photo-1619043518800-7f14be467dca', 1600);

/**
 * Hero: three fabric layers at different speeds behind one editorial column.
 * Parallax is driven by the section's own scroll range, so it settles as soon
 * as the hero leaves.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const {scrollYProgress} = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const yBack = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const yFront = useTransform(scrollYProgress, [0, 1], ['0%', '-8%']);
  const zoom = useTransform(scrollYProgress, [0, 1], [1.02, 1.14]);
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  return (
    <Section
      ref={ref}
      id="top"
      variant="transparent"
      padding={0}
      className="hero"
      aria-label="Vastraa Thoonikadai — handloom sarees and cotton dhotis"
    >
      <motion.div
        className="hero-media"
        style={reduced ? undefined : {y: yBack, scale: zoom}}
      >
        <img
          className="hero-layer-1"
          src={DRAPE}
          alt="Woman in a pink and orange Kanchipuram silk saree with gold jewellery"
          fetchPriority="high"
        />
        <motion.img
          className="hero-layer-2"
          src={TEXTURE}
          alt=""
          aria-hidden="true"
          style={reduced ? undefined : {y: yFront}}
        />
      </motion.div>
      <div className="hero-veil" aria-hidden="true" />

      <Section
        variant="transparent"
        padding={0}
        className="hero-inner"
        maxWidth={1360}
        paddingInline={6}
      >
        <motion.div style={reduced ? undefined : {opacity: fade}}>
          <VStack gap={5} hAlign="start">
            <Text type="supporting" className="hero-kicker">
              Thoonikadai · T. Nagar · Est. 1978
            </Text>

            <Heading level={1} className="hero-title">
              Six metres of silk.
              <br />
              Four of cotton.
              <br />
              <em>One family counter.</em>
            </Heading>

            <div style={{maxWidth: 380, marginBlock: '0.25rem'}}>
              <ThreadDivider tone="light" />
            </div>

            <Text as="p" type="large" className="hero-lede">
              Handloom sarees and 8×4 cotton dhotis, sold at thooni rates the way
              we always have. Traditional for the elders, linen and co-ords for
              the children — measured, cut and billed under one roof.
            </Text>

            <HStack gap={3} vAlign="center" style={{flexWrap: 'wrap'}}>
              <Button
                label="Walk the counter"
                variant="primary"
                size="lg"
                href="#collections"
              />
              <Button
                label="WhatsApp the shop"
                variant="secondary"
                size="lg"
                className="btn-on-image"
                href={waLink(
                  'Hi Vastraa, I would like to check saree and dhoti rates. Please share today’s price list.',
                )}
                target="_blank"
              />
            </HStack>

            <HStack
              gap={4}
              vAlign="center"
              className="hero-meta"
              style={{flexWrap: 'wrap'}}
            >
              <Text type="supporting" size="2xs" color="inherit">
                Wholesale & retail
              </Text>
              <Text type="supporting" size="2xs" color="inherit">
                Loom-direct
              </Text>
              <Text type="supporting" size="2xs" color="inherit">
                1,240 families served
              </Text>
              <Text type="supporting" size="2xs" color="inherit">
                Open today till 9 PM
              </Text>
            </HStack>
          </VStack>
        </motion.div>

        <span className="hero-scroll" aria-hidden="true">
          Scroll · the thooni unrolls
        </span>
      </Section>
    </Section>
  );
}
