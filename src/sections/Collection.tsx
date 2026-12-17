import {useRef, useState} from 'react';
import {useInView} from 'motion/react';
import {HStack, VStack} from '@astryxdesign/core/Layout';
import {Section} from '@astryxdesign/core/Section';
import {Heading, Text} from '@astryxdesign/core/Text';
import {Grid} from '@astryxdesign/core/Grid';
import {Button} from '@astryxdesign/core/Button';
import {MotionVStack, riseIn} from '../motion/motionAstryx';
import {ProductCard} from '../components/ProductCard';
import {ProductDialog} from '../components/ProductDialog';
import {familyRail, products, type Audience, type Product} from '../data/products';

const tabs: (Audience | 'All')[] = ['All', 'Women', 'Men', 'Kids'];

/**
 * The collection wall. One filter row, one grid, and a quick view that opens
 * in a dialog. Filtering is instant because the whole catalogue is local.
 */
export function Collection() {
  const [audience, setAudience] = useState<Audience | 'All'>('All');
  const [active, setActive] = useState<Product | null>(null);

  // The grid is observable; the clipped cards inside it are not. A margin
  // rather than a ratio keeps the trigger early on a tall single-column grid.
  const gridRef = useRef<HTMLDivElement>(null);
  const gridInView = useInView(gridRef, {once: true, margin: '0px 0px -12% 0px'});

  const shown =
    audience === 'All'
      ? products
      : products.filter(
          (p) => p.audience === audience || p.audience === 'Family',
        );

  return (
    <Section id="wall" variant="transparent" paddingBlock={8} paddingInline={4}>
      <VStack gap={6} style={{maxWidth: 1320, marginInline: 'auto'}}>
        <MotionVStack gap={3} {...riseIn}>
          <Text type="supporting" size="2xs" className="split-eyebrow">
            The wall · {products.length} pieces on the counter today
          </Text>
          <HStack hAlign="between" vAlign="end" gap={4} style={{flexWrap: 'wrap'}}>
            <Heading level={2} type="display-2" style={{maxWidth: '18ch'}}>
              Every generation, one counter.
            </Heading>
            <Text as="p" type="body" color="secondary" style={{maxWidth: '34ch'}}>
              Tap any piece for the fabric, the count, the care and a prefilled
              WhatsApp enquiry. Prices are counter rates, not list prices.
            </Text>
          </HStack>

          <HStack gap={2} style={{flexWrap: 'wrap'}}>
            {tabs.map((tab) => (
              <Button
                key={tab}
                label={tab}
                size="sm"
                variant={audience === tab ? 'primary' : 'ghost'}
                onClick={() => setAudience(tab)}
              />
            ))}
          </HStack>
        </MotionVStack>

        <div ref={gridRef}>
          <Grid columns={{minWidth: 230, max: 4}} gap={4}>
            {shown.map((product, i) => (
              <ProductCard
                key={product.id}
                product={product}
                index={i}
                inView={gridInView}
                onOpen={setActive}
              />
            ))}
          </Grid>
        </div>

        <HStack hAlign="center">
          <Text type="supporting" size="xsm" color="secondary">
            Showing {shown.length} of {products.length} ·{' '}
            {familyRail.map((f) => f.title).join(' · ')}
          </Text>
        </HStack>
      </VStack>

      <ProductDialog product={active} onClose={() => setActive(null)} />
    </Section>
  );
}
